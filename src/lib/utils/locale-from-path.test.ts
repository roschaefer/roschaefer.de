import { describe, expect, it } from "vitest";

import { localeFromPath } from "./locale-from-path";

describe("localeFromPath", () => {
	it("takes the locale from the first path segment", () => {
		expect(localeFromPath("/en/")).toBe("en");
		expect(localeFromPath("/en/privacy/")).toBe("en");
		expect(localeFromPath("/de/impressum/")).toBe("de");
		expect(localeFromPath("/en/resume.json")).toBe("en");
	});

	it("falls back to German for paths without a locale segment", () => {
		expect(localeFromPath("/")).toBe("de");
		expect(localeFromPath("/impressum/")).toBe("de");
		expect(localeFromPath("/english/")).toBe("de");
	});
});
