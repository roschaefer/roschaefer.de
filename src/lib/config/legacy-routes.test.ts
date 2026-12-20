import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { legacyRouteRedirects, legacyRoutes } from "./legacy-routes";

describe("legacy routes", () => {
	it("keeps a meta-refresh page for every legacy URL, as the fallback outside Netlify", () => {
		for (const from of Object.keys(legacyRoutes)) {
			expect(existsSync(resolve("src/routes", `.${from}`, "+page.svelte")), from).toBe(true);
		}
	});

	it("generates one forced permanent redirect per legacy URL", () => {
		const rules = legacyRouteRedirects().trimEnd().split("\n");

		expect(rules).toHaveLength(Object.keys(legacyRoutes).length);
		expect(rules).toContain("/impressum /de/impressum/ 301!");
	});
});
