import type { Handle } from "@sveltejs/kit/hooks";
import { localeFromPath } from "#lib/utils/locale-from-path.ts";

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace("%lang%", localeFromPath(event.url.pathname)),
	});
