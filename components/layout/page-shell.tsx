import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl py-12 sm:py-16">
        <div className="max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-[#c4c6cf]">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/apply"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_28px_rgba(0,218,243,0.22)] transition hover:scale-[1.02]"
            >
              Apply Now
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#9cf0ff]/35 bg-white/[0.035] px-6 text-sm font-black text-white transition hover:border-[#4ce346]/70 hover:bg-[#4ce346]/10"
            >
              Contact BISpace
            </Link>
          </div>
        </div>

        <div className="mt-14">{children}</div>
      </section>
    </main>
  );
}
