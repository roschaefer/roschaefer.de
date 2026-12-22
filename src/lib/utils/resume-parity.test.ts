import { describe, expect, it } from "vitest";
import { validateResumeParity } from "#lib/utils/resume-parity.ts";

const project = (id: string, type = "experience") => ({
	id,
	type,
	name: id,
	startDate: "2020-01",
});
const education = (id: string) => ({ id, institution: id, startDate: "2010-01" });

const resumeWith = (featured: Record<string, unknown>) => ({
	projects: [
		project("platform"),
		project("talk", "presentation"),
		project("course", "mentoring"),
		project("website", "volunteering"),
	],
	education: [education("msc")],
	featured,
});

describe("resume source", () => {
	it("keeps resume.i18n.json valid for generation", () => {
		expect(() => validateResumeParity()).not.toThrow();
	});

	it("accepts featured ids that reference existing entries", () => {
		expect(() =>
			validateResumeParity(
				resumeWith({
					projectIds: ["platform"],
					talkIds: ["talk"],
					mentoringIds: ["course"],
					volunteeringIds: ["website"],
					educationIds: ["msc"],
				}),
			),
		).not.toThrow();
	});

	it("rejects a featured education id that matches no education entry", () => {
		expect(() => validateResumeParity(resumeWith({ educationIds: ["mcs"] }))).toThrow(
			'featured.educationIds: "mcs" is not the id of any education entry.',
		);
	});

	it.each([
		{ key: "projectIds", id: "talk", type: "experience" },
		{ key: "talkIds", id: "platform", type: "presentation" },
		{ key: "mentoringIds", id: "website", type: "mentoring" },
		{ key: "volunteeringIds", id: "course", type: "volunteering" },
		{ key: "educationIds", id: "platform", type: "education" },
	])(
		"rejects an id in featured.$key that belongs to another type of entry",
		({ key, id, type }) => {
			expect(() => validateResumeParity(resumeWith({ [key]: [id] }))).toThrow(
				`featured.${key}: "${id}" is not the id of any ${type} entry.`,
			);
		},
	);

	it("rejects a misspelled featured list, which would otherwise be ignored", () => {
		expect(() => validateResumeParity(resumeWith({ educationIDs: ["msc"] }))).toThrow(
			"featured.educationIDs is unknown",
		);
	});

	it("rejects duplicate featured ids", () => {
		expect(() => validateResumeParity(resumeWith({ mentoringIds: ["course", "course"] }))).toThrow(
			"featured.mentoringIds must not contain duplicates.",
		);
	});

	it("rejects duplicate education ids", () => {
		expect(() =>
			validateResumeParity({ ...resumeWith({}), education: [education("msc"), education("msc")] }),
		).toThrow("Education ids in resume.i18n.json must be unique.");
	});
});
