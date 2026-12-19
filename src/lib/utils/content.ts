import { getResume, getResumeFeatured } from "#lib/data/resume.ts";
import type { Locale } from "#lib/i18n.ts";
import { getFeaturedConfig } from "#lib/utils/resume-featured.ts";
import { selectResumeSections } from "#lib/utils/resume-sections.ts";
import { createTechExperience } from "#lib/utils/tech-experience.ts";

export const createSiteContent = (locale: Locale) => {
	const resume = getResume(locale);
	const featured = getFeaturedConfig(getResumeFeatured());
	const projects = resume.projects ?? [];
	const sections = selectResumeSections(projects, resume.education ?? [], featured);
	const techExperience = createTechExperience(projects, locale);
	// TechExperienceList defaults to sorting by recency (see its sortKey
	// initial state), not the score order createTechExperience returns - the
	// partition here has to match that exact ordering (including tie-breaks),
	// or a skill that's score-ranked into the "featured" set can still land
	// outside the table's actual default-visible rows, breaking anchor links
	// that expect PortfolioPage's remainingSkillIds to agree with what's shown.
	const techExperienceByRecency = [...techExperience].sort(
		(left, right) =>
			right.lastUsedMonth - left.lastUsedMonth ||
			right.score - left.score ||
			left.name.localeCompare(right.name),
	);
	const visibleTechExperienceCount = 10;
	const resolvedTechExperience = techExperienceByRecency.slice(0, visibleTechExperienceCount);
	const remainingTechExperience = techExperienceByRecency.slice(visibleTechExperienceCount);
	const profiles = resume.basics.profiles ?? [];
	const press = sections.sortedProjects
		.map((project) => ({
			project,
			links: (project.links ?? []).filter((link) => link.kind === "press"),
		}))
		.filter((entry) => entry.links.length > 0);

	return {
		basics: resume.basics,
		projects: sections.sortedProjects,
		featuredProjects: sections.featuredExperience,
		remainingProjects: sections.remainingExperience,
		mentoringProjects: sections.featuredMentoring,
		remainingMentoringProjects: sections.remainingMentoring,
		volunteeringProjects: sections.featuredVolunteering,
		remainingVolunteeringProjects: sections.remainingVolunteering,
		talks: sections.talks,
		techExperience: resolvedTechExperience,
		remainingTechExperience,
		profiles,
		awards: resume.awards ?? [],
		press,
		languages: resume.languages ?? [],
		education: sections.featuredEducation,
	};
};

export type SiteContent = ReturnType<typeof createSiteContent>;
