import type { Language } from "./translations";

export const LANGUAGES: readonly Language[] = ["en", "es"];
export const isLanguage = (value?: string): value is Language =>
  LANGUAGES.some((language) => language === value);
