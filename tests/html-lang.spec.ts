import { expect, test } from "@playwright/test";

const expectedLanguages = {
	"/": "de",
	"/de/": "de",
	"/en/": "en",
	"/de/impressum/": "de",
	"/en/imprint/": "en",
	"/de/datenschutz/": "de",
	"/en/privacy/": "en",
	"/de/auf-anfrage/": "de",
	"/en/on-request/": "en",
};

for (const [route, language] of Object.entries(expectedLanguages)) {
	test(`${route} declares its page language as ${language}`, async ({ request }) => {
		const response = await request.get(route);
		expect(response.ok()).toBe(true);
		expect(await response.text()).toContain(`<html lang="${language}">`);
	});
}
