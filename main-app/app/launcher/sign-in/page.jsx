
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";

import { signInReturn } from "@/lib/sign-in-return";
import { createClient } from "@/lib/supabase/client";
import WalletRule from "../WalletRule";
import styles from "./sign-in.module.css";

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState(() => {
    switch (searchParams.get("google")) {
      case "unavailable": return "Google sign-in is currently unavailable. Please use email and password.";
      case "incomplete": return "Google sign-in was not completed. Try again or use email and password.";
      default: return "";
    }
  });
  const [message, setMessage] = useState("");

  const verified = searchParams.get("verified") === "true";

  useEffect(() => {
    if (verified) {
      setMessage(
        "Your email has been verified successfully. You can now sign in."
      );
    }
  }, [verified]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setMessage("");

    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: form.email.trim(),
          password: form.password,
        });

      if (signInError) {
        console.error("SUPABASE SIGN IN ERROR:", signInError);

        setError(
          "We couldn't sign you in. Please check your email and password."
        );
        return;
      }

      if (!data?.user) {
        setError("We couldn't complete the sign-in. Please try again.");
        return;
      }

      if (!data.user.email_confirmed_at) {
        setError(
          "Please verify your email address before signing in."
        );
        return;
      }

      router.push(signInReturn(searchParams.get("returnTo")));
      router.refresh();
    } catch (err) {
      console.error("SIGN IN ERROR:", err);

      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

 async function handleResendVerification() {
  if (resending) return;

  setError("");
  setMessage("");

  const normalizedEmail = form.email.trim().toLowerCase();

  if (!normalizedEmail) {
    setError("Enter your email address first.");
    return;
  }

  try {
    setResending(true);

    const { error: resendError } =
      await supabase.auth.resend({
        type: "signup",
        email: normalizedEmail,
        options: {
          emailRedirectTo:
            `${window.location.origin}/launcher/success`,
        },
      });

    if (resendError) {
  console.error("SUPABASE RESEND ERROR:", resendError);

  setError(
    `${resendError.message} (${resendError.code || resendError.status || "unknown"})`
  );

  return;
}

    setMessage(
      "If your account is eligible for verification, a new email has been sent. Please check your inbox and spam folder."
    );
  } catch (err) {
    console.error(
      "RESEND VERIFICATION ERROR:",
      err
    );

    setError(
      "Something went wrong. Please try again later."
    );
  } finally {
    setResending(false);
  }
}

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
      <section className={styles.card} aria-labelledby="signin-title">
        <div className={styles.header}>
          <Image src="/playlive-icon.png" alt="PlayLive" width={42} height={42}/>

          <h1 id="signin-title">Welcome back.</h1>

          <p>
            Sign in to your PlayLive account to access your
            games and launcher.
          </p>
        </div>

        {message && (
          <div className={styles.success} role="status">
            {message}
          </div>
        )}

        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}

        <form action={"/auth/google?returnTo=" + encodeURIComponent(signInReturn(searchParams.get("returnTo")))} method="post">
          <button type="submit" className={styles.google} disabled={loading || resending}>
            <FcGoogle size={20} aria-hidden="true"/> Continue with Google
          </button>
        </form>
        <div className={styles.divider}>or sign in with email</div>
        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
              placeholder="you@example.com"
            />
          </div>

          <div className={styles.field}>
            <div className={styles.passwordHeader}>
              <label htmlFor="password">Password</label>

              <Link
                href="/launcher/forgot-password"
                className={styles.forgot}
              >
                Forgot password?
              </Link>
            </div>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              disabled={loading}
              placeholder="Your password"
            />
          </div>

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <button
          type="button"
          className={styles.resend}
          onClick={handleResendVerification}
          disabled={resending}
        >
          {resending
            ? "Sending..."
            : "Resend verification email"}
        </button>

        <p className={styles.footer}>
          Don't have an account?{" "}
          <Link href="/launcher/register">
            Create one
          </Link>
        </p>
      </section>
      <WalletRule/>
      </div>
    </main>
  );
}

