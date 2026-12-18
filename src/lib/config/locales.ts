import type { Locale } from "#lib/i18n.ts";

export const openGraphLocales: Record<Locale, string> = { de: "de_DE", en: "en_US" };

export const otherLocale = (locale: Locale): Locale => (locale === "de" ? "en" : "de");
