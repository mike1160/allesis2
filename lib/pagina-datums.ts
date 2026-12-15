import DATUMS from "@/lib/pagina-datums.json";

export type PaginaDatums = { gepubliceerd: string; gewijzigd: string };

/** Publicatie- en wijzigingsdatum (JJJJ-MM-DD) van een pagina, uit de git-historie. */
export function datumsVan(pad: string): PaginaDatums | undefined {
  const d = (DATUMS as unknown as Record<string, [string, string]>)[pad === "" ? "/" : pad];
  return d ? { gepubliceerd: d[0], gewijzigd: d[1] } : undefined;
}
