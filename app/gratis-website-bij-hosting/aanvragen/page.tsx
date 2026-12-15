import type { Metadata } from "next";
import { Suspense } from "react";
import GratisWebsiteForm from "@/components/GratisWebsiteForm";
import { AANVRAAG_PAD } from "@/lib/contact-kanalen";
import { SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis website aanvragen: geef uw wensen door",
  description:
    "Vraag uw gratis website bij hosting aan. Geef uw wensen, een paar regels tekst en uw foto's door, wij schrijven en bouwen de rest. Contact via WhatsApp of e-mail.",
  alternates: { canonical: `${SITE_URL}${AANVRAAG_PAD}` },
};

export default function AanvragenPage() {
  return (
    <Suspense fallback={<p className="font-lato min-h-[50vh] px-6 py-40 text-center text-sm text-gray-500">Formulier laden…</p>}>
      <GratisWebsiteForm aanbod="hosting" />
    </Suspense>
  );
}
