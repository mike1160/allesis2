import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase-server";

/** Zelfde eisen als /admin: het beheeradres én een sessie waarin de 2FA-code is ingevuld (AAL2). */
async function controleer(): Promise<{ email: string } | { terug: string }> {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { terug: "/login?terug=/admin/delen" };
  if (user.email !== process.env.ADMIN_EMAIL && user.email !== "info@allesis.nl") return { terug: "/dashboard" };
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") return { terug: aal?.nextLevel === "aal2" ? "/login?stap=2fa&terug=/admin/delen" : "/dashboard?2fa=verplicht" };
  return { email: user.email };
}

export async function eisBeheerder(): Promise<string> {
  const r = await controleer();
  if ("terug" in r) redirect(r.terug);
  return r.email;
}

/** Voor API-routes: het e-mailadres van de beheerder, of null. De proxy dekt /api niet, dus elke route controleert dit zelf. */
export async function beheerder(): Promise<string | null> {
  const r = await controleer();
  return "email" in r ? r.email : null;
}
