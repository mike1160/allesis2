/**
 * Kleine nagemaakte Supabase voor lokaal proberen: de echte migraties op een Postgres in het geheugen, met het deel
 * van de REST-API dat Allesis Delen gebruikt. Alles is weg zodra je hem stopt. Nooit voor iets anders dan testen.
 */
import { createServer } from "node:http";
import { als, maakDatabase } from "./database.ts";

const naam = (s) => {
  if (!/^[a-z_][a-z0-9_]*$/.test(s)) throw new Error(`Ongeldige naam: ${s}`);
  return `"${s}"`;
};
const OPERATOR = { eq: "=", neq: "<>", gt: ">", gte: ">=", lt: "<", lte: "<=" };
const lijstje = (s) => s.slice(1, -1).split(",").map((x) => x.replace(/^"|"$/g, ""));

function waar(url, params) {
  const delen = [];
  for (const [k, v] of url.searchParams) {
    if (["select", "order", "limit", "offset", "columns"].includes(k)) continue;
    const niet = v.startsWith("not.");
    const [, op, w] = (niet ? v.slice(4) : v).match(/^([a-z]+)\.([\s\S]*)$/);
    let s;
    if (op === "in") {
      params.push(lijstje(w));
      s = `${naam(k)}::text = any($${params.length}::text[])`;
    } else if (op === "is") s = `${naam(k)} is ${{ null: "null", true: "true", false: "false" }[w]}`;
    else {
      params.push(w);
      s = `${naam(k)} ${OPERATOR[op]} $${params.length}`;
    }
    delen.push(niet ? `not (${s})` : s);
  }
  return delen.length ? ` where ${delen.join(" and ")}` : "";
}

function jwt(t) {
  try {
    return JSON.parse(Buffer.from(t.split(".")[1], "base64url"));
  } catch {
    return null;
  }
}

export async function startNepSupabase(poort, { anon, service }) {
  const db = await maakDatabase();
  const server = createServer(async (req, res) => {
    const stuur = (status, data, extra = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...extra });
      res.end(req.method === "HEAD" ? undefined : JSON.stringify(data));
    };
    try {
      const url = new URL(req.url, "http://lokaal");
      const brokken = [];
      for await (const b of req) brokken.push(b);
      const body = brokken.length ? JSON.parse(Buffer.concat(brokken)) : null;

      if (url.pathname === "/auth/v1/user") {
        const c = jwt((req.headers.authorization ?? "").replace("Bearer ", ""));
        if (!c?.email) return stuur(401, { msg: "geen sessie" });
        return stuur(200, {
          id: c.sub, aud: "authenticated", role: "authenticated", email: c.email, app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z",
          factors: [{ id: "f1", factor_type: "totp", status: "verified" }],
        });
      }
      const rol = req.headers.apikey === service ? "service_role" : req.headers.apikey === anon ? "anon" : null;
      if (!rol) return stuur(401, { message: "onbekende sleutel" });

      const rpc = url.pathname.match(/^\/rest\/v1\/rpc\/(\w+)$/);
      if (rpc) {
        const args = Object.entries(body ?? {});
        const [f] = await als(
          db, "service_role",
          "select p.proargnames, p.proargtypes::regtype[]::text[] as typen, p.proretset from pg_proc p where p.proname = $1", [rpc[1]],
        );
        if (!f) return stuur(404, { code: "PGRST202", message: "functie bestaat niet" });
        const type = (k) => f.typen[f.proargnames.indexOf(k)];
        const params = args.map(([k, v]) => (type(k) === "jsonb" && v !== null ? JSON.stringify(v) : v));
        const invoer = args.map(([k], i) => `${naam(k)} => $${i + 1}::${type(k)}`).join(", ");
        const aanroep = `public.${naam(rpc[1])}(${invoer})`;
        if (f.proretset) return stuur(200, await als(db, rol, `select * from ${aanroep}`, params));
        return stuur(200, (await als(db, rol, `select ${aanroep} as uit`, params))[0]?.uit ?? null);
      }

      if (req.method !== "GET" && req.method !== "HEAD") return stuur(405, { message: "Schrijven gaat via functies" });
      const tabel = naam(url.pathname.match(/^\/rest\/v1\/(\w+)$/)[1]);
      const params = [];
      const w = waar(url, params);
      const kolommen = (url.searchParams.get("select") ?? "*").split(",").map((k) => (k.trim() === "*" ? "*" : naam(k.trim()))).join(", ");
      const volgorde = url.searchParams.get("order")?.split(",").map((o) => {
        const [k, r] = o.split(".");
        return `${naam(k)} ${r === "desc" ? "desc" : "asc"}`;
      }).join(", ");
      let sql = `select ${kolommen} from public.${tabel}${w}`;
      if (volgorde) sql += ` order by ${volgorde}`;
      if (url.searchParams.has("limit")) sql += ` limit ${Number(url.searchParams.get("limit"))}`;
      if (url.searchParams.has("offset")) sql += ` offset ${Number(url.searchParams.get("offset"))}`;
      const rijen = await als(db, rol, sql, params);
      const extra = {};
      if (String(req.headers.prefer).includes("count=exact")) {
        const [{ n }] = await als(db, rol, `select count(*)::int as n from public.${tabel}${w}`, params);
        extra["content-range"] = `*/${n}`;
      }
      return stuur(200, rijen, extra);
    } catch (e) {
      stuur(400, { code: e.code ?? "XX000", message: e.message });
    }
  });
  await new Promise((r) => server.listen(poort, "127.0.0.1", r));
  return { db, server };
}
