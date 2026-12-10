import { NextResponse } from "next/server";
import { signInReturn } from "@/lib/sign-in-return";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  const signup = new URL(request.url).searchParams.get("intent") === "signup";
  const returnTo = signInReturn(new URL(request.url).searchParams.get("returnTo"));
  const page = signup ? "/launcher/register" : "/launcher/sign-in";
  const unavailable = new URL(page + "?google=unavailable", request.url);
  unavailable.searchParams.set("returnTo", returnTo);
  const callback = new URL("/auth/callback", request.url);
  callback.searchParams.set("returnTo", returnTo);
  try {
    if (signup && (await request.formData()).get("acceptTerms") !== "on") {
      return NextResponse.redirect(new URL(page + "?google=terms", request.url), 303);
    }
    const settings = await fetch(process.env.NEXT_PUBLIC_SUPABASE_URL + "/auth/v1/settings", {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
      cache: "no-store"
    });
    if (!settings.ok || !(await settings.json()).external?.google) {
      return NextResponse.redirect(unavailable, 303);
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callback.href,
        skipBrowserRedirect: true
      }
    });
    const response = NextResponse.redirect(error || !data.url ? unavailable : data.url, 303);
    response.cookies.set("playlive-google-signup", signup ? new Date().toISOString() : "", {
      httpOnly: true, secure: new URL(request.url).protocol === "https:", sameSite: "lax",
      path: "/auth/callback", maxAge: signup && !error ? 1800 : 0
    });
    return response;
  } catch {
    return NextResponse.redirect(unavailable, 303);
  }
}