import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { moet, PRODUCTEN } from "@/lib/stukvuil/model";

describe("Stuk Vuil: producten", () => {
  it("heeft precies 500 unieke producten", () => {
    expect(PRODUCTEN.length).toBe(500);
    const dubbel = PRODUCTEN.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
    expect(dubbel).toEqual([]);
    expect(new Set(PRODUCTEN.map((p) => p.naam.en)).size).toBe(500);
  });
  it("heeft overal kloppende getallen en een bak", () => {
    for (const p of PRODUCTEN) {
      expect(Number.isFinite(p.rook) && p.rook >= 0, p.slug).toBe(true);
      expect(Number.isFinite(p.afval) && p.afval >= 0, p.slug).toBe(true);
      expect(p.perJaar > 0, p.slug).toBe(true);
      expect("rgpoltkemswdbx".includes(p.bak) && p.bak.length === 1, p.slug).toBe(true);
    }
  });
  it("preekt niet en gebruikt geen gedachtestreepjes", () => {
    const fout = /duurzaam|planeet|klimaat|moeder aarde|sustainab|planet|eco-friendly|—|–/i;
    for (const p of PRODUCTEN) for (const t of ["nl", "en"] as const) expect(fout.test(p.zin[t]), p.zin[t]).toBe(false);
  });
  it("klopt met de grappen die een getal noemen", () => {
    const tasje = moet("plastic-tasje").rook;
    expect(moet("katoenen-tasje").rook / tasje).toBeCloseTo(57, 0);
    expect((0.15 * 99.48) / tasje).toBeGreaterThan(245);
    expect((0.15 * 99.48) / tasje).toBeLessThan(260);
    expect(moet("laptop").puin!).toBeGreaterThan(500);
    const b = moet("boterham-met-kaas");
    expect((0.02 * 23.88) / b.rook).toBeGreaterThan(0.85);
  });
});

it("teksten op de pagina's: geen streepjes, geen preek", () => {
  const map = `${process.cwd()}/components/stukvuil`;
  for (const f of [...readdirSync(map).map((n) => `${map}/${n}`), ...readdirSync(`${map}/paginas`).map((n) => `${map}/paginas/${n}`), `${process.cwd()}/lib/stukvuil/bakken.ts`, `${process.cwd()}/lib/stukvuil/bronnen.ts`]) {
    if (!/\.tsx?$/.test(f)) continue;
    const t = readFileSync(f, "utf8");
    expect(t, f).not.toMatch(/[\u2013\u2014]/);
    expect(t, f).not.toMatch(/duurzaam|planeet|klimaat|sustainab|planet\b|climate|eco-friendly|milieubewust/i);
  }
});
