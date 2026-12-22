import type { ResumeEducation, ResumeFeatured, ResumeProject } from "#lib/types/resume.ts";
import {
	createFeaturedEducation,
	createFeaturedProjects,
	createRemainingProjects,
	resolveFeaturedProjects,
} from "#lib/utils/resume-featured.ts";

const defaultFeaturedExperienceCount = 6;

/**
 * Decides which projects, talks and education entries the website and the
 * PDF show, and in which order. Both outputs share it so they never curate
 * the same resume differently.
 */
export const selectResumeSections = <T extends ResumeProject>(
	projects: T[],
	education: ResumeEducation[],
	featured: Required<ResumeFeatured>,
) => {
	const sortedProjects = [...projects].sort((left, right) =>
		right.startDate.localeCompare(left.startDate),
	);
	const ofType = (type: string) => sortedProjects.filter((project) => project.type === type);

	const experience = ofType("experience");
	const featuredExperience = resolveFeaturedProjects(
		experience,
		featured.projectIds,
		experience.slice(0, defaultFeaturedExperienceCount),
	);
	const mentoring = ofType("mentoring");
	const featuredMentoring = resolveFeaturedProjects(mentoring, featured.mentoringIds);
	const volunteering = ofType("volunteering");
	const featuredVolunteering = resolveFeaturedProjects(volunteering, featured.volunteeringIds);
	const featuredTalks = createFeaturedProjects(sortedProjects, featured.talkIds).filter(
		(project) => project.type === "presentation",
	);
	const featuredEducation = createFeaturedEducation(education, featured.educationIds);

	return {
		sortedProjects,
		experience,
		featuredExperience,
		remainingExperience: createRemainingProjects(experience, featuredExperience),
		mentoring,
		featuredMentoring,
		remainingMentoring: createRemainingProjects(mentoring, featuredMentoring),
		volunteering,
		featuredVolunteering,
		remainingVolunteering: createRemainingProjects(volunteering, featuredVolunteering),
		talks: featuredTalks.length > 0 ? featuredTalks : ofType("presentation"),
		featuredEducation: featuredEducation.length > 0 ? featuredEducation : education,
	};
};
