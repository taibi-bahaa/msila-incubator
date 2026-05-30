"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

export type SiteLocale = "en" | "fr" | "ar";
export type SiteTheme = "light" | "dark";

type SitePreferencesContextValue = {
  locale: SiteLocale;
  theme: SiteTheme;
  direction: "ltr" | "rtl";
  setLocale: (locale: SiteLocale) => void;
  setTheme: (theme: SiteTheme) => void;
  toggleTheme: () => void;
  t: (key: keyof typeof translations.en) => string;
};

type LocaleDetection = {
  locale: SiteLocale;
  usedFallback: boolean;
};

type ThemeDetection = {
  theme: SiteTheme;
  usedFallback: boolean;
};

const localeStorageKey = "bispace:locale";
const themeStorageKey = "bispace:theme";
const fallbackHintStorageKey = "bispace:preference-hint-dismissed";

export const localeLabels: Record<SiteLocale, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
};

const translations = {
  en: {
    about: "About",
    services: "Services",
    programs: "Programs",
    startups: "Startups",
    team: "Team",
    blog: "Blog",
    contact: "Contact",
    signIn: "Sign In",
    applyNow: "Apply Now",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    language: "Language",
    theme: "Theme",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    preferenceHint:
      "Simple mode is active: Arabic language and light theme. You can change both from the header toggles.",
    dismiss: "Got it",
  },
  fr: {
    about: "À propos",
    services: "Services",
    programs: "Programmes",
    startups: "Startups",
    team: "Équipe",
    blog: "Blog",
    contact: "Contact",
    signIn: "Connexion",
    applyNow: "Postuler",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    theme: "Thème",
    lightMode: "Mode clair",
    darkMode: "Mode sombre",
    preferenceHint:
      "Mode simple activé : arabe et thème clair. Vous pouvez les modifier depuis les boutons de l'en-tête.",
    dismiss: "Compris",
  },
  ar: {
    about: "عن الحاضنة",
    services: "الخدمات",
    programs: "البرامج",
    startups: "الشركات الناشئة",
    team: "الفريق",
    blog: "المدونة",
    contact: "اتصل بنا",
    signIn: "تسجيل الدخول",
    applyNow: "قدّم الآن",
    openMenu: "فتح قائمة التصفح",
    closeMenu: "إغلاق قائمة التصفح",
    language: "اللغة",
    theme: "المظهر",
    lightMode: "الوضع الفاتح",
    darkMode: "الوضع الداكن",
    preferenceHint:
      "تم تشغيل الوضع البسيط: اللغة العربية والمظهر الفاتح. يمكنك تغييرهما من أزرار الشريط العلوي.",
    dismiss: "فهمت",
  },
} as const;

const SitePreferencesContext =
  createContext<SitePreferencesContextValue | null>(null);

function detectLocale(): LocaleDetection {
  if (typeof navigator === "undefined") {
    return { locale: "ar", usedFallback: true };
  }

  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  const matchedLanguage = languages
    .map((language) => language.toLowerCase())
    .find(
      (language) =>
        language.startsWith("ar") ||
        language.startsWith("fr") ||
        language.startsWith("en"),
    );

  if (matchedLanguage?.startsWith("ar")) {
    return { locale: "ar", usedFallback: false };
  }

  if (matchedLanguage?.startsWith("fr")) {
    return { locale: "fr", usedFallback: false };
  }

  if (matchedLanguage?.startsWith("en")) {
    return { locale: "en", usedFallback: false };
  }

  return { locale: "ar", usedFallback: true };
}

function detectTheme(): ThemeDetection {
  if (typeof window === "undefined" || !window.matchMedia) {
    return { theme: "light", usedFallback: true };
  }

  if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    return { theme: "light", usedFallback: false };
  }

  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return { theme: "dark", usedFallback: false };
  }

  return { theme: "light", usedFallback: true };
}

