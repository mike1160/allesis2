"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { BEWAARD, KEUZE_GEMAAKT } from "@/lib/cookie-keuze";

/* meet-ID van de Google Analytics-property van allesis.nl; openbaar, geen geheim */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-TCSW7KVZZ4";
/* hier meten we nooit: afgeschermde pagina's en Allesis Delen */
const PRIVE = /^\/(admin|dashboard|delen|login|account)(\/|$)/;

type Venster = Window & { dataLayer?: unknown[] } & Record<string, unknown>;

/** Google Analytics: wordt pas geladen nadat de bezoeker op Accepteren klikte. */
export default function GoogleMeting() {
  const pad = usePathname() || "/";

  useEffect(() => {
    const w = window as unknown as Venster;
    const bijwerken = () => {
      const mag = localStorage.getItem(BEWAARD) === "ja" && !PRIVE.test(pad);
      w[`ga-disable-${GA_ID}`] = !mag;
      if (!mag || document.getElementById("ga-script")) return;
      w.dataLayer = w.dataLayer || [];
      const gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      } as (...a: unknown[]) => void;
      gtag("js", new Date());
      gtag("config", GA_ID);
      const s = document.createElement("script");
      s.id = "ga-script";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    bijwerken();
    window.addEventListener(KEUZE_GEMAAKT, bijwerken);
    return () => window.removeEventListener(KEUZE_GEMAAKT, bijwerken);
  }, [pad]);

  return null;
}
