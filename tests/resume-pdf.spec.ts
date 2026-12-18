import { expect, test } from "@playwright/test";
import { type ResumePdfVariant, resumePdfPath } from "../src/lib/data/resume-pdf";

const locales = ["de", "en"] as const;
const variants: ResumePdfVariant[] = ["default", "ats"];

for (const locale of locales) {
	for (const variant of variants) {
		const route = resumePdfPath(locale, variant);

		test(`${route} is a ${locale} PDF`, async ({ request }) => {
			const response = await request.get(route);
			expect(response.ok()).toBe(true);
			expect(response.headers()["content-type"]).toContain("application/pdf");

			const pdf = (await response.body()).toString("latin1");
			expect(pdf.startsWith("%PDF-")).toBe(true);
			expect(pdf).toContain(`/Lang (${locale})`);
		});
	}
}

for (const locale of locales) {
	test(`/${locale}/ offers both PDF variants for download`, async ({ page }) => {
		await page.goto(`/${locale}/`);

		for (const variant of variants) {
			await expect(
				page.locator(`a[href="${resumePdfPath(locale, variant)}"][download]`),
			).toHaveCount(1);
		}
	});
}
