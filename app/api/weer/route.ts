import { NextResponse } from "next/server";
import { effectUitWeercode, seizoenEffect, weerInfo } from "@/lib/weer";

/** Actueel weer in Haarlem (Spaarndamseweg) via Open-Meteo. Gecachet voor 15 minuten. */
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=52.39&longitude=4.64&current=temperature_2m,weather_code,is_day,wind_speed_10m,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=1&timezone=Europe%2FAmsterdam";

export const revalidate = 900;

export async function GET() {
  try {
    const res = await fetch(URL, { next: { revalidate: 900 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
    const data = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number; is_day?: number; wind_speed_10m?: number; apparent_temperature?: number };
      daily?: { temperature_2m_max?: number[]; temperature_2m_min?: number[]; precipitation_probability_max?: number[] };
    };
    const c = data.current ?? {};
    const d = data.daily ?? {};
    const rond = (n: unknown) => (typeof n === "number" ? Math.round(n) : null);
    const effect = effectUitWeercode(c.weather_code ?? 3, c.is_day !== 0);
    const temp = typeof c.temperature_2m === "number" ? Math.round(c.temperature_2m) : null;
    return NextResponse.json(
      {
        ...weerInfo(effect, temp),
        code: c.weather_code ?? null,
        voelt: rond(c.apparent_temperature),
        wind: rond(c.wind_speed_10m),
        max: rond(d.temperature_2m_max?.[0]),
        min: rond(d.temperature_2m_min?.[0]),
        regenkans: rond(d.precipitation_probability_max?.[0]),
      },
      {
        headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800" },
      },
    );
  } catch {
    return NextResponse.json(weerInfo(seizoenEffect(), null), {
      headers: { "Cache-Control": "public, s-maxage=300" },
    });
  }
}
