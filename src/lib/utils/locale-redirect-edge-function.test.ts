import { describe, expect, it } from "vitest";

import localeRedirect from "../../../netlify/edge-functions/locale-redirect.ts";

const next = async () => new Response("static page");

const visit = (path: string, acceptLanguage?: string) =>
	localeRedirect(
		new Request(`https://roschaefer.de${path}`, {
			headers: acceptLanguage ? { "accept-language": acceptLanguage } : {},
		}),
		{ next },
	);

describe("locale-redirect edge function", () => {
	it("redirects the root to the visitor's preferred locale", async () => {
		const response = await visit("/", "en-US,en;q=0.9,de;q=0.8");
		expect(response.status).toBe(307);
		expect(response.headers.get("location")).toBe("https://roschaefer.de/en/");
	});

	it("redirects to German when no supported locale is requested", async () => {
		const response = await visit("/", "fr-FR");
		expect(response.headers.get("location")).toBe("https://roschaefer.de/de/");
	});

	it("redirects /resume.json to the localized resume and keeps the query", async () => {
		const response = await visit("/resume.json?download=1", "en");
		expect(response.headers.get("location")).toBe(
			"https://roschaefer.de/en/resume.json?download=1",
		);
	});

	it("serves other paths unchanged", async () => {
		const response = await visit("/en/privacy/", "de");
		expect(await response.text()).toBe("static page");
	});
});
