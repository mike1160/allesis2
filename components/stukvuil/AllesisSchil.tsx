"use client";

import { usePathname } from "next/navigation";

/** Menu, voettekst en pop-ups van Allesis. Stuk Vuil heeft een eigen gezicht en laat ze weg. */
export default function AllesisSchil({ children }: { children: React.ReactNode }) {
  return /^\/stukvuil(\/|$)/.test(usePathname() ?? "") ? null : children;
}
