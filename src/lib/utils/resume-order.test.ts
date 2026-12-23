import { describe, expect, it } from "vitest";
import { sortResumeSection } from "./resume-order";

describe("sortResumeSection", () => {
	it("names the id of an entry that cannot be sorted", () => {
		const entries = [
			{ id: "platform", name: "Platform", startDate: "2020-01" },
			{ id: "website", name: "Website", endDate: "2021-01", startDate: "" },
		];
		expect(() => sortResumeSection("projects", entries)).toThrow(
			"projects entry website is missing startDate.",
		);
	});

	it("names the title of an award, which has no id", () => {
		const entries = [
			{ title: "Grimme Online Award", date: "2020-01" },
			{ title: "Reporterpreis", date: "" },
		];
		expect(() => sortResumeSection("awards", entries)).toThrow(
			"awards entry Reporterpreis is missing date.",
		);
	});
});
