import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase-server";
import AdminClient from "@/components/dashboard/AdminClient";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Only allow admin email
  if (user.email !== process.env.ADMIN_EMAIL && user.email !== "info@allesis.nl") {
    redirect("/dashboard");
  }

  // Beheer alleen met tweestapsverificatie (AAL2): zonder 2FA eerst instellen, anders eerst de code invullen.
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") {
    redirect(aal?.nextLevel === "aal2" ? "/login?stap=2fa&terug=/admin" : "/dashboard?2fa=verplicht");
  }

  const { data: klanten } = await supabase
    .from("klanten")
    .select("*, hosting_pakketten(*), domeinen(*)");

  return <AdminClient klanten={klanten || []} />;
}
export const dynamic = 'force-dynamic';
