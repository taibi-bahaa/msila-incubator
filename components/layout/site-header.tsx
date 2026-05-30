"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import {
  localeLabels,
  type SiteLocale,
  useSitePreferences,
} from "@/components/preferences/site-preferences-provider";

const navLinks = [
  { labelKey: "about", href: "/about" },
  { labelKey: "services", href: "/services" },
  { labelKey: "programs", href: "/programs" },
  { labelKey: "startups", href: "/startups" },
  { labelKey: "team", href: "/team" },
  { labelKey: "blog", href: "/blog" },
  { labelKey: "contact", href: "/contact" },
] as const;

const languageOptions: SiteLocale[] = ["en", "fr", "ar"];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { locale, setLocale, theme, toggleTheme, t } = useSitePreferences();

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header className="fixed top-0 z-[80] w-full border-b border-white/10 bg-[#0a192f]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <Image
            src="/logos/bis-logo.jpg"
            alt="BISpace logo"
            width={38}
            height={38}
            unoptimized
            className="size-9 rounded-xl bg-white object-contain p-1"
            priority
          />
          <span className="bg-gradient-to-r from-[#06b6d4] to-[#4ce346] bg-clip-text text-xl font-black tracking-tight text-transparent">
            BISpace
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-bold text-[#c4c6cf] lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.labelKey}
              href={link.href}
              className={`transition hover:text-[#9cf0ff] ${
                pathname === link.href ? "text-[#9cf0ff]" : ""
              }`}
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <label className="relative hidden h-10 items-center rounded-full border border-white/10 bg-white/[0.055] px-3 text-[#9cf0ff] sm:inline-flex">
            <Languages size={16} aria-hidden="true" />
            <span className="sr-only">{t("language")}</span>
            <select
              value={locale}
              onChange={(event) => setLocale(event.target.value as SiteLocale)}
              className="h-full cursor-pointer bg-transparent pl-2 text-xs font-black uppercase outline-none"
              aria-label={t("language")}
            >
              {languageOptions.map((language) => (
                <option key={language} value={language} className="bg-[#061b31]">
                  {localeLabels[language]}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.055] text-[#9cf0ff] transition hover:border-[#9cf0ff]/40 hover:bg-[#00daf3]/10 focus:outline-none focus:ring-2 focus:ring-[#9cf0ff]/60"
            aria-label={theme === "dark" ? t("lightMode") : t("darkMode")}
            title={theme === "dark" ? t("lightMode") : t("darkMode")}
          >
            {theme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#9cf0ff]/35 px-4 text-sm font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
          >
            {t("signIn")}
          </Link>
          <Link
            href="/apply"
            className="hidden h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#06b6d4] to-[#4ce346] px-4 text-sm font-black text-[#001f24] shadow-[0_0_22px_rgba(6,182,212,0.26)] transition hover:scale-[1.02] sm:inline-flex"
          >
            {t("applyNow")}
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="grid size-11 touch-manipulation place-items-center rounded-full border border-white/10 bg-white/[0.07] text-white transition hover:border-[#9cf0ff]/40 focus:outline-none focus:ring-2 focus:ring-[#9cf0ff]/60 lg:hidden"
            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
            aria-controls="mobile-site-navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="lg:hidden">
          <button
            type="button"
            aria-label={t("closeMenu")}
            className="fixed inset-0 top-16 z-[70] cursor-default bg-black/45 backdrop-blur-[2px]"
            onClick={() => setIsMenuOpen(false)}
          />
          <nav
            id="mobile-site-navigation"
            className="fixed inset-x-4 top-19 z-[90] grid max-h-[calc(100dvh-5.5rem)] gap-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-[#061b31]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.labelKey}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-xs font-black transition hover:bg-white/[0.06] hover:text-[#9cf0ff] focus:outline-none focus:ring-2 focus:ring-[#9cf0ff]/50 ${
                  pathname === link.href ? "bg-[#00daf3]/10 text-[#9cf0ff]" : "text-[#c4c6cf]"
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}
            <label className="mt-1.5 flex h-10 items-center rounded-full border border-white/10 bg-white/[0.055] px-3 text-[#9cf0ff]">
              <Languages size={15} aria-hidden="true" />
              <span className="sr-only">{t("language")}</span>
              <select
                value={locale}
                onChange={(event) => setLocale(event.target.value as SiteLocale)}
                className="h-full flex-1 cursor-pointer bg-transparent pl-2 text-xs font-black uppercase outline-none"
                aria-label={t("language")}
              >
                {languageOptions.map((language) => (
                  <option key={language} value={language} className="bg-[#061b31]">
                    {localeLabels[language]}
                  </option>
                ))}
              </select>
            </label>
            <Link
              href="/apply"
              onClick={() => setIsMenuOpen(false)}
              className="mt-1.5 inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#06b6d4] to-[#4ce346] px-4 text-xs font-black text-[#001f24] shadow-[0_0_24px_rgba(6,182,212,0.25)] focus:outline-none focus:ring-2 focus:ring-[#9cf0ff]/60"
            >
              {t("applyNow")}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
