/**
 * Allesis Delen lokaal proberen zonder echte sleutels of database.
 *   node tests/hulp/proefomgeving.mjs 3160         ontwikkelserver
 *   node tests/hulp/proefomgeving.mjs 3160 bouw    bouwen met proefwaarden
 *   node tests/hulp/proefomgeving.mjs 3160 start   de gebouwde versie draaien
 */
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { startNepSupabase } from "./nep-supabase.mjs";

const poort = process.argv[2] ?? "3160";
const taak = { bouw: ["build"], start: ["start", "-p", poort] }[process.argv[3]] ?? ["dev", "-p", poort];
const API = 54399;
const sleutel = (role) => ["proef", Buffer.from(JSON.stringify({ role })).toString("base64url"), "proef"].join(".");
const anon = sleutel("anon");
const service = sleutel("service_role");
await startNepSupabase(API, { anon, service });

const kind = spawn("npx", ["next", ...taak], {
  stdio: "inherit",
  env: {
    ...process.env,
    NODE_OPTIONS: `--import ${fileURLToPath(new URL("nep-diensten.mjs", import.meta.url))}`,
    DELEN_AAN: process.env.DELEN_AAN ?? "1",
    DELEN_GEHEIM: "alleen-voor-de-lokale-proefomgeving-0000",
    DELEN_MODERATIE: "anthropic",
    ANTHROPIC_API_KEY: "proef",
    ANTHROPIC_BASE_URL: "https://api.anthropic.com",
    NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${API}`,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: anon,
    SUPABASE_SERVICE_ROLE_KEY: service,
    // De openbare testsleutels uit de documentatie van Cloudflare.
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
    TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
    RESEND_API_KEY: "proef",
    CRON_SECRET: "proef",
    ADMIN_EMAIL: "beheer@voorbeeld.test",
    BUSINESS_EMAIL: "team@voorbeeld.test",
  },
});
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => kind.kill());
kind.on("exit", (c) => process.exit(c ?? 0));
