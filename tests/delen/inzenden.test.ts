import { beforeEach, describe, expect, it, vi } from "vitest";
import { codeHash, klopt, leesCode, nieuweCode, teken } from "@/lib/delen/code";
import { InzendingSchema, verwerk, type Inzending } from "@/lib/delen/inzenden";
import { kwaliteit } from "@/lib/delen/kwaliteit";
import { leesOpenAi, modereer, type Moderatie } from "@/lib/delen/moderatie";
import { maakSlug, titelUit } from "@/lib/delen/soorten";
import { controleerKeuzes, magInExport, TOESTEMMINGEN } from "@/lib/delen/toestemming";

beforeEach(() => { vi.unstubAllEnvs(); vi.stubEnv("DELEN_GEHEIM", "alleen-voor-de-tests-0123456789abcdef"); });

const TIP = { soort: "tip", thema: "geld", tekst: "Wacht altijd een dag voordat je iets koopt. De helft wil je dan niet meer.", openbaar: true };
const lees = (x: object): Inzending => InzendingSchema.parse({ ...TIP, ...x });
const schoon: Moderatie = { uitslag: "schoon", redenen: [], zorg: false };

function nep(m: Moderatie = schoon) {
  const opgeslagen: Record<string, unknown>[] = [];
  const d = {
    opgeslagen, modereer: vi.fn<(t: string) => Promise<Moderatie>>(async () => m), codeBestaat: async (h: string) => opgeslagen.some((o) => o.code_hash === h), opslaan: async (p: Record<string, unknown>) => { opgeslagen.push(p); },
  };
  return d;
}

describe("Toestemming", () => {
  it("staat uit als er niets is meegestuurd, en alleen een echte true telt", () => {
    const i = InzendingSchema.parse({ soort: "tip", thema: "geld", tekst: TIP.tekst });
    expect([i.openbaar, i.aiLicentie]).toEqual([false, false]);
    for (const v of ["true", "ja", 1, "on", {}, null]) expect(lees({ aiLicentie: v }).aiLicentie).toBe(false);
  });

  it("vraagt minstens één keuze en koppelt de twee nooit aan elkaar", () => {
    expect(controleerKeuzes("tip", { openbaar: false, ai_licentie: false })).toMatch(/minstens één/);
    expect(controleerKeuzes("tip", { openbaar: true, ai_licentie: false })).toBeNull();
    expect(controleerKeuzes("tip", { openbaar: false, ai_licentie: true })).toBeNull();
    expect(controleerKeuzes("vraag", { openbaar: false, ai_licentie: true })).toMatch(/vraag/);
  });

  it("slaat een bijdrage zonder AI-vinkje op als nee, met de versies erbij", async () => {
    const d = nep();
    expect((await verwerk(lees({}), d)).ok).toBe(true);
    expect(d.opgeslagen[0]).toMatchObject({ openbaar: true, ai_licentie: false, openbaar_versie: TOESTEMMINGEN.openbaar.versie, ai_licentie_versie: TOESTEMMINGEN.ai_licentie.versie });
  });

  it("laat alleen goedgekeurd én opt-in door naar een export", () => {
    expect(magInExport({ status: "goedgekeurd", ai_licentie: true })).toBe(true);
    for (const b of [{ status: "goedgekeurd", ai_licentie: false }, { status: "in_wacht", ai_licentie: true }, { status: "ingetrokken", ai_licentie: true }]) expect(magInExport(b)).toBe(false);
  });

  it("zegt bij het AI-vinkje dat de deler geen geld krijgt", () => expect(TOESTEMMINGEN.ai_licentie.uitleg).toMatch(/geen betaling/));
});

