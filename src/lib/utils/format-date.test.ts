import { describe, expect, it } from "vitest";

import { formatMonthYear } from "./format-date";

describe("formatMonthYear", () => {
	it("formats resume dates as localized month and year", () => {
		expect(formatMonthYear("2024-03-01", "de")).toBe("März 2024");
		expect(formatMonthYear("2024-03-01", "en")).toBe("Mar 2024");
		expect(formatMonthYear("2019-12", "en")).toBe("Dec 2019");
	});

	it("does not shift dates into the previous month in time zones behind UTC", () => {
		expect(formatMonthYear("2024-01-01", "en")).toBe("Jan 2024");
	});

	it("leaves values it cannot parse unchanged", () => {
		expect(formatMonthYear("spring 2020", "en")).toBe("spring 2020");
	});

	it("leaves dates with an impossible month unchanged instead of throwing", () => {
		expect(formatMonthYear("2024-13-01", "en")).toBe("2024-13-01");
		expect(formatMonthYear("2024-00", "de")).toBe("2024-00");
	});

	it("does not invent a month for a year-only date", () => {
		expect(formatMonthYear("2019", "en")).toBe("2019");
		expect(formatMonthYear("2019", "de")).toBe("2019");
	});
});
