/*
 * Bepaalt per pagina de publicatie- en wijzigingsdatum uit de git-historie en schrijft lib/pagina-datums.json.
 * Draaien ná het committen van inhoud: node scripts/pagina-datums.mjs (Vercel heeft geen volledige historie, dus het bestand staat in git).
 * Commits met [techniek] in het bericht tellen niet mee: die veranderen de inhoud van de pagina's niet.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const git = (...a) => {
  try { return execFileSync("git", a, { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; }
};
const technisch = git("log", "--format=%H", "--fixed-strings", "--grep=[techniek]").split("\n").filter(Boolean);
const regels = (t) => t.split("\n").filter(Boolean);

/** Eerste en laatste commit van een heel bestand. */
function vanBestand(f) {
  const alle = regels(git("log", "--follow", "--format=%H %as", "--", f)).filter((r) => !technisch.includes(r.slice(0, 40))).map((r) => r.slice(41));
  return alle.length ? [alle.at(-1), alle[0]] : null;
}
/** Eerste en laatste wijziging van één blok (van de regel met `sleutel` tot de volgende regel die op `volgende` past). */
function vanBlok(f, sleutel, volgende) {
  const r = readFileSync(f, "utf8").split("\n");
  const start = r.findIndex((x) => x.includes(sleutel));
  if (start < 0) return null;
  let eind = r.findIndex((x, i) => i > start && volgende.test(x));
  if (eind < 0) eind = r.length;
  const blame = git("blame", ...technisch.flatMap((h) => ["--ignore-rev", h]), "--line-porcelain", "-L", `${start + 1},${eind}`, "--", f);
  const d = [...blame.matchAll(/^author-time (\d+)$/gm)].map((m) => new Date(m[1] * 1000).toISOString().slice(0, 10)).sort();
  const eerste = regels(git("log", "--reverse", "--format=%as", `-S${sleutel}`, "--", f))[0];
  return d.length ? [eerste ?? d[0], d.at(-1)] : null;
}

const uit = {};
const zet = (pad, ...bronnen) => {
  const d = bronnen.filter(Boolean);
  if (d.length) uit[pad] = [d.map((x) => x[0]).sort()[0], d.map((x) => x[1]).sort().at(-1)];
};

// Vaste pagina's
const OVERSLAAN = /^\/(api|admin|dashboard|login|registreren|betalen|voorbeeld)(\/|$)|\/pakket$|\/betaald$|\/bedankt$/;
(function loop(map, pad) {
  const p = join(map, "page.tsx");
  if (existsSync(p) && !pad.includes("[") && !OVERSLAAN.test(pad || "/")) zet(pad || "/", vanBestand(p));
  for (const e of readdirSync(map, { withFileTypes: true })) if (e.isDirectory()) loop(join(map, e.name), `${pad}/${e.name}`);
})("app", "");

zet("/vaarapp", vanBestand("app/vaarapp/page.tsx"));

// Pagina's waarvan de tekst in een ander bestand staat
zet("/", uit["/"], vanBestand("components/home/HostingHome.tsx"));
for (const [t, f] of [["en", "lib/intl-home.ts"], ["de", "lib/intl-home.ts"], ["fr", "lib/intl-home.ts"]]) zet(`/${t}`, uit[`/${t}`], vanBestand(f));

const slugs = (f, re) => [...readFileSync(f, "utf8").matchAll(re)].map((m) => m[1]);
const SLUG = /^\s*(?:\{ )?slug: "([^"]*)"/gm;
const VOLGENDE = /^\s*(?:\{ )?slug: "|^\];|^\}/;
const perSlug = (f, basis) => { for (const s of slugs(f, SLUG)) zet(s ? `${basis}/${s}` : basis, vanBlok(f, `slug: "${s}"`, VOLGENDE)); };
for (const f of ["lib/vak-paginas.ts", "lib/vak-winkels.ts"]) perSlug(f, "/website-laten-maken");
perSlug("lib/kennis/artikelen.ts", "/cybersecurity");
perSlug("lib/kennis/mkb-artikelen.ts", "/artikelen");
if (existsSync("lib/kennis/vragen.ts")) perSlug("lib/kennis/vragen.ts", "/vragen");
perSlug("lib/technologie.ts", "/technologie");
perSlug("lib/thailand-huisdier.ts", "/verhuizen-naar-thailand");
for (const s of slugs("lib/particulier.ts", SLUG)) {
  const dier = readFileSync("lib/particulier.ts", "utf8").includes(`{ slug: "${s}"`);
  zet(dier ? `/particulier/huisdier-in-memoriam/${s}` : `/particulier/${s}`, vanBlok("lib/particulier.ts", `slug: "${s}"`, VOLGENDE));
}
for (const s of slugs("lib/th-features.ts", /^  "?([a-z]+)"?: \{$/gm)) zet(`/th/features/${s}`, vanBlok("lib/th-features.ts", `  ${s}: {`, /^  "?[a-z]+"?: \{$|^\}/));
const th = readFileSync("app/th/[slug]/page.tsx", "utf8").match(/THAI_SLUG[^{]*\{([^}]+)\}/)[1];
for (const m of th.matchAll(/(\w+): "([^"]+)"/g)) zet(`/th/${m[2]}`, vanBestand(`lib/branches/${m[1]}.ts`));

const gesorteerd = Object.fromEntries(Object.entries(uit).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync("lib/pagina-datums.json", `{\n${Object.entries(gesorteerd).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n}\n`);
console.log(`${Object.keys(uit).length} pagina's in lib/pagina-datums.json`);