describe("Insturen", () => {
  it("geeft een code terug en bewaart alleen de hash", async () => {
    const d = nep();
    const r = await verwerk(lees({}), d);
    if (!r.ok) throw new Error(r.melding);
    expect(r.code).toMatch(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/);
    expect(d.opgeslagen[0].code_hash).toBe(codeHash(r.code));
    expect(JSON.stringify(d.opgeslagen[0])).not.toContain(leesCode(r.code));
    expect(JSON.stringify(d.opgeslagen[0])).not.toContain(r.code);
  });

  it("bewaart geen gegevens over de bezoeker", async () => {
    const d = nep();
    await verwerk(lees({ ip: "1.2.3.4", userAgent: "x", email: "a@b.nl" }), d);
    expect(Object.keys(d.opgeslagen[0]).sort()).toEqual(
      ["ai_licentie", "ai_licentie_versie", "code_hash", "herkomst", "kwaliteit", "moderatie", "openbaar", "openbaar_versie", "signalen", "slug", "soort", "tekst", "thema", "titel", "voorwaarden_versie", "vraag_id"],
    );
  });

  it("voegt toe aan een bestaande code, maar weigert een verzonnen code", async () => {
    const d = nep();
    const r = await verwerk(lees({}), d);
    if (!r.ok) throw new Error();
    const r2 = await verwerk(lees({ code: r.code.toLowerCase().replaceAll("-", " ") }), d);
    expect(r2).toMatchObject({ ok: true, bestaandeCode: true });
    expect(d.opgeslagen[1].code_hash).toBe(d.opgeslagen[0].code_hash);
    expect(await verwerk(lees({ code: nieuweCode() }), d)).toMatchObject({ ok: false, reden: "code" });
    expect(await verwerk(lees({ code: "1234" }), d)).toMatchObject({ ok: false, reden: "code" });
  });

  it("stopt persoonsgegevens en zorgsignalen voordat er iets naar de moderatiedienst gaat", async () => {
    const d = nep();
    expect(await verwerk(lees({ tekst: "Bel mij op 06-12345678 voor de beste tip over sparen." }), d)).toMatchObject({ ok: false, reden: "persoonsgegevens" });
    expect(await verwerk(lees({ tekst: "Ik wil niet meer leven en weet niet wat ik moet doen." }), d)).toMatchObject({ ok: false, reden: "zorg" });
    expect(await verwerk(lees({ tekst: "Mijn collega Berend had een burn-out en kwam nooit meer terug." }), d)).toMatchObject({ ok: false, reden: "persoonsgegevens" });
    expect(d.modereer).not.toHaveBeenCalled();
    expect(d.opgeslagen).toHaveLength(0);
  });

  it("bewaart niets als de moderatie weigert of zorg ziet", async () => {
    for (const m of [{ uitslag: "weigeren", redenen: ["haat"], zorg: false }, { uitslag: "weigeren", redenen: ["zorgsignaal"], zorg: true }] as Moderatie[]) {
      const d = nep(m);
      expect((await verwerk(lees({}), d)).ok).toBe(false);
      expect(d.opgeslagen).toHaveLength(0);
    }
  });

  it("geeft een naam door als signaal voor de controleur", async () => {
    const d = nep();
    await verwerk(lees({ tekst: "Mijn collega Berend zei altijd: wacht een dag voordat je iets koopt." }), d);
    expect(d.opgeslagen[0].signalen).toContain("naam");
  });

  it("geeft concrete meldingen over lengte", async () => {
    expect(await verwerk(lees({ tekst: "Te kort." }), nep())).toMatchObject({ ok: false, melding: expect.stringContaining("minstens 40") });
    expect(await verwerk(lees({ tekst: "woord ".repeat(60) }), nep())).toMatchObject({ ok: false, melding: expect.stringContaining("te lang") });
  });

  it("haalt onzichtbare tekens weg", () => expect(lees({ tekst: "a​b‮c\r\n\r\n\r\n\r\nd" }).tekst).toBe("a b c\n\nd"));
});

describe("Moderatie", () => {
  const oa = (aan: Record<string, number>) => leesOpenAi({ results: [{ categories: Object.fromEntries(Object.keys(aan).map((k) => [k, true])), category_scores: aan }] });
  it("vertaalt de uitslag van de moderatie-API", () => {
    expect(oa({})).toMatchObject({ uitslag: "schoon" });
    expect(oa({ "sexual/minors": 0.3 })).toMatchObject({ uitslag: "weigeren", redenen: ["seksueel_minderjarig"] });
    expect(oa({ hate: 0.95 })).toMatchObject({ uitslag: "weigeren" });
    expect(oa({ hate: 0.5 })).toMatchObject({ uitslag: "twijfel", redenen: ["haat"] });
    expect(oa({ "self-harm/intent": 0.5 })).toMatchObject({ zorg: true, uitslag: "weigeren" });
  });
  it("noemt iets nooit schoon als er geen dienst is ingesteld", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", ""); vi.stubEnv("OPENAI_API_KEY", "");
    expect((await modereer("Verf altijd twee lagen.")).uitslag).toBe("niet_gecontroleerd");
  });
  it("noemt iets nooit schoon als de dienst een fout geeft, en logt de tekst niet", async () => {
    vi.stubEnv("DELEN_MODERATIE", "openai"); vi.stubEnv("OPENAI_API_KEY", "test");
    vi.stubGlobal("fetch", async () => new Response("kapot", { status: 500 }));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await modereer("Een geheime zin.")).uitslag).toBe("niet_gecontroleerd");
    expect(JSON.stringify(log.mock.calls)).not.toContain("geheime");
    vi.unstubAllGlobals(); log.mockRestore();
  });
});

describe("Kleine helpers", () => {
  it("maakt nette titels en adressen", () => {
    expect(titelUit("Wacht een dag. Echt waar.")).toBe("Wacht een dag");
    expect(titelUit("De situatie\nIk kocht te snel een huis.")).toBe("Ik kocht te snel een huis");
    expect(titelUit("woord ".repeat(40)).length).toBeLessThanOrEqual(80);
    expect(maakSlug("Café & één idée!", "ab12")).toBe("cafe-een-idee-ab12");
  });
  it("ondertekent per doel", () => {
    const h = teken("kaart", "x");
    expect(klopt("kaart", "x", h)).toBe(true);
    expect(klopt("kaart", "y", h)).toBe(false);
    expect(klopt("themamail", "x", h)).toBe(false);
  });
  it("geeft dunne of schreeuwende tekst een laag cijfer", () => {
    expect(kwaliteit("goed goed goed goed goed goed goed goed", "schoon")).toBeLessThan(60);
    expect(kwaliteit("KOOP NU ALLES WAT JE ZIET WANT HET IS GOEDKOOP", "schoon")).toBeLessThan(60);
    expect(kwaliteit("Wacht altijd een dag voordat je iets duurs koopt. Schrijf op waarom je het wilt hebben. De helft van de lijst streep je de volgende ochtend zelf weer door.", "schoon")).toBeGreaterThanOrEqual(60);
  });
});
