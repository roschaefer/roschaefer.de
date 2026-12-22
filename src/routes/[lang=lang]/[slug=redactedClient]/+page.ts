import { error } from "@sveltejs/kit";
import { redactedClient } from "./slugs.ts";

export const entries = redactedClient.entries;

export const load = ({ params }) => {
	if (params.slug !== redactedClient.slugs[params.lang]) {
		error(404);
	}

	return { locale: params.lang };
};
