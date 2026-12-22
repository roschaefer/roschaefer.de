import { describe, expect, it } from "vitest";
import { localizedPage } from "./localized-page";

const page = localizedPage({ de: "impressum", en: "imprint" });

describe("localizedPage", () => {
	it("builds the path from the locale and its slug", () => {
		expect(page.path("de")).toBe("/de/impressum/");
		expect(page.path("en")).toBe("/en/imprint/");
	});

	it("prerenders each slug only under its own locale", () => {
		expect(page.entries()).toEqual([
			{ lang: "de", slug: "impressum" },
			{ lang: "en", slug: "imprint" },
		]);
	});

	it("matches its own slugs and no others", () => {
		expect(page.matchSlug("impressum")).toBe("impressum");
		expect(page.matchSlug("imprint")).toBe("imprint");
		expect(page.matchSlug("privacy")).toBeUndefined();
	});
});
