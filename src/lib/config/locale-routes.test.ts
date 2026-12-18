import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { localeRoutes, otherLocale } from "./locale-routes";

describe("locale routes", () => {
	it("points every localized page at an existing route", () => {
		for (const routes of Object.values(localeRoutes)) {
			for (const path of Object.values(routes)) {
				if (path === routes.home) {
					continue;
				}

				expect(existsSync(resolve("src/routes", `.${path}`, "+page.svelte")), path).toBe(true);
			}
		}
	});

	it("defines the same pages for every locale", () => {
		expect(Object.keys(localeRoutes.en)).toEqual(Object.keys(localeRoutes.de));
	});

	it("switches between the two locales", () => {
		expect(otherLocale("de")).toBe("en");
		expect(otherLocale("en")).toBe("de");
	});
});
