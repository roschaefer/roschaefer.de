import { describe, expect, it } from "vitest";
import { deriveResume } from "./derive-resume.ts";

describe("deriveResume", () => {
	it("dates the resume with the moment its skill durations were counted", () => {
		const source = {
			projects: [{ id: "ongoing", name: "Ongoing", startDate: "2024-07-01", keywords: ["Svelte"] }],
		};

		const resume = deriveResume(source, "en", new Date("2025-06-15T12:00:00Z"));

		expect(resume.meta?.lastModified).toBe("2025-06-15T12:00:00.000Z");
		expect(resume.skills?.[0].keywords).toContain("1 year");
	});
});
