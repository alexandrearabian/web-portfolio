"use client";

import { useLanguage } from "~/contexts/LanguageContext";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="bg-foreground text-background sr-only z-[60] px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      {t.skip}
    </a>
  );
}
