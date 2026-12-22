import { expect, test } from "@playwright/test";

const expectedCountries = {
	"/de/impressum/": "Deutschland",
	"/en/imprint/": "Germany",
	"/de/datenschutz/": "Deutschland",
	"/en/privacy/": "Germany",
};

for (const [route, country] of Object.entries(expectedCountries)) {
	test(`${route} names the country in the address as ${country}`, async ({ page }) => {
		await page.goto(route);
		await expect(page.locator("address")).toContainText(country);
	});
}
