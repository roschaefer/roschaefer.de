import { expect, type Page, test } from "@playwright/test";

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

const localizedPages = [
	{ de: "/de/", en: "/en/" },
	{ de: "/de/impressum/", en: "/en/imprint/" },
	{ de: "/de/datenschutz/", en: "/en/privacy/" },
	{ de: "/de/auf-anfrage/", en: "/en/on-request/" },
];

const legalNavigation = { de: "Rechtliche Navigation", en: "Legal navigation" };

const expectPageIn = async (page: Page, language: "de" | "en", route: string) => {
	await expect(page).toHaveURL(route);
	await expect(page.locator("html")).toHaveAttribute("lang", language);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		"href",
		`https://roschaefer.de${route}`,
	);
	await expect(page.getByRole("navigation", { name: legalNavigation[language] })).toBeVisible();
};

for (const { de, en } of localizedPages) {
	test(`switching the language updates ${de} to ${en} and back without a reload`, async ({
		page,
	}) => {
		await page.goto(de);
		await page.evaluate(() => {
			document.documentElement.dataset.sameDocument = "true";
		});
		await expectPageIn(page, "de", de);

		await page.getByRole("link", { name: "EN", exact: true }).click();
		await expectPageIn(page, "en", en);

		await page.getByRole("link", { name: "DE", exact: true }).click();
		await expectPageIn(page, "de", de);

		await expect(page.locator("html")).toHaveAttribute("data-same-document", "true");
	});
}
