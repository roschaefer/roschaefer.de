import { describe, expect, it } from "vitest";
import { validateResumeParity } from "#lib/utils/resume-parity.ts";

const project = (id: string) => ({ id, type: "experience", name: id, startDate: "2020-01" });
const education = (id: string) => ({ id, institution: id, startDate: "2010-01" });

const resumeWith = (featured: Record<string, unknown>) => ({
	projects: [project("platform"), project("talk")],
	education: [education("msc")],
	featured,
});

describe("resume source", () => {
	it("keeps resume.i18n.json valid for generation", () => {
		expect(() => validateResumeParity()).not.toThrow();
	});

	it("accepts featured ids that reference existing entries", () => {
		expect(() =>
			validateResumeParity(resumeWith({ projectIds: ["platform"], educationIds: ["msc"] })),
		).not.toThrow();
	});

	it("rejects a featured education id that matches no education entry", () => {
		expect(() => validateResumeParity(resumeWith({ educationIds: ["mcs"] }))).toThrow(
			'featured.educationIds references unknown education id "mcs".',
		);
	});

	it("rejects featured project ids that point at education entries", () => {
		expect(() => validateResumeParity(resumeWith({ talkIds: ["msc"] }))).toThrow(
			'featured.talkIds references unknown project id "msc".',
		);
	});

	it("rejects duplicate featured ids", () => {
		expect(() =>
			validateResumeParity(resumeWith({ mentoringIds: ["platform", "platform"] })),
		).toThrow("featured.mentoringIds must not contain duplicates.");
	});

	it("rejects duplicate education ids", () => {
		expect(() =>
			validateResumeParity({ ...resumeWith({}), education: [education("msc"), education("msc")] }),
		).toThrow("Education ids in resume.i18n.json must be unique.");
	});
});
