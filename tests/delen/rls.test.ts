import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { als, keurGoed, maakDatabase, zendIn } from "../hulp/database";

let db: PGlite;
beforeAll(async () => { db = await maakDatabase(); });

const KOLOMMEN = "id, slug, soort, thema, titel, tekst, vraag_id, herkomst, kwaliteit, aantal_hielp, aantal_herken, aantal_dank, gepubliceerd_op";
const zichtbaar = async (id: string) => (await als(db, "anon", `select ${KOLOMMEN} from delen_bijdragen where id = $1`, [id])).length === 1;

describe("RLS: wat een bezoeker met de openbare sleutel kan", () => {
  it("ziet niets dat in de wachtrij staat, is afgewezen of ingetrokken", async () => {
    const wacht = await zendIn(db);
    const weg = await zendIn(db);
    await als(db, "service_role", "select * from delen_beoordelen($1::uuid[], 'afgewezen', 'spam', 'team')", [[weg]]);
    expect(await zichtbaar(wacht)).toBe(false);
    expect(await zichtbaar(weg)).toBe(false);
    await keurGoed(db, wacht);
    expect(await zichtbaar(wacht)).toBe(true);
    expect((await als(db, "authenticated", "select id from delen_bijdragen where id = $1", [wacht])).length).toBe(1);
  });

  it("ziet een goedgekeurde bijdrage niet als de deler hem niet openbaar wilde", async () => {
    const id = await zendIn(db, { openbaar: false, ai_licentie: true });
    await keurGoed(db, id);
    expect(await zichtbaar(id)).toBe(false);
  });

  it.each(["code_hash", "status", "ai_licentie", "signalen", "moderatie", "ontvangen_op", "*"])("mag kolom %s niet lezen", async (kolom) => {
    await expect(als(db, "anon", `select ${kolom} from delen_bijdragen`)).rejects.toThrow(/permission denied/);
  });

  it.each(["delen_toestemmingen", "delen_meldingen", "delen_auditlog", "delen_meting"])("mag tabel %s niet lezen", async (tabel) => {
    await expect(als(db, "anon", `select * from ${tabel}`)).rejects.toThrow(/permission denied/);
    await expect(als(db, "authenticated", `select * from ${tabel}`)).rejects.toThrow(/permission denied/);
  });

  it("mag niets schrijven en geen enkele functie aanroepen", async () => {
    for (const rol of ["anon", "authenticated"] as const) {
      await expect(als(db, rol, "insert into delen_bijdragen (soort, thema, titel, tekst, openbaar, voorwaarden_versie) values ('tip','geld','x','y',true,'v')")).rejects.toThrow(/permission denied/);
      await expect(als(db, rol, "update delen_bijdragen set titel = 'x'")).rejects.toThrow(/permission denied/);
      await expect(als(db, rol, "delete from delen_bijdragen")).rejects.toThrow(/permission denied/);
      await expect(als(db, rol, "select delen_inzenden('{}'::jsonb)")).rejects.toThrow(/permission denied/);
      await expect(als(db, rol, "select * from delen_beoordelen('{}'::uuid[], 'goedgekeurd', null, 'x')")).rejects.toThrow(/permission denied/);
      await expect(als(db, rol, "select * from delen_wijzig_eigen('x', null, 'intrekken')")).rejects.toThrow(/permission denied/);
    }
  });
});

