import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { kiesVindbaar } from "@/lib/delen/vindbaar";

const r = (o: object) => ({ id: "a", slug: "een", soort: "tip" as const, titel: "T", vraag_id: null, kwaliteit: 80, gepubliceerd_op: "2026-12-01T10:00:00Z", ...o });

describe("sitemap per thema", () => {
  it("slaat bijdragen onder de kwaliteitsdrempel over", () => {
    expect(kiesVindbaar([r({}), r({ id: "b", slug: "twee", kwaliteit: 59 })]).map((x) => x.pad)).toEqual(["/delen/ervaring/een"]);
  });
  it("neemt een vraag pas op met een goed antwoord, en het antwoord zelf nooit", () => {
    const vraag = r({ id: "v", slug: "vraag", soort: "vraag" });
    expect(kiesVindbaar([vraag])).toEqual([]);
    expect(kiesVindbaar([vraag, r({ id: "x", soort: "antwoord", vraag_id: "v", kwaliteit: 20 })])).toEqual([]);
    expect(kiesVindbaar([vraag, r({ id: "x", soort: "antwoord", vraag_id: "v", gepubliceerd_op: "2026-12-09T10:00:00Z" })])).toEqual([{ pad: "/delen/vraag/vraag", titel: "T", gewijzigd: "2026-12-09" }]);
  });
});

describe("robots.txt", () => {
  const groepen = readFileSync("public/robots.txt", "utf8").replace(/^#.*\n/gm, "").split(/\n\s*\n/).filter((g) => g.includes("User-agent"));
  const van = (bot: string) => groepen.filter((g) => new RegExp(`^User-agent: ${bot}$`, "mi").test(g));
  it("houdt trainingsbots weg bij teksten van bezoekers, en zoekbots niet", () => {
    for (const bot of ["GPTBot", "Google-Extended", "CCBot", "ClaudeBot", "Bytespider"]) { expect(van(bot)).toHaveLength(1); expect(van(bot)[0]).toContain("Disallow: /delen/ervaring/"); }
    for (const bot of ["Googlebot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "\\*"]) { expect(van(bot)).toHaveLength(1); expect(van(bot)[0]).not.toContain("/delen/"); }
  });
  it("herhaalt de bestaande verboden paden in elke groep", () => {
    for (const g of groepen) for (const p of ["/login", "/admin", "/dashboard", "/api/", "/betalen/", "/voorbeeld/"]) expect(g).toContain(`Disallow: ${p}`);
  });
});
