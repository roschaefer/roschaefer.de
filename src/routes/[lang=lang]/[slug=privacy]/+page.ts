import { error } from "@sveltejs/kit";
import { privacy } from "./slugs.ts";

export const entries = privacy.entries;

export const load = ({ params }) => {
	if (params.slug !== privacy.slugs[params.lang]) {
		error(404);
	}

	return { locale: params.lang };
};
