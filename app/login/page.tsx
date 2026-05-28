"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function getDemoDashboardRoute(email: string | null | undefined) {
  const normalizedEmail = email?.trim().toLowerCase();

  switch (normalizedEmail) {
    case "admin@msila.dz":
      return "/dashboard/admin";
    case "professor@msila.dz":
      return "/dashboard/professor";
    case "director@msila.dz":
      return "/dashboard/director";
    case "dev@msila.dz":
      return "/dashboard/developer";
    default:
      return "/dashboard/student";
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    const supabase = createClient();

    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError || !authData.user) {
      setErrorMessage(authError?.message ?? "Unable to sign in.");
      setIsLoading(false);
      return;
    }

    router.push(getDemoDashboardRoute(authData.user.email));
    router.refresh();
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#061b31] px-5 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(0,227,253,0.2),transparent_34%),radial-gradient(circle_at_20%_82%,rgba(76,227,70,0.09),transparent_30%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00daf3]/10 blur-[130px]" />

      <section className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mx-auto mb-8 flex w-fit items-center gap-3 text-sm font-black uppercase tracking-[0.18em] text-[#9cf0ff]"
        >
          <ShieldCheck size={18} aria-hidden="true" />
          BISpace Gateway
        </Link>

        <div className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/25 backdrop-blur-2xl sm:p-9">
          <div className="text-center">
            <p className="mx-auto mb-5 inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Secure Access
            </p>
            <h1 className="text-3xl font-black leading-tight tracking-normal sm:text-4xl">
              Sign In to{" "}
              <span className="bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] bg-clip-text text-transparent">
                BISpace
              </span>
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#c4c6cf]">
              Access your incubator workspace, projects, mentoring, and
              administrative tools.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Email
              </span>
              <span className="relative block">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9cf0ff]"
                  size={18}
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@univ-msila.dz"
                  className="h-14 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-12 py-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Password
              </span>
              <span className="relative block">
                <Lock
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9cf0ff]"
                  size={18}
                  aria-hidden="true"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-14 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-12 py-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                />
              </span>
            </label>

            {errorMessage ? (
              <p className="rounded-lg border border-red-300/20 bg-red-400/10 px-4 py-3 text-sm font-semibold leading-6 text-red-100">
                {errorMessage}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] px-8 text-sm font-black text-black shadow-[0_0_24px_rgba(0,218,243,0.28)] transition hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(0,218,243,0.52)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} aria-hidden="true" />
              ) : (
                <ArrowRight size={20} strokeWidth={2.4} aria-hidden="true" />
              )}
              Sign In to BISpace
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
