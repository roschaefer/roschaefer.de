import { describe, expect, it } from "vitest";
import type { Resume, ResumeProject } from "../src/lib/types/resume.ts";
import { getFeaturedConfig } from "../src/lib/utils/resume-featured.ts";
import { createTypstPayload } from "./typst-payload.ts";

const now = new Date("2025-06-15");

const project = (
	overrides: Partial<ResumeProject> & Pick<ResumeProject, "id" | "name">,
): ResumeProject => ({
	type: "experience",
	startDate: "2024-01-01",
	...overrides,
});

const resume = (projects: ResumeProject[]): Resume => ({
	basics: {
		name: "Robert Schäfer",
		label: "Software Engineer",
		email: "mail@example.org",
		url: "https://roschaefer.de",
		summary: "Builds things.",
		profiles: [
			{ network: "Github", url: "https://github.com/roschaefer" },
			{ network: "Codementor", url: "https://www.codementor.io/@roschaefer" },
		],
	},
	projects,
});

const payload = (projects: ResumeProject[], locale: "de" | "en" = "en") =>
	createTypstPayload(resume(projects), locale, getFeaturedConfig(), now);

describe("createTypstPayload", () => {
	it("links redacted clients to the on-request page instead of any project url", () => {
		const result = payload([
			project({
				id: "newsroom-dialog",
				name: "Newsroom dialog",
				entity: "ta***bH",
				redacted: true,
				url: "https://github.com/roschaefer",
				keywords: ["Svelte"],
			}),
		]);

		expect(result.experience[0]).toMatchObject({
			entity: "ta***bH",
			url: "https://roschaefer.de/en/on-request/",
			printLabel: null,
		});
		expect(result.technologies[0].projects[0]).toMatchObject({
			url: "https://roschaefer.de/en/on-request/",
			printLabel: null,
		});
	});

	it("labels a redacted client without a redacted name as on request", () => {
		const [entry] = payload(
			[project({ id: "platform", name: "Platform", redacted: true })],
			"de",
		).experience;

		expect(entry.entity).toBe("Name auf Anfrage");
		expect(entry.url).toBe("https://roschaefer.de/de/auf-anfrage/");
	});

	it("formats periods per locale and marks ongoing work as present", () => {
		const projects = [project({ id: "ongoing", name: "Ongoing", startDate: "2024-01-01" })];

		expect(payload(projects, "en").experience[0].period).toBe("Jan 2024 - Present");
		expect(payload(projects, "de").experience[0].period).toBe("Jan. 2024 - Heute");
	});

	it("says as of which month the durations are counted", () => {
		expect(payload([], "en").asOf).toBe("As of June 2025");
		expect(payload([], "de").asOf).toBe("Stand: Juni 2025");
	});

	it("strips markdown links from descriptions", () => {
		const [entry] = payload([
			project({
				id: "site",
				name: "Site",
				description: "Built with [SvelteKit](https://svelte.dev)\n today.",
			}),
		]).experience;

		expect(entry.description).toBe("Built with SvelteKit today.");
	});

	it("prints short links for profiles and keeps only the primary networks", () => {
		expect(payload([]).profiles).toEqual([
			{
				network: "Github",
				url: "https://github.com/roschaefer",
				printLabel: "roschaefer.de/github",
			},
		]);
	});

	it("keeps three talks and at most six keywords per project", () => {
		const talks = ["2019", "2018", "2017", "2016"].map((year) =>
			project({
				id: `talk-${year}`,
				name: `Talk ${year}`,
				type: "presentation",
				startDate: `${year}-05-01`,
			}),
		);
		const keywords = ["A", "B", "C", "D", "E", "F", "G"];
		const result = payload([...talks, project({ id: "job", name: "Job", keywords })]);

		expect(result.talks.map((talk) => talk.name)).toEqual(["Talk 2019", "Talk 2018", "Talk 2017"]);
		expect(result.experience[0].keywords).toEqual(keywords.slice(0, 6));
	});

	it("curates the 15 most recent technologies and keeps all for the ATS variant", () => {
		const projects = Array.from({ length: 20 }, (_, index) =>
			project({
				id: `job-${index}`,
				name: `Job ${index}`,
				startDate: `${2000 + index}-01-01`,
				endDate: `${2000 + index}-12-01`,
				keywords: [`Tech ${index}`],
			}),
		);
		const result = payload(projects);

		expect(result.technologies).toHaveLength(15);
		expect(result.technologies[0].name).toBe("Tech 19");
		expect(result.skills).toEqual(result.technologies.map((entry) => entry.name));
		expect(result.technologiesFull).toHaveLength(20);
	});
});
