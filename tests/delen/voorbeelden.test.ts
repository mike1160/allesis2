import { describe, expect, it } from "vitest";
import { SOORT_INFO, type Soort } from "@/lib/delen/soorten";
import { THEMA_SLUGS, themaVan } from "@/lib/delen/themas";
import { SCHRIJFVOORBEELD, VOORBEELDEN, VOORBEELD_VRAGEN } from "@/lib/delen/voorbeelden";

describe("teksten van Allesis zelf", () => {
  it("heeft bij elk onderwerp drie tips die binnen de lengte van een tip passen", () => {
    expect(Object.keys(VOORBEELDEN).sort()).toEqual([...THEMA_SLUGS].sort());
    for (const [slug, tips] of Object.entries(VOORBEELDEN)) {
      expect(tips, slug).toHaveLength(3);
      for (const t of tips) {
        expect(t.tekst.length, t.titel).toBeGreaterThanOrEqual(SOORT_INFO.tip.min);
        expect(t.tekst.length, t.titel).toBeLessThanOrEqual(SOORT_INFO.tip.max);
      }
    }
  });
  it("schrijft tips niet alsof Allesis het zelf meemaakte", () => {
    for (const t of Object.values(VOORBEELDEN).flat()) expect(`${t.titel} ${t.tekst}`.replace(/(^|\s)'[^']+'/g, "")).not.toMatch(/\b(ik (heb|had|was|deed)|mijn|wij|ons|onze)\b/i);
  });
  it("verwijst bij vragen naar een bestaand onderwerp", () => {
    for (const v of VOORBEELD_VRAGEN) expect(themaVan(v.thema), v.vraag).toBeTruthy();
  });
  it("houdt schrijfvoorbeelden binnen de maximale lengte", () => {
    for (const [soort, tekst] of Object.entries(SCHRIJFVOORBEELD)) expect(tekst.length, soort).toBeLessThanOrEqual(SOORT_INFO[soort as Soort].max);
  });
});
