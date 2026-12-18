import type { Locale } from "#lib/i18n.ts";

export const localeRoutes = {
	de: {
		home: "/de/",
		imprint: "/de/impressum/",
		privacy: "/de/datenschutz/",
		redactedClient: "/de/auf-anfrage/",
	},
	en: {
		home: "/en/",
		imprint: "/en/imprint/",
		privacy: "/en/privacy/",
		redactedClient: "/en/on-request/",
	},
} as const satisfies Record<Locale, Record<string, string>>;

export const openGraphLocales: Record<Locale, string> = { de: "de_DE", en: "en_US" };

export const otherLocale = (locale: Locale): Locale => (locale === "de" ? "en" : "de");
