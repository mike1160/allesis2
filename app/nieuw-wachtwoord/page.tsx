import type { Metadata } from "next";
import { Suspense } from "react";
import NieuwWachtwoordForm from "@/components/auth/NieuwWachtwoordForm";
import PremiumCard from "@/components/subpage/PremiumCard";
import SubpageHero from "@/components/subpage/SubpageHero";

export const metadata: Metadata = {
  title: "Nieuw wachtwoord kiezen",
  description: "Kies een nieuw wachtwoord voor uw Allesis-account.",
  robots: { index: false, follow: false },
};

export default function NieuwWachtwoordPage() {
  return (
    <>
      <SubpageHero eyebrow="Klantenpaneel" title="Nieuw wachtwoord" subtitle="Kies een nieuw wachtwoord voor uw account" />
      <div className="flex min-h-[50vh] items-center justify-center bg-neutral-light/50 px-6 py-16 md:py-20">
        <div className="w-full max-w-md">
          <PremiumCard className="!p-8">
            <Suspense>
              <NieuwWachtwoordForm />
            </Suspense>
          </PremiumCard>
        </div>
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
