import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { als, keurGoed, maakDatabase, zendIn } from "../hulp/database";

let db: PGlite;
beforeAll(async () => { db = await maakDatabase(); });
const dienst = <T = Record<string, unknown>>(sql: string, p: unknown[] = []) => als<T>(db, "service_role", sql, p);
const HASH = "a".repeat(64);
const legVast = (ids: string[], afnemer = "Voorbeeld BV") => dienst<{ id: string }>("select public.delen_export_vastleggen($1::uuid[], $2, 'Onderzoek', $3, 'ik@test') as id", [ids, afnemer, HASH]);

describe("rechten", () => {
  it.each(["delen_themamail", "delen_exports", "delen_export_regels"])("anon en ingelogde klanten lezen %s niet", async (t) => {
    for (const rol of ["anon", "authenticated"] as const) await expect(als(db, rol, `select * from public.${t}`)).rejects.toThrow(/permission denied/);
  });
  it.each([
    "select public.delen_reageer(gen_random_uuid(), 'hielp')", "select public.delen_mail_aanmelden('a@b.nl')", "select public.delen_importeren('[]', 'x')",
    "select public.delen_export_vastleggen('{}', 'ab', 'cd', 'x', 'y')", "select public.delen_cijfers(current_date)", "select * from public.delen_export_ingetrokken()",
  ])("anon mag niet: %s", async (sql) => { await expect(als(db, "anon", sql)).rejects.toThrow(/permission denied/); });
  it("anon mag wel de kwartaalcijfers zien", async () => { await expect(als(db, "anon", "select * from public.delen_transparantie()")).resolves.toBeInstanceOf(Array); });
});

describe("reacties", () => {
  it("telt alleen bij een openbare, goedgekeurde bijdrage", async () => {
    const id = await zendIn(db);
    expect(await dienst("select public.delen_reageer($1, 'hielp') as n", [id])).toEqual([{ n: 0 }]);
    await keurGoed(db, id);
    await dienst("select public.delen_reageer($1, 'hielp')", [id]);
    expect(await dienst("select public.delen_reageer($1, 'hielp') as n", [id])).toEqual([{ n: 2 }]);
    expect(await dienst("select aantal_hielp, aantal_herken, aantal_dank from public.delen_bijdragen where id = $1", [id])).toEqual([{ aantal_hielp: 2, aantal_herken: 0, aantal_dank: 0 }]);
  });
});

describe("export", () => {
  it("weigert een export zodra er één bijdrage zonder toestemming of goedkeuring in zit", async () => {
    const goed = await zendIn(db, { ai_licentie: true });
    const zonderVinkje = await zendIn(db);
    const inWacht = await zendIn(db, { ai_licentie: true });
    await keurGoed(db, goed, zonderVinkje);
    for (const ids of [[goed, zonderVinkje], [goed, inWacht], [], ["00000000-0000-4000-8000-000000000000"], [goed, goed]]) await expect(legVast(ids)).rejects.toThrow();
    expect(await dienst("select count(*)::int as n from public.delen_exports")).toEqual([{ n: 0 }]);
  });
  it("legt vast wie, wanneer, aan wie en welke bijdrage onder welk nummer", async () => {
    const a = await zendIn(db, { ai_licentie: true }), b = await zendIn(db, { ai_licentie: true });
    await keurGoed(db, a, b);
    const [{ id }] = await legVast([b, a]);
    expect(await dienst("select actor, afnemer, aantal from public.delen_exports where id = $1", [id])).toEqual([{ actor: "ik@test", afnemer: "Voorbeeld BV", aantal: 2 }]);
    expect(await dienst("select nr, bijdrage_id from public.delen_export_regels where export_id = $1 order by nr", [id])).toEqual([{ nr: 1, bijdrage_id: b }, { nr: 2, bijdrage_id: a }]);
    await expect(dienst("delete from public.delen_exports where id = $1", [id])).rejects.toThrow();

    // Ingetrokken na levering: niet meer in een nieuwe export, en het nummer is terug te vinden.
    const [{ code_hash }] = await dienst<{ code_hash: string }>("select code_hash from public.delen_bijdragen where id = $1", [a]);
    await dienst("select * from public.delen_wijzig_eigen($1, null, 'intrekken')", [code_hash]);
    await expect(legVast([a])).rejects.toThrow();
    expect(await dienst("select nrs from public.delen_export_ingetrokken() where export_id = $1", [id])).toEqual([{ nrs: [2] }]);
  });
  it("vraagt altijd een afnemer", async () => {
    const a = await zendIn(db, { ai_licentie: true });
    await keurGoed(db, a);
    await expect(legVast([a], " ")).rejects.toThrow();
  });
});

describe("themamail", () => {
  it("bevestigt, voorkomt dubbele mails en wist bij afmelden", async () => {
    const [{ id }] = await dienst<{ id: string }>("select public.delen_mail_aanmelden('  Test@Voorbeeld.test ') as id");
    expect(await dienst("select public.delen_mail_aanmelden('test@voorbeeld.test') as id")).toEqual([{ id: null }]);
    expect(await dienst("select public.delen_mail_bevestigen($1) as ok", [id])).toEqual([{ ok: true }]);
    await dienst("select public.delen_mail_afmelden($1)", [id]);
    expect(await dienst("select * from public.delen_themamail")).toEqual([]);
    expect(await dienst("select public.delen_mail_bevestigen($1) as ok", [id])).toEqual([{ ok: false }]);
  });
  it("ruimt een onbevestigd adres na een week op", async () => {
    await dienst("select public.delen_mail_aanmelden('oud@voorbeeld.test')");
    await db.exec("update public.delen_themamail set aangemeld_op = now() - interval '8 days'");
    expect((await dienst<{ r: object }>("select public.delen_opruimen() as r"))[0].r).toMatchObject({ onbevestigde_mail_gewist: 1 });
  });
});

describe("team-import en cijfers", () => {
  it("zet teamteksten in de wachtrij met het teamlabel en slaat dubbele over", async () => {
    const rij = { slug: "team-1", soort: "tip", thema: "geld", titel: "Team", tekst: "Een tekst van het team.", openbaar: true, ai_licentie: false, voorwaarden_versie: "v", openbaar_versie: "o", ai_licentie_versie: "a", herkomst: "bezoeker" };
    expect(await dienst("select public.delen_importeren($1::jsonb, 'ik') as n", [JSON.stringify([rij])])).toEqual([{ n: 1 }]);
    expect(await dienst("select public.delen_importeren($1::jsonb, 'ik') as n", [JSON.stringify([{ ...rij, slug: "team-2" }])])).toEqual([{ n: 0 }]);
    expect(await dienst("select herkomst, status from public.delen_bijdragen where slug = 'team-1'")).toEqual([{ herkomst: "team", status: "in_wacht" }]);
  });
  it("telt het team niet mee in de openbare cijfers", async () => {
    const [{ n }] = await dienst<{ n: number }>("select count(*)::int as n from public.delen_bijdragen where herkomst = 'bezoeker'");
    const [k] = await als<Record<string, number>>(db, "anon", "select * from public.delen_transparantie()");
    expect(k).toMatchObject({ ontvangen: n, geexporteerd: 2, ingetrokken: 1 });
    const [{ c }] = await dienst<{ c: Record<string, number> }>("select public.delen_cijfers(current_date - 7) as c");
    expect(c).toMatchObject({ ontvangen: n, ingetrokken: 1 });
    expect(c.goedgekeurd).toBeLessThanOrEqual(c.ontvangen);
  });
});
