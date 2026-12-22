import type { Locale } from "#lib/i18n.ts";

export const localizedPage = (slugs: Record<Locale, string>) => ({
	slugs,
	path: (locale: Locale) => `/${locale}/${slugs[locale]}/`,
	entries: () => Object.entries(slugs).map(([lang, slug]) => ({ lang, slug })),
	matchSlug: (value: string) => (Object.values(slugs).includes(value) ? value : undefined),
});
