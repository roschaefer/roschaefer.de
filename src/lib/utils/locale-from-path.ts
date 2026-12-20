import { isLocale, type Locale } from "#lib/i18n.ts";
import { defaultSiteLocale } from "#lib/utils/locale-preference.ts";

export const localeFromPath = (pathname: string): Locale => {
	const [firstSegment = ""] = pathname.split("/").filter(Boolean);
	return isLocale(firstSegment) ? firstSegment : defaultSiteLocale;
};
