import { describe, expect, it } from "vitest";
import type { ResumeEducation, ResumeProject } from "#lib/types/resume.ts";
import { getFeaturedConfig } from "./resume-featured";
import { selectResumeSections } from "./resume-sections";

const project = (id: string, type: string, startDate: string): ResumeProject => ({
	id,
	name: id,
	type,
	startDate,
});

const education = (id: string): ResumeEducation => ({
	id,
	institution: id,
	area: "Computer Science",
	studyType: "Degree",
});

const ids = (entries: { id?: string }[]) => entries.map((entry) => entry.id);

const experience = Array.from({ length: 8 }, (_, index) =>
	project(`job-${index}`, "experience", `20${10 + index}-01`),
);

describe("selectResumeSections", () => {
	it("features the six most recent experience projects when none are configured", () => {
		const sections = selectResumeSections(experience, [], getFeaturedConfig());

		expect(ids(sections.featuredExperience)).toEqual([
			"job-7",
			"job-6",
			"job-5",
			"job-4",
			"job-3",
			"job-2",
		]);
		expect(ids(sections.remainingExperience)).toEqual(["job-1", "job-0"]);
	});

	it("features configured projects in configured order and keeps the rest by date", () => {
		const sections = selectResumeSections(
			experience,
			[],
			getFeaturedConfig({ projectIds: ["job-0", "job-5"] }),
		);

		expect(ids(sections.featuredExperience)).toEqual(["job-0", "job-5"]);
		expect(ids(sections.remainingExperience)).toEqual([
			"job-7",
			"job-6",
			"job-4",
			"job-3",
			"job-2",
			"job-1",
		]);
	});

	it("shows all mentoring and volunteering projects when none are featured", () => {
		const sections = selectResumeSections(
			[project("mentor", "mentoring", "2020-01"), project("civic", "volunteering", "2021-01")],
			[],
			getFeaturedConfig(),
		);

		expect(ids(sections.featuredMentoring)).toEqual(["mentor"]);
		expect(sections.remainingMentoring).toEqual([]);
		expect(ids(sections.featuredVolunteering)).toEqual(["civic"]);
	});

	it("limits talks to featured presentations, or all presentations without config", () => {
		const projects = [
			project("old-talk", "presentation", "2017-05"),
			project("new-talk", "presentation", "2019-05"),
			project("job", "experience", "2018-01"),
		];

		expect(ids(selectResumeSections(projects, [], getFeaturedConfig()).talks)).toEqual([
			"new-talk",
			"old-talk",
		]);
		expect(
			ids(
				selectResumeSections(projects, [], getFeaturedConfig({ talkIds: ["old-talk", "job"] }))
					.talks,
			),
		).toEqual(["old-talk"]);
	});

	it("falls back to all education entries when no featured ids match", () => {
		const entries = [education("msc"), education("school")];

		expect(
			ids(
				selectResumeSections([], entries, getFeaturedConfig({ educationIds: ["msc"] }))
					.featuredEducation,
			),
		).toEqual(["msc"]);
		expect(ids(selectResumeSections([], entries, getFeaturedConfig()).featuredEducation)).toEqual([
			"msc",
			"school",
		]);
	});
});
