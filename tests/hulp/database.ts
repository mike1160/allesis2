import { PGlite } from "@electric-sql/pglite";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Rol = "anon" | "authenticated" | "service_role";

/** Echte Postgres in het geheugen, met dezelfde rollen en ruime standaardrechten als een nieuw Supabase-project. */
export async function maakDatabase(map?: string): Promise<PGlite> {
  const db = new PGlite(map);
  await db.exec(`
    create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
  `);
  const migraties = join(process.cwd(), "supabase/migrations");
  for (const f of readdirSync(migraties).filter((n) => n.endsWith(".sql")).sort()) await db.exec(readFileSync(join(migraties, f), "utf8"));
  return db;
}

/** Voert een query uit als de gekozen rol, zoals PostgREST dat doet. */
export async function als<T = Record<string, unknown>>(db: PGlite, rol: Rol, sql: string, params: unknown[] = []): Promise<T[]> {
  return db.transaction(async (tx) => {
    await tx.exec(`set local role ${rol}`);
    return (await tx.query<T>(sql, params)).rows;
  });
}

let teller = 0;
export async function zendIn(db: PGlite, extra: Record<string, unknown> = {}): Promise<string> {
  teller++;
  const p = {
    slug: `proef-${teller}`, soort: "tip", thema: "geld", titel: "Proeftitel", tekst: "Een proeftekst die lang genoeg is voor de controle.",
    openbaar: true, ai_licentie: false, kwaliteit: 70, moderatie: "schoon", signalen: [], code_hash: `hash-${teller}`,
    voorwaarden_versie: "v", openbaar_versie: "o", ai_licentie_versie: "a", ...extra,
  };
  const [r] = await als<{ id: string }>(db, "service_role", "select public.delen_inzenden($1::jsonb) as id", [JSON.stringify(p)]);
  return r.id;
}

export const keurGoed = (db: PGlite, ...ids: string[]) =>
  als(db, "service_role", "select * from public.delen_beoordelen($1::uuid[], 'goedgekeurd', null, 'test@voorbeeld.test')", [ids]);
