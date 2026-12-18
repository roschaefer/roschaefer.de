const slugify = (value: string): string =>
	value
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");

export const resumeEntryId = (entry: { id?: string; name?: string; url?: string }): string => {
	if (entry.id) {
		return entry.id;
	}

	if (entry.url) {
		try {
			const url = new URL(entry.url);
			return slugify(`${url.hostname}${url.pathname}${url.search}`);
		} catch {
			// Fall back to the title-based key below.
		}
	}

	return slugify(entry.name ?? "entry");
};
