"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Facilities", href: "#" },
  { label: "Decree 1275", href: "#" },
  { label: "Mentorship", href: "#" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0a192f]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="bg-gradient-to-r from-[#06b6d4] to-[#4ce346] bg-clip-text text-xl font-black tracking-tight text-transparent"
        >
          BISpace
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold text-[#c4c6cf] md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-[#9cf0ff]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#9cf0ff]/35 px-4 text-sm font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
          >
            Sign In
          </Link>
          <Link
            href="/apply"
            className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#06b6d4] to-[#4ce346] px-4 text-sm font-black text-[#001f24] shadow-[0_0_22px_rgba(6,182,212,0.26)] transition hover:scale-[1.02]"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
