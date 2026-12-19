import type { Locale } from "#lib/i18n.ts";

const monthYearFormatters: Record<Locale, Intl.DateTimeFormat> = {
	de: new Intl.DateTimeFormat("de-DE", { month: "short", year: "numeric", timeZone: "UTC" }),
	en: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
};

const resumeDate = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/;

/**
 * Formats a JSON Resume date ("2024-03" or "2024-03-15") as month and year; a bare year stays as it is.
 * Throws on anything else, so a typo in the resume data fails the build instead of reaching the page.
 */
export const formatMonthYear = (value: string, locale: Locale): string => {
	const match = resumeDate.exec(value);
	if (!match)
		throw new Error(`Invalid resume date "${value}": expected YYYY, YYYY-MM or YYYY-MM-DD`);
	const [, year, month, day = "01"] = match;
	if (month === undefined) return value;

	const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
	const roundTrips =
		date.getUTCFullYear() === Number(year) &&
		date.getUTCMonth() === Number(month) - 1 &&
		date.getUTCDate() === Number(day);
	if (!roundTrips) throw new Error(`Invalid resume date "${value}": no such day`);

	return monthYearFormatters[locale].format(date);
};
