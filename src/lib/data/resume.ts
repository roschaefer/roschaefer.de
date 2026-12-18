import type { Locale } from "#lib/i18n.ts";
import type { Resume, ResumeFeatured, ResumeProject } from "#lib/types/resume.ts";
import { resumeEntryId } from "#lib/utils/resume-entry-id.ts";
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

export const projectEntryId = (project: ResumeProject): string => resumeEntryId(project);

export const pressEntryId = (project: ResumeProject): string => `press-${projectEntryId(project)}`;

export const skillEntryId = (skillName: string): string =>
	`skill-${resumeEntryId({ name: skillName })}`;
