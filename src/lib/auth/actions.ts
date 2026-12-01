"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isUndcEmail } from "@/lib/utils";

export async function signInWithGoogle() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?error=supabase_not_configured");
  }

  const origin = (await headers()).get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
      queryParams: {
        hd: "undc.edu.pe",
        prompt: "select_account"
      }
    }
  });

  if (error || !data.url) {
    redirect(`/login?error=${encodeURIComponent(error?.message || "oauth_error")}`);
  }

  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/login");
}

export async function validateInstitutionalEmail(email: string) {
  if (!isUndcEmail(email)) {
    return { ok: false, message: "Acceso denegado: solo se permiten correos @undc.edu.pe" };
  }
  return { ok: true };
}
