/** Alle losse cijfers op één plek. De sleutel bij `bron` verwijst naar ./bronnen.ts. */
export const FEITEN = {
  totaalKg: 8.02e9, // CBS 2025, definitief
  perPersoon: 444,
  rest: 176.1,
  stromen: { gft: 87.1, papier: 38.5, pmd: 20.3, glas: 18.8 },
  /** Samenstelling restafval in procenten, Rijkswaterstaat 2023 */
  kliko: { gft: 31, papier: 20, plastic: 14, luiers: 6.1, textiel: 4.8, glas: 4.2, metaal: 3.5, overig: 17 },
  eten: { kg: 25.5, euro: 100, rook: 58 },
  poep: 128, // gram nat per dag
  plas: 1.42, // liter per dag
  inwoners: 8.02e9 / 444,
  autoPerKm: 0.235, // benzineauto, hele leven meegerekend
};
export const KG_PER_SECONDE = FEITEN.totaalKg / (365 * 24 * 3600);
