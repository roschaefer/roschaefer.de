import type { Locale } from "#lib/i18n.ts";
import type { Resume, ResumeFeatured, ResumeProject } from "#lib/types/resume.ts";
import de from "../../../.generated/resume.de.json";
import en from "../../../.generated/resume.en.json";
import source from "../../../.generated/resume-source.json";

const resumes: Record<Locale, Resume> = {
	de: de as Resume,
	en: en as Resume,
};

const featured = (source as { featured?: ResumeFeatured }).featured;

export const getResume = (locale: Locale): Resume => resumes[locale];
export const getResumeFeatured = (): ResumeFeatured | undefined => featured;

export const pressEntryId = (project: ResumeProject): string => `press-${project.id}`;

export const skillEntryId = (skillName: string): string =>
	`skill-${skillName
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")}`;
