import { beforeAll, describe, expect, it, vi } from "vitest";
import { kiesVoorExport, maakBestand, schud, type Kandidaat } from "@/lib/delen/export";
import { AFNEMERS, leverbaar } from "@/lib/delen/toestemming";
import { IMPORT_MAX, leesCsv, leesTeamImport } from "@/lib/delen/team-import";

beforeAll(() => { vi.stubEnv("DELEN_GEHEIM", "x".repeat(40)); });

const rij = (o: Partial<Kandidaat> = {}): Kandidaat => ({ id: "00000000-0000-4000-8000-000000000001", soort: "tip", thema: "geld", titel: "Bewaar je bonnen", tekst: "Bewaar je bonnen een paar jaar, dat scheelt gedoe.", status: "goedgekeurd", ai_licentie: true, herkomst: "bezoeker", ...o });

describe("exportfilter", () => {
  it("levert alleen aan wie al 14 dagen op de site staat", () => {
    const lijst = [{ naam: "Test", doel: "testen", bekendSinds: "2027-01-01" }];
    expect(leverbaar(new Date("2027-01-14T12:00:00Z"), lijst)).toEqual([]);
    expect(leverbaar(new Date("2027-01-15T12:00:00Z"), lijst)).toEqual(lijst);
    for (const a of AFNEMERS) expect(Date.parse(a.bekendSinds)).not.toBeNaN();
  });
  it("laat alleen goedgekeurd én met toestemming door", () => {
    const { mee, uitgesloten } = kiesVoorExport([rij(), rij({ ai_licentie: false }), ...["in_wacht", "afgewezen", "ingetrokken"].map((status) => rij({ status }))]);
    expect(mee).toHaveLength(1);
    expect(uitgesloten).toHaveLength(4);
  });
  it("haalt bij de tweede scan teksten met gegevens, namen of gevoelige onderwerpen eruit", () => {
    const { mee, uitgesloten } = kiesVoorExport([
      rij({ tekst: "Bel mij op 06-12345678 als je meer wilt weten." }), rij({ tekst: "Mail naar iemand@voorbeeld.nl voor het hele verhaal." }),
      rij({ tekst: "Mijn collega Peter Jansen deed het heel anders." }), rij({ tekst: "Door mijn depressie kon ik een jaar niet werken." }), rij({ titel: "Vraag het aan 06-12345678" }),
    ]);
    expect(mee).toEqual([]);
    expect(uitgesloten).toHaveLength(5);
  });
  it("zet precies vijf velden per regel in het bestand", () => {
    const { bestand, sha256 } = maakBestand([rij(), rij({ titel: "Met\nregel" })]);
    const regels = bestand.trim().split("\n").map((r) => JSON.parse(r));
    expect(regels).toHaveLength(2);
    for (const r of regels) expect(Object.keys(r)).toEqual(["nr", "soort", "thema", "titel", "tekst"]);
    expect(bestand).not.toContain("00000000-0000");
    expect(sha256).toMatch(/^[0-9a-f]{64}$/);
  });
  it("schudt zonder iets kwijt te raken", () => {
    const a = Array.from({ length: 200 }, (_, i) => i), b = schud(a);
    expect(b).not.toEqual(a);
    expect([...b].sort((x, y) => x - y)).toEqual(a);
  });
});

describe("teksten van het team", () => {
  const kop = "soort;thema;titel;tekst;ai_licentie\n";
  it("leest puntkomma, komma, aanhalingstekens en regels binnen een veld", () => {
    expect(leesCsv('﻿soort;tekst\r\ntip;"Een ""goede"" tip;\r\nmet een regel"\r\n')).toEqual([{ soort: "tip", tekst: 'Een "goede" tip;\nmet een regel' }]);
    expect(leesCsv("soort,tekst\ntip,hallo")).toEqual([{ soort: "tip", tekst: "hallo" }]);
  });
  it("zet AI-licentie alleen aan bij een duidelijk ja", () => {
    const t = "Bewaar je bonnen een paar jaar, dat scheelt gedoe bij garantie.";
    const { rijen, fouten } = leesTeamImport(`${kop}tip;geld;;${t};ja\ntip;geld;;${t} Echt waar.;\ntip;geld;;${t} Zeker.;misschien`);
    expect(fouten).toEqual([]);
    expect(rijen.map((r) => r.ai_licentie)).toEqual([true, false, false]);
  });
  it("keurt de regels voor bezoekers ook hier af", () => {
    const { rijen, fouten } = leesTeamImport(`${kop}tip;geld;;Bel mij gerust op 06-12345678 voor al je vragen over geld.;\ntip;onzin;;Bewaar je bonnen een paar jaar, dat scheelt gedoe.;\ntip;geld;;kort;`);
    expect(rijen).toEqual([]);
    expect(fouten.map((f) => f.regel)).toEqual([1, 2, 3]);
  });
  it("heeft een bovengrens en snapt een leeg bestand", () => {
    expect(leesTeamImport("").fouten).toHaveLength(1);
    expect(leesTeamImport(kop + "tip;geld;;x;\n".repeat(IMPORT_MAX + 1)).fouten).toHaveLength(1);
  });
});
