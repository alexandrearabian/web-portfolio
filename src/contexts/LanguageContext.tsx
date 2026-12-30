"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { crossfade } from "~/lib/crossfade";
import { translations } from "~/lib/translations";
import type { Language, TranslationKeys } from "~/lib/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKeys;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

// The first language is the page's own (proxy.ts picks which page), so it
// never renders in English and then flips to Spanish. Switching happens in
// place, and is saved in a cookie for the next visit.
export function LanguageProvider({
  initial,
  children,
}: {
  initial: Language;
  children: ReactNode;
}) {
  const [language, setLanguage] = useState<Language>(initial);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    (): LanguageContextType => ({
      language,
      t: translations[language],
      setLanguage: (lang) => {
        if (lang === language) return;
        crossfade(() => setLanguage(lang));
        document.title = translations[lang].meta.title;
        document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
        // On a language's own address (/es), the address follows.
        const path = location.pathname.replace(
          /^\/(en|es)(?=\/|$)/,
          `/${lang}`,
        );
        if (path !== location.pathname)
          history.replaceState(
            null,
            "",
            path + location.search + location.hash,
          );
      },
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
