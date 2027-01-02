import type { Taal } from "./model";

const loc = (t: Taal) => (t === "nl" ? "nl-NL" : "en-GB");
/** Netjes afgerond: twee cijfers die ertoe doen, want preciezer weten we het niet. */
export function rond(n: number, t: Taal, cijfers = 2) {
  if (n === 0) return "0";
  const v = Math.abs(n) >= 100 ? Number(n.toPrecision(Math.max(cijfers, 2))) : Number(n.toPrecision(cijfers));
  return v.toLocaleString(loc(t), { maximumFractionDigits: v < 0.1 ? 3 : v < 1 ? 2 : 1 });
}
export const heel = (n: number, t: Taal) => Math.round(n).toLocaleString(loc(t));
/** Gewicht vanuit gram. */
export function gewicht(g: number, t: Taal, cijfers = 2) {
  if (g >= 999_500) return `${rond(g / 1e6, t, cijfers)} ${t === "nl" ? "ton" : "tonnes"}`;
  if (g >= 999.5) return `${rond(g / 1000, t, cijfers)} kg`;
  if (g > 0 && g < 1) return t === "nl" ? "minder dan 1 gram" : "under 1 gram";
  const r = rond(g, t, cijfers);
  return `${r} ${t === "nl" || r === "1" ? "gram" : "grams"}`;
}
export const kilo = (kg: number, t: Taal, cijfers = 2) => gewicht(kg * 1000, t, cijfers);
