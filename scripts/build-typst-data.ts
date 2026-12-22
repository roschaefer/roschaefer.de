import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import de from "../.generated/resume.de.json" with { type: "json" };
import en from "../.generated/resume.en.json" with { type: "json" };
import source from "../.generated/resume-source.json" with { type: "json" };
import type { Resume } from "../src/lib/types/resume.ts";
import { getFeaturedConfig } from "../src/lib/utils/resume-featured.ts";
import { createTypstPayload, type Locale } from "./typst-payload.ts";

const resumesByLocale: Record<Locale, Resume> = {
	de: de as Resume,
	en: en as Resume,
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputDir = path.join(path.resolve(__dirname, ".."), "typst", "content");

await fs.mkdir(outputDir, { recursive: true });
const featured = getFeaturedConfig(source.featured);

for (const [locale, resume] of Object.entries(resumesByLocale) as [Locale, Resume][]) {
	const payload = createTypstPayload(resume, locale, featured);
	await fs.writeFile(
		path.join(outputDir, `${locale}.typ.json`),
		`${JSON.stringify(payload, null, "\t")}\n`,
	);
}
