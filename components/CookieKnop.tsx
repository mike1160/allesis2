"use client";
import { OPNIEUW_KIEZEN } from "@/lib/cookie-keuze";

/** Keuze later wijzigen of intrekken. */
export default function CookieKnop() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPNIEUW_KIEZEN))} className="underline underline-offset-4">
      Cookie-instellingen
    </button>
  );
}
