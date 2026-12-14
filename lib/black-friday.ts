/** Kerst- en nieuwjaarsactie (voorheen Black Friday): gratis website bij overstap naar hosting (€20 p/m, min. 1 jaar). Loopt t/m 31 januari 2027. */
export const BLACK_FRIDAY_EINDE = new Date("2027-01-31T23:59:59+01:00").getTime();

export function blackFridayActief(nu = Date.now()): boolean {
  return nu <= BLACK_FRIDAY_EINDE;
}
