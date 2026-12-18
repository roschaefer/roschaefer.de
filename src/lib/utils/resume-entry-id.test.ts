import { describe, expect, it } from "vitest";

import { resumeEntryId } from "./resume-entry-id";

describe("resumeEntryId", () => {
	it("prefers the stable id", () => {
		expect(resumeEntryId({ id: "hpi-msc", name: "Master", url: "https://hpi.de" })).toBe("hpi-msc");
	});

	it("derives an id from the url when there is no id", () => {
		expect(resumeEntryId({ name: "Talk", url: "https://www.youtube.com/watch?v=abc_D" })).toBe(
			"www-youtube-com-watch-v-abc-d",
		);
	});

	it("falls back to the name for missing or invalid urls", () => {
		expect(resumeEntryId({ name: "Ruby on Rails", url: "not a url" })).toBe("ruby-on-rails");
		expect(resumeEntryId({ name: "C++ / Qt" })).toBe("c-qt");
		expect(resumeEntryId({})).toBe("entry");
	});
});
