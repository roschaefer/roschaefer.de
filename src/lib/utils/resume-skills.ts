import type { Locale } from "#lib/i18n.ts";
import type { ResumeProject, ResumeSkill } from "#lib/types/resume.ts";
import { formatMonthDuration } from "./duration.ts";
import {
	createTechExperience,
	formatProjectCount,
	type TechExperience,
} from "./tech-experience.ts";

export const formatSkillDuration = (months: number, locale: Locale): string =>
	formatMonthDuration(months, locale);

const formatLastUsedKeyword = (
	{ monthsSinceLastUsed, lastUsedLabel }: TechExperience,
	locale: Locale,
): string => {
	if (monthsSinceLastUsed === 0) {
		return locale === "de" ? "aktuell im Einsatz" : "active now";
	}

	return locale === "de" ? `zuletzt ${lastUsedLabel}` : `last used ${lastUsedLabel}`;
};

const createSkillLevel = (
	totalMonths: number,
	projectCount: number,
	monthsSinceLastUsed: number,
	locale: Locale,
): string => {
	let tier = 0;

	if (totalMonths >= 60 && projectCount >= 4 && monthsSinceLastUsed <= 24) {
		tier = 3;
	} else if (totalMonths >= 24 && projectCount >= 2 && monthsSinceLastUsed <= 48) {
		tier = 2;
	} else if (totalMonths >= 6 || projectCount >= 2 || monthsSinceLastUsed <= 12) {
		tier = 1;
	}

	if (monthsSinceLastUsed > 60 && tier > 0) {
		tier -= 1;
	}

	const labels =
		locale === "de"
			? ["Grundkenntnisse", "Praxiserfahrung", "Souveräne Nutzung", "Langjährige Erfahrung"]
			: ["Basic exposure", "Practical experience", "Proficient use", "Long-term experience"];

	return labels[tier];
};

export const createResumeSkills = (
	projects: ResumeProject[] = [],
	locale: Locale,
	now = new Date(),
): ResumeSkill[] =>
	createTechExperience(projects, locale, now)
		.sort(
			(left, right) =>
				right.score - left.score ||
				right.totalMonths - left.totalMonths ||
				right.projectCount - left.projectCount ||
				left.name.localeCompare(right.name),
		)
		.map((entry) => ({
			name: entry.name,
			level: createSkillLevel(
				entry.totalMonths,
				entry.projectCount,
				entry.monthsSinceLastUsed,
				locale,
			),
			keywords: [
				entry.label,
				formatProjectCount(entry.projectCount, locale),
				formatLastUsedKeyword(entry, locale),
			],
		}));

export const resumeSkillsAreInSync = (
	projects: ResumeProject[] = [],
	skills: ResumeSkill[] = [],
	locale: Locale,
	now = new Date(),
): boolean => JSON.stringify(skills) === JSON.stringify(createResumeSkills(projects, locale, now));
