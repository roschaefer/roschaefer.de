import { expect, test } from "@playwright/test";

test("skill durations keep counting after the last deploy", async ({ browser, page }) => {
	const withoutJavaScript = await browser.newContext({ javaScriptEnabled: false });
	const deployedPage = await withoutJavaScript.newPage();
	await deployedPage.goto("/en/");
	const deployedRow = deployedPage.locator("tr[id^='skill-']").first();
	const skillId = await deployedRow.getAttribute("id");
	const deployedDuration = await deployedRow.locator("td").first().innerText();
	await withoutJavaScript.close();
	expect(deployedDuration).toMatch(/^\d+\D* years?$/);

	const twoYearsLater = new Date();
	twoYearsLater.setUTCFullYear(twoYearsLater.getUTCFullYear() + 2);
	await page.clock.setFixedTime(twoYearsLater);
	await page.goto("/en/");

	const years = Number.parseInt(deployedDuration, 10);
	await expect(page.locator(`#${skillId} td`).first()).toHaveText(new RegExp(`^${years + 2}\\D`));
});
