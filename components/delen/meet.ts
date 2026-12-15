import type { MeetRoute, Stap } from "@/lib/delen/stappen";

const geteld = new Set<string>();

/** Eén keer per paginabezoek een dagtotaal ophogen. Er wordt niets op het apparaat bewaard. */
export function meet(route: MeetRoute, stap: Stap) {
  const sleutel = `${route}:${stap}`;
  if (geteld.has(sleutel)) return;
  geteld.add(sleutel);
  void fetch("/api/delen/meting", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ route, stap }), keepalive: true, credentials: "omit" }).catch(() => {});
}

/** POST naar een eigen route. Geeft altijd iets bruikbaars terug, ook zonder verbinding. */
export async function stuur<T>(pad: string, body: object): Promise<({ ok: true } & T) | { ok: false; fout: string; reden?: string; treffers?: { soort: string; tekst: string }[] }> {
  try {
    const r = await fetch(`/api/delen/${pad}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json();
    return r.ok ? { ...d, ok: true } : { ok: false, fout: "Er ging iets mis. Probeer het opnieuw.", ...d };
  } catch {
    return { ok: false, fout: "Geen verbinding. Je tekst staat hier nog. Probeer het opnieuw zodra je weer online bent." };
  }
}
