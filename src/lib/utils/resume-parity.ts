import type { ResumeFeatured } from "#lib/types/resume.ts";
import source from "../../../resume.i18n.json";

const locales = ["de", "en"] as const;

type Locale = (typeof locales)[number];
type LocalizedValue = Partial<Record<Locale, unknown>>;

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
	value !== null && typeof value === "object" && !Array.isArray(value);

const isLocalizedValue = (value: unknown): value is LocalizedValue => {
	if (!isPlainObject(value)) {
		return false;
	}

	const keys = Object.keys(value);
	return keys.length > 0 && keys.every((key) => locales.includes(key as Locale));
};

const assertValidLocalizedNodes = (value: unknown, path: string[] = []) => {
	if (Array.isArray(value)) {
		for (const [index, entry] of value.entries()) {
			assertValidLocalizedNodes(entry, [...path, String(index)]);
		}

		return;
	}

	if (!isPlainObject(value)) {
		return;
	}

	if (isLocalizedValue(value)) {
		for (const locale of locales) {
			if (!(locale in value)) {
				throw new Error(`Missing ${locale} translation at ${path.join(".") || "<root>"}.`);
			}
		}

		return;
	}

	for (const [key, entry] of Object.entries(value)) {
		assertValidLocalizedNodes(entry, [...path, key]);
	}
};

const assertNoGeneratedFieldsInSource = (value: Record<string, unknown>) => {
	if ("$schema" in value) {
		throw new Error('resume.i18n.json must not define "$schema".');
	}

	if ("skills" in value) {
		throw new Error('resume.i18n.json must not define "skills".');
	}
};

const assertDatedEntriesHaveRequiredDates = (value: unknown, path: string[] = []) => {
	if (Array.isArray(value)) {
		for (const [index, entry] of value.entries()) {
			assertDatedEntriesHaveRequiredDates(entry, [...path, String(index)]);
		}

		return;
	}

	if (!isPlainObject(value) || isLocalizedValue(value)) {
		return;
	}

	if ("startDate" in value || "endDate" in value) {
		if (typeof value.startDate !== "string" || value.startDate.length === 0) {
			throw new Error(`Missing startDate at ${path.join(".") || "<root>"}.`);
		}
	}

	if ("date" in value) {
		if (typeof value.date !== "string" || value.date.length === 0) {
			throw new Error(`Missing date at ${path.join(".") || "<root>"}.`);
		}
	}

	for (const [key, entry] of Object.entries(value)) {
		assertDatedEntriesHaveRequiredDates(entry, [...path, key]);
	}
};

const entriesWithId = (entries: unknown, section: string) => {
	const withId = (Array.isArray(entries) ? entries : [])
		.filter(isPlainObject)
		.filter((entry) => typeof entry.id === "string");

	if (withId.length !== new Set(withId.map((entry) => entry.id)).size) {
		throw new Error(`${section} ids in resume.i18n.json must be unique.`);
	}

	return withId;
};

const featuredEntryTypes = {
	projectIds: "experience",
	talkIds: "presentation",
	mentoringIds: "mentoring",
	volunteeringIds: "volunteering",
	educationIds: "education",
} as const satisfies Record<keyof ResumeFeatured, string>;

const assertFeaturedReferencesAreValid = (value: Record<string, unknown>) => {
	const projects = entriesWithId(value.projects, "Project");
	const education = entriesWithId(value.education, "Education");

	const featured = isPlainObject(value.featured) ? value.featured : {};
	for (const key of Object.keys(featured)) {
		if (!(key in featuredEntryTypes)) {
			throw new Error(
				`featured.${key} is unknown, expected one of ${Object.keys(featuredEntryTypes).join(", ")}.`,
			);
		}
	}

	for (const [key, type] of Object.entries(featuredEntryTypes)) {
		if (!(key in featured)) {
			continue;
		}

		const ids = featured[key];
		if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string")) {
			throw new Error(`featured.${key} must be an array of strings.`);
		}

		if (ids.length !== new Set(ids).size) {
			throw new Error(`featured.${key} must not contain duplicates.`);
		}

		const candidates =
			type === "education" ? education : projects.filter((project) => project.type === type);
		for (const id of ids) {
			if (!candidates.some((entry) => entry.id === id)) {
				throw new Error(`featured.${key}: "${id}" is not the id of any ${type} entry.`);
			}
		}
	}
};

const knownProjectTypes = ["experience", "mentoring", "volunteering", "presentation"];

const assertProjectTypesAreValid = (value: Record<string, unknown>) => {
	const projects = Array.isArray(value.projects) ? value.projects : [];

	for (const [index, entry] of projects.entries()) {
		if (!isPlainObject(entry)) {
			continue;
		}

		if (!("type" in entry) || !knownProjectTypes.includes(entry.type as string)) {
			throw new Error(
				`projects.${index}.type must be one of ${knownProjectTypes.join(", ")}, got ${JSON.stringify(entry.type)}.`,
			);
		}
	}
};

const assertStructuredLinks = (value: unknown, path: string[] = []) => {
	if (Array.isArray(value)) {
		for (const [index, entry] of value.entries()) {
			assertStructuredLinks(entry, [...path, String(index)]);
		}

		return;
	}

	if (!isPlainObject(value) || isLocalizedValue(value)) {
		return;
	}

	if ("links" in value) {
		if (!Array.isArray(value.links)) {
			throw new Error(`Expected links array at ${path.join(".") || "<root>"}.`);
		}

		for (const [index, link] of value.links.entries()) {
			if (!isPlainObject(link)) {
				throw new Error(`Expected link object at ${[...path, "links", String(index)].join(".")}.`);
			}

			if (!("label" in link)) {
				throw new Error(`Missing link label at ${[...path, "links", String(index)].join(".")}.`);
			}

			if (!("url" in link) || typeof link.url !== "string" || link.url.length === 0) {
				throw new Error(`Missing link url at ${[...path, "links", String(index)].join(".")}.`);
			}
		}
	}

	for (const [key, entry] of Object.entries(value)) {
		assertStructuredLinks(entry, [...path, key]);
	}
};

export const validateResumeParity = (resume: Record<string, unknown> = source) => {
	assertNoGeneratedFieldsInSource(resume);
	assertValidLocalizedNodes(resume);
	assertDatedEntriesHaveRequiredDates(resume);
	assertProjectTypesAreValid(resume);
	assertFeaturedReferencesAreValid(resume);
	assertStructuredLinks(resume);
};
