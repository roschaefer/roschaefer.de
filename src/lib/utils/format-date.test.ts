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

	it("fails on values that are not JSON Resume dates", () => {
		expect(() => formatMonthYear("spring 2020", "en")).toThrow('"spring 2020"');
		expect(() => formatMonthYear("2024-3-1", "en")).toThrow('"2024-3-1"');
	});

	it("fails on dates with an impossible month", () => {
		expect(() => formatMonthYear("2024-13-01", "en")).toThrow('"2024-13-01"');
		expect(() => formatMonthYear("2024-00", "de")).toThrow('"2024-00"');
	});

	it("fails on impossible days instead of rolling over into the next month", () => {
		expect(() => formatMonthYear("2024-02-31", "en")).toThrow('"2024-02-31"');
		expect(() => formatMonthYear("2024-04-31", "en")).toThrow('"2024-04-31"');
		expect(() => formatMonthYear("2023-02-29", "en")).toThrow('"2023-02-29"');
	});

	it("accepts leap days", () => {
		expect(formatMonthYear("2024-02-29", "en")).toBe("Feb 2024");
	});

	it("does not invent a month for a year-only date", () => {
		expect(formatMonthYear("2019", "en")).toBe("2019");
		expect(formatMonthYear("2019", "de")).toBe("2019");
	});
});
