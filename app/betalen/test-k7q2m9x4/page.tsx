import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ingGeconfigureerd, verstuurOrder } from "@/lib/ing-checkout";
import { SITE_URL } from "@/lib/seo-config";

/**
 * TIJDELIJK: testbetaling van €1 via ING Checkout, om de hele betaalflow live te testen
 * (betaalpagina → terugkeer → exchange-webhook → bevestigingsmail). Niet gelinkt, noindex.
 * Na het testen deze map verwijderen.
 */
export const metadata: Metadata = { title: "Testbetaling", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

async function startTestbetaling(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").trim().slice(0, 200);
  const referentie = `HOST-TEST-J-${Date.now().toString(36).toUpperCase()}`;
  const r = await verstuurOrder({
    serviceId: process.env.ING_SL_CODE!.trim(),
    description: "Allesis testbetaling",
    reference: referentie,
    amount: { value: 100, currency: "EUR" },
    returnUrl: `${SITE_URL}/hosting/betaald?ref=${referentie}`,
    exchangeUrl: `${SITE_URL}/api/betalen/exchange`,
    ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { customer: { email, firstName: "Test" } } : {}),
  });
  if (!r.ok) {
    console.error("[ing-test] order mislukt", JSON.stringify(r.pogingen));
    redirect("/betalen/test-k7q2m9x4?fout=1");
  }
  redirect(r.data.links!.redirect!);
}

export default async function TestbetalingPage({ searchParams }: { searchParams: Promise<{ fout?: string }> }) {
  const { fout } = await searchParams;
  const actief = ingGeconfigureerd();
  return (
    <div className="bg-slate-50 px-6 pb-24 pt-32 md:pt-40">
      <form
        action={startTestbetaling}
        className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-amber-600">Tijdelijke testpagina</p>
        <h1 className="font-sora mt-2 text-2xl font-bold text-[#0b1220]">Testbetaling € 1,00</h1>
        <p className="font-lato mt-3 text-[15px] leading-relaxed text-slate-600">
          Start een echte betaling van € 1,00 via ING Checkout (iDEAL). Zo test u de hele flow: betalen, terugkeren naar de
          bedankpagina en de bevestigingsmail.
        </p>
        <label className="font-lato mt-6 block text-sm font-bold text-slate-700" htmlFor="email">
          E-mail voor de bevestiging (optioneel)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="u@voorbeeld.nl"
          className="font-lato mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-[15px] outline-none focus:border-slate-500"
        />
        {fout && (
          <p role="alert" className="font-lato mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            ING gaf geen betaallink terug. Kijk in de Vercel-logs bij “[ing-test]”.
          </p>
        )}
        <button
          type="submit"
          disabled={!actief}
          className="font-lato mt-6 w-full rounded-xl bg-primary py-3.5 font-bold text-white transition hover:bg-primary-dark disabled:opacity-50"
        >
          {actief ? "Betaal € 1,00 met iDEAL →" : "ING is niet ingesteld"}
        </button>
      </form>
    </div>
  );
}
