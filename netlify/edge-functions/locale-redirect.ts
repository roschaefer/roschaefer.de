import { pickPreferredLocale } from "../../src/lib/utils/locale-preference.ts";

type Locale = ReturnType<typeof pickPreferredLocale>;

const localizedTarget = (pathname: string, locale: Locale): string => {
	if (pathname === "/resume.json") {
		return `/${locale}/resume.json`;
	}

	return `/${locale}/`;
};

export default async (request: Request, context: { next: () => Promise<Response> }) => {
	const url = new URL(request.url);

	if (url.pathname !== "/" && url.pathname !== "/resume.json") {
		return context.next();
	}

	const locale = pickPreferredLocale(request.headers.get("accept-language"));
	const target = localizedTarget(url.pathname, locale);

	if (url.pathname === target) {
		return context.next();
	}

	return Response.redirect(new URL(`${target}${url.search}`, url), 307);
};