describe("Regels in de database", () => {
  it("een nieuwe bijdrage staat altijd in de wachtrij, ook als de app iets anders vraagt", async () => {
    const id = await zendIn(db, { status: "goedgekeurd" });
    const [r] = await als<{ status: string }>(db, "service_role", "select status from delen_bijdragen where id = $1", [id]);
    expect(r.status).toBe("in_wacht");
    await expect(als(db, "service_role", "insert into delen_bijdragen (soort, thema, titel, tekst, openbaar, status, voorwaarden_versie) values ('tip','geld','x','y',true,'goedgekeurd','v')")).rejects.toThrow(/wachtrij/);
  });

  it("weigert een bijdrage zonder enige toestemming", async () => {
    await expect(zendIn(db, { openbaar: false, ai_licentie: false })).rejects.toThrow(/Zonder toestemming/);
  });

  it("toestemming kan achteraf niet door het team worden aangezet", async () => {
    const id = await zendIn(db);
    await expect(als(db, "service_role", "update delen_bijdragen set ai_licentie = true where id = $1", [id])).rejects.toThrow(/alleen de deler/);
  });

  it("legt beide keuzes vast met versie en tijdstip, ook een nee", async () => {
    const id = await zendIn(db, { openbaar_versie: "openbaar-1", ai_licentie_versie: "ai-1" });
    const rijen = await als<{ soort: string; gegeven: boolean; versie: string; tijdstip: Date }>(db, "service_role", "select * from delen_toestemmingen where bijdrage_id = $1 order by soort", [id]);
    expect(rijen.map((r) => [r.soort, r.gegeven, r.versie])).toEqual([["ai_licentie", false, "ai-1"], ["openbaar", true, "openbaar-1"]]);
    expect(rijen[0].tijdstip).toBeInstanceOf(Date);
  });

  it("een tip is hooguit 280 tekens", async () => {
    await expect(zendIn(db, { tekst: "a".repeat(281) })).rejects.toThrow(/delen_tip_is_kort/);
  });

  it("antwoorden kan alleen op een goedgekeurde vraag", async () => {
    const vraag = await zendIn(db, { soort: "vraag" });
    await expect(zendIn(db, { soort: "antwoord", vraag_id: vraag })).rejects.toThrow(/vraag_niet_gevonden/);
    await keurGoed(db, vraag);
    expect(await zendIn(db, { soort: "antwoord", vraag_id: vraag })).toBeTruthy();
  });

  it("drie meldingen halen een bijdrage offline en het auditlog is onveranderlijk", async () => {
    const id = await zendIn(db);
    await keurGoed(db, id);
    for (let i = 0; i < 3; i++) await als(db, "service_role", "select delen_melden($1, 'persoonsgegevens', null)", [id]);
    expect(await zichtbaar(id)).toBe(false);
    const log = await als<{ actor: string; actie: string }>(db, "service_role", "select actor, actie from delen_auditlog where bijdrage_id = $1 order by id", [id]);
    expect(log).toEqual([{ actor: "test@voorbeeld.test", actie: "goedgekeurd" }, { actor: "systeem", actie: "in_wacht" }]);
    await expect(als(db, "service_role", "delete from delen_auditlog")).rejects.toThrow(/auditlog/);
  });
});

describe("Intrekken", () => {
  const trek = (hash: string, id: string | null, actie = "intrekken") => als(db, "service_role", "select * from delen_wijzig_eigen($1, $2, $3)", [hash, id, actie]);
  const rij = async (id: string) => (await als<Record<string, unknown>>(db, "service_role", "select * from delen_bijdragen where id = $1", [id]))[0];

  it("wist de tekst, haalt de pagina weg en is definitief", async () => {
    const id = await zendIn(db, { code_hash: "trek-1", ai_licentie: true });
    await keurGoed(db, id);
    expect(await trek("trek-1", id)).toHaveLength(1);
    expect(await rij(id)).toMatchObject({ status: "ingetrokken", titel: "", tekst: "", slug: null, openbaar: false, ai_licentie: false });
    expect(await zichtbaar(id)).toBe(false);
    await keurGoed(db, id);
    expect((await rij(id)).status).toBe("ingetrokken");
    await expect(als(db, "service_role", "update delen_bijdragen set status = 'goedgekeurd' where id = $1", [id])).rejects.toThrow(/kan niet terug/);
  });

  it("werkt niet met een verkeerde code of op de bijdrage van een ander", async () => {
    const id = await zendIn(db, { code_hash: "trek-2" });
    const ander = await zendIn(db, { code_hash: "trek-3" });
    expect(await trek("fout", id)).toHaveLength(0);
    expect(await trek("trek-2", ander)).toHaveLength(0);
    expect((await rij(ander)).status).toBe("in_wacht");
  });

  it("kan alleen de AI-toestemming intrekken, en legt dat vast", async () => {
    const id = await zendIn(db, { code_hash: "trek-4", ai_licentie: true });
    await keurGoed(db, id);
    await trek("trek-4", id, "ai_uit");
    expect(await rij(id)).toMatchObject({ status: "goedgekeurd", openbaar: true, ai_licentie: false });
    const t = await als(db, "service_role", "select gegeven from delen_toestemmingen where bijdrage_id = $1 and soort = 'ai_licentie' order by id", [id]);
    expect(t).toEqual([{ gegeven: true }, { gegeven: false }]);
  });

  it("wist de tekst als er geen toestemming overblijft", async () => {
    const id = await zendIn(db, { code_hash: "trek-5" });
    await trek("trek-5", id, "openbaar_uit");
    expect(await rij(id)).toMatchObject({ status: "ingetrokken", tekst: "" });
  });

  it("trekt met één code alles tegelijk in", async () => {
    await zendIn(db, { code_hash: "trek-6" });
    await zendIn(db, { code_hash: "trek-6" });
    expect(await trek("trek-6", null)).toHaveLength(2);
  });

  it("wist afgewezen teksten na dertig dagen", async () => {
    const id = await zendIn(db);
    await als(db, "service_role", "select * from delen_beoordelen($1::uuid[], 'afgewezen', 'x', 'team')", [[id]]);
    await als(db, "service_role", "select delen_opruimen()");
    expect((await rij(id)).tekst).not.toBe("");
    await als(db, "service_role", "update delen_bijdragen set beoordeeld_op = now() - interval '31 days' where id = $1", [id]);
    await als(db, "service_role", "select delen_opruimen()");
    expect((await rij(id)).tekst).toBe("");
  });
});
