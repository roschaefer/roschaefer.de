import type { Locale } from "#lib/i18n.ts";

const monthYearFormatters: Record<Locale, Intl.DateTimeFormat> = {
	de: new Intl.DateTimeFormat("de-DE", { month: "short", year: "numeric", timeZone: "UTC" }),
	en: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
};

/** Formats a JSON Resume date ("2024-03" or "2024-03-15") as month and year; a bare year stays as it is. */
export const formatMonthYear = (value: string, locale: Locale): string => {
	if (!/^\d{4}-\d{2}(-\d{2})?$/.test(value)) return value;
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? value : monthYearFormatters[locale].format(date);
};
