import { describe, expect, it } from "vitest";

import { printLinkLabel, shortLinkRedirects, shortLinks } from "#lib/data/short-links.ts";

describe("short links", () => {
	it("prints a short link instead of the long target url", () => {
		expect(printLinkLabel("https://github.com/roschaefer")).toBe("roschaefer.de/github");
		expect(printLinkLabel("https://example.org/talk")).toBe("https://example.org/talk");
	});

	it("generates one forced temporary redirect per short link", () => {
		const rules = shortLinkRedirects().trimEnd().split("\n");

		expect(rules).toHaveLength(Object.keys(shortLinks).length);
		expect(rules).toContain(
			"/oss-contributors-35c3 https://media.ccc.de/v/35c3-9568-lightning_talks_day_4#t=1147 302!",
		);
	});
});
