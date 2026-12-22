import { describe, expect, it } from "vitest";

import { otherLocale } from "./locales";

describe("locales", () => {
	it("switches between the two locales", () => {
		expect(otherLocale("de")).toBe("en");
		expect(otherLocale("en")).toBe("de");
	});
});
