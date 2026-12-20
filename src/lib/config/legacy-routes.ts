import { localeRoutes } from "./locale-routes.ts";

/** Unlocalized URLs from before the /de and /en split, and the page each one moved to. */
export const legacyRoutes = {
	"/impressum": localeRoutes.de.imprint,
	"/datenschutz": localeRoutes.de.privacy,
	"/auf-anfrage": localeRoutes.de.redactedClient,
} as const;

/** Netlify `_redirects` rules for every legacy URL: permanent, and forced over its meta-refresh page. */
export const legacyRouteRedirects = (): string =>
	Object.entries(legacyRoutes)
		.map(([from, to]) => `${from} ${to} 301!\n`)
		.join("");