function readStoredLocale(): SiteLocale | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storedLocale = window.localStorage.getItem(localeStorageKey);

  return storedLocale === "en" || storedLocale === "fr" || storedLocale === "ar"
    ? storedLocale
    : null;
}

function readStoredTheme(): SiteTheme | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storedTheme = window.localStorage.getItem(themeStorageKey);

  return storedTheme === "light" || storedTheme === "dark" ? storedTheme : null;
}

function resolveInitialPreferences() {
  const storedLocale = readStoredLocale();
  const storedTheme = readStoredTheme();
  const localeDetection = detectLocale();
  const themeDetection = detectTheme();
  const usedFallback =
    (!storedLocale && localeDetection.usedFallback) ||
    (!storedTheme && themeDetection.usedFallback);

  return {
    locale: storedLocale ?? localeDetection.locale,
    theme: storedTheme ?? (usedFallback ? "light" : themeDetection.theme),
    usedFallback,
  };
}

export function SitePreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [initialPreferences] = useState(resolveInitialPreferences);
  const [locale, setLocaleState] = useState<SiteLocale>(
    initialPreferences.locale,
  );
  const [theme, setThemeState] = useState<SiteTheme>(initialPreferences.theme);
  const [isFallbackHintDismissed, setIsFallbackHintDismissed] = useState(
    () =>
      typeof window !== "undefined" &&
      window.localStorage.getItem(fallbackHintStorageKey) === "true",
  );
  const direction = locale === "ar" ? "rtl" : "ltr";
  const showFallbackHint =
    initialPreferences.usedFallback &&
    !isFallbackHintDismissed &&
    !pathname?.startsWith("/dashboard");

  useEffect(() => {
    const root = document.documentElement;

    root.lang = locale;
    root.dir = direction;
    root.dataset.theme = theme;
    document.body.dataset.surface = pathname?.startsWith("/dashboard")
      ? "dashboard"
      : "public";
  }, [direction, locale, pathname, theme]);

  useEffect(() => {
    if (readStoredTheme() || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      setThemeState(event.matches ? "light" : "dark");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  const value = useMemo<SitePreferencesContextValue>(
    () => ({
      locale,
      theme,
      direction,
      setLocale: (nextLocale) => {
        setLocaleState(nextLocale);
        window.localStorage.setItem(localeStorageKey, nextLocale);
        setIsFallbackHintDismissed(true);
      },
      setTheme: (nextTheme) => {
        setThemeState(nextTheme);
        window.localStorage.setItem(themeStorageKey, nextTheme);
        setIsFallbackHintDismissed(true);
      },
      toggleTheme: () => {
        setThemeState((currentTheme) => {
          const nextTheme = currentTheme === "dark" ? "light" : "dark";
          window.localStorage.setItem(themeStorageKey, nextTheme);
          setIsFallbackHintDismissed(true);

          return nextTheme;
        });
      },
      t: (key) => translations[locale][key] ?? translations.en[key],
    }),
    [direction, locale, theme],
  );

  return (
    <SitePreferencesContext.Provider value={value}>
      {children}
      {showFallbackHint ? (
        <div className="preference-fallback-hint fixed inset-x-4 top-20 z-[95] mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-[#06b6d4]/25 bg-white/90 px-4 py-3 text-sm font-bold leading-6 text-[#081a2e] shadow-2xl shadow-black/15 backdrop-blur-xl">
          <span>{translations[locale].preferenceHint}</span>
          <button
            type="button"
            onClick={() => {
              window.localStorage.setItem(fallbackHintStorageKey, "true");
              setIsFallbackHintDismissed(true);
            }}
            className="shrink-0 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#4ce346] px-3 py-1.5 text-xs font-black text-[#001f24]"
          >
            {translations[locale].dismiss}
          </button>
        </div>
      ) : null}
    </SitePreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  const context = useContext(SitePreferencesContext);

  if (!context) {
    throw new Error(
      "useSitePreferences must be used within SitePreferencesProvider",
    );
  }

  return context;
}
