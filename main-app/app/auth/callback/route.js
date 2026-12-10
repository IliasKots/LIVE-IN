import { NextResponse } from "next/server";
import { signInReturn } from "@/lib/sign-in-return";
import { createClient } from "@/lib/supabase/server";

export async function GET(request) {
  const code = new URL(request.url).searchParams.get("code");
  const acceptedAt = request.cookies.get("playlive-google-signup")?.value;
  let destination = acceptedAt ? "/launcher/register?google=incomplete" : "/launcher/sign-in?google=incomplete";
  if (code) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data.user) {
        if (acceptedAt && !data.user.user_metadata?.accepted_terms_at) {
          const saved = await supabase.auth.updateUser({
            data: { terms_version: "1.0", privacy_version: "1.0", accepted_terms_at: acceptedAt }
          });
          if (saved.error) throw saved.error;
        }
        destination = signInReturn(new URL(request.url).searchParams.get("returnTo"));
      }
    } catch {
      // Return the visitor to sign-in if the session exchange is unavailable.
    }
  }
  const response = NextResponse.redirect(new URL(destination, request.url), 303);
  response.cookies.set("playlive-google-signup", "", { path: "/auth/callback", maxAge: 0 });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}