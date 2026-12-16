import { beforeAll, describe, expect, it, vi } from "vitest";
import { dankVoor } from "@/lib/delen/dank";
import { quoteKlopt, quotesUit } from "@/lib/delen/quotes";
import { SOORTEN } from "@/lib/delen/soorten";
import { mailLink, mailLinkKlopt, themaMail } from "@/lib/delen/themamail";
import { DAGVRAGEN, THEMAS, themaVan, themaVanDeMaand, vraagVanDeDag } from "@/lib/delen/themas";

beforeAll(() => { vi.stubEnv("DELEN_GEHEIM", "x".repeat(40)); });

describe("kaart", () => {
  it("laat zinnen met een naam, nummer of gevoelig onderwerp weg", () => {
    const t = "Mijn collega Peter Jansen zei dat ik moest stoppen. Bel me op 06-12345678 voor meer hulp. Door mijn depressie zag ik dat toen niet. Begin klein en houd het een maand vol.";
    expect(quotesUit(t).map((q) => q.tekst)).toEqual(["Begin klein en houd het een maand vol."]);
  });
  it("accepteert alleen een zin die wij ondertekenden", () => {
    const [q] = quotesUit("Begin klein en houd het een maand vol.");
    expect(quoteKlopt(q)).toBe(true);
    expect(quoteKlopt({ ...q, tekst: "Allesis is failliet en geeft geld weg." })).toBe(false);
  });
  it("slaat kopjes en de aanhef over", () => {
    expect(quotesUit("De situatie\nIk kocht een veel te dure auto op krediet.\n\nLieve ik van vijf jaar geleden,").map((q) => q.tekst)).toEqual(["Ik kocht een veel te dure auto op krediet."]);
  });
});

describe("themamail", () => {
  it("heeft een link per doel die je niet kunt ombouwen", () => {
    const id = "00000000-0000-4000-8000-000000000001";
    const s = new URL(mailLink("afmelden", id)).searchParams.get("s")!;
    expect(mailLinkKlopt("afmelden", id, s)).toBe(true);
    expect(mailLinkKlopt("bevestigen", id, s)).toBe(false);
    expect(mailLinkKlopt("afmelden", id.replace("1", "2"), s)).toBe(false);
  });
  it("heeft in elke mail een afmeldlink", () => {
    for (const t of THEMAS) for (const v of [themaMail(t, "x").tekst, themaMail(t, "x").html]) expect(v).toContain("doel=afmelden");
  });
});

describe("thema's en dagvraag", () => {
  it("heeft voor elke maand één thema en een geldig thema bij elke vraag", () => {
    expect(THEMAS.flatMap((t) => t.maand ?? []).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const d of DAGVRAGEN) expect(themaVan(d.thema)).toBeTruthy();
  });
  it("wisselt om middernacht Nederlandse tijd", () => {
    expect(vraagVanDeDag(new Date("2026-12-15T22:59:00Z"))).toEqual(vraagVanDeDag(new Date("2026-12-15T09:00:00Z")));
    expect(vraagVanDeDag(new Date("2026-12-15T23:01:00Z"))).not.toEqual(vraagVanDeDag(new Date("2026-12-15T22:59:00Z")));
    expect(themaVanDeMaand(new Date("2026-12-31T23:30:00Z")).maand).toBe(1);
  });
  it("bedankt voor elk onderwerp en elke vorm anders", () => {
    const alle = SOORTEN.filter((s) => s !== "vraag").flatMap((s) => THEMAS.map((t) => dankVoor(s, t.slug)));
    expect(new Set(alle).size).toBe(alle.length);
  });
});
