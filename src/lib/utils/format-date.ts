import type { Locale } from "#lib/i18n.ts";

const monthYearFormatters: Record<Locale, Intl.DateTimeFormat> = {
	de: new Intl.DateTimeFormat("de-DE", { month: "short", year: "numeric", timeZone: "UTC" }),
	en: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
};

/** Formats a JSON Resume date ("2024", "2024-03" or "2024-03-15") as month and year. */
export const formatMonthYear = (value: string, locale: Locale): string =>
	/^\d{4}(-\d{2}){0,2}$/.test(value) ? monthYearFormatters[locale].format(new Date(value)) : value;
