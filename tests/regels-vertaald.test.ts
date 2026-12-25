import { describe, expect, it } from "vitest";
import { regelPad, slugUitPad, VOLGORDE } from "@/lib/regel-paden";
import { REGEL_BRANCHES } from "@/lib/regels-2027";
import { REGELS_VERTAALD } from "@/lib/regels-vertaald";
import { VERTAALDE_TALEN } from "@/lib/toneel-teksten";

describe("vertaalde regels", () => {
  it.each(VERTAALDE_TALEN)("%s loopt gelijk met het Nederlands", (t) => {
    for (const b of REGEL_BRANCHES) {
      const v = REGELS_VERTAALD[t][b.slug];
      expect(v.kalender).toHaveLength(b.kalender.length);
      expect(!!v.let_op).toBe(!!b.let_op);
      expect(v.title.length).toBeLessThanOrEqual(60);
      expect(v.description.length).toBeLessThanOrEqual(165);
      expect(slugUitPad(t, regelPad(t, b.slug).split("/").pop()!)).toBe(b.slug);
    }
  });
  it("kent iedere branche", () => expect(REGEL_BRANCHES.map((b) => b.slug)).toEqual(VOLGORDE));
});
