import type { Resume } from "../types/resume";

type ResumeEntryIdentity = {
	id?: string;
	name?: string;
	title?: string;
};

type ResumeRangeDatedEntry = ResumeEntryIdentity & {
	startDate?: string;
	endDate?: string;
	date?: never;
};

type ResumePointDatedEntry = ResumeEntryIdentity & {
	date?: string;
	startDate?: never;
	endDate?: never;
};

export type ResumeDatedEntry = ResumeRangeDatedEntry | ResumePointDatedEntry;

const isRangeDatedEntry = (entry: ResumeDatedEntry): entry is ResumeRangeDatedEntry =>
	"startDate" in entry || "endDate" in entry;

const isPointDatedEntry = (entry: ResumeDatedEntry): entry is ResumePointDatedEntry =>
	"date" in entry;

export const isDatedEntry = (value: unknown): value is ResumeDatedEntry =>
	value !== null &&
	typeof value === "object" &&
	("startDate" in value || "endDate" in value) !== "date" in value;

export const isDatedEntryArray = (value: unknown[]): value is ResumeDatedEntry[] =>
	value.every(isDatedEntry);

const entryLabel = (entry: ResumeDatedEntry): string =>
	entry.id ?? entry.title ?? entry.name ?? "without id";

export const datedEntrySortValue = (entry: ResumeDatedEntry, section: string): string => {
	if (isRangeDatedEntry(entry)) {
		if (!entry.startDate) {
			throw new Error(`${section} entry ${entryLabel(entry)} is missing startDate.`);
		}

		return entry.endDate ?? entry.startDate;
	}

	if (isPointDatedEntry(entry)) {
		if (!entry.date) {
			throw new Error(`${section} entry ${entryLabel(entry)} is missing date.`);
		}

		return entry.date;
	}

	throw new Error(`${section} entry ${entryLabel(entry)} is not date-sortable.`);
};

export const sortResumeSection = (
	section: string,
	entries: ResumeDatedEntry[],
): ResumeDatedEntry[] =>
	[...entries].sort((left, right) =>
		datedEntrySortValue(right, section).localeCompare(datedEntrySortValue(left, section)),
	);

export const sortResumeDatedSections = (resume: Resume): Resume => {
	const nextResume = structuredClone(resume);
	const mutableResume = nextResume as Record<string, unknown>;

	for (const [section, value] of Object.entries(nextResume)) {
		if (!Array.isArray(value) || value.length === 0 || !isDatedEntryArray(value)) {
			continue;
		}

		mutableResume[section] = sortResumeSection(section, value);
	}

	return nextResume;
};
