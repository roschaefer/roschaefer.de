import { error } from "@sveltejs/kit";
import { imprint } from "./slugs.ts";

export const entries = imprint.entries;

export const load = ({ params }) => {
	if (params.slug !== imprint.slugs[params.lang]) {
		error(404);
	}

	return { locale: params.lang };
};
