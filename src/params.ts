import { defineParams } from "@sveltejs/kit/params";
import { isLocale } from "#lib/i18n.ts";
import { imprint } from "#routes/[lang=lang]/[slug=imprint]/slugs.ts";
import { privacy } from "#routes/[lang=lang]/[slug=privacy]/slugs.ts";
import { redactedClient } from "#routes/[lang=lang]/[slug=redactedClient]/slugs.ts";

export const params = defineParams({
	lang: (param) => (isLocale(param) ? param : undefined),
	imprint: imprint.matchSlug,
	privacy: privacy.matchSlug,
	redactedClient: redactedClient.matchSlug,
});
