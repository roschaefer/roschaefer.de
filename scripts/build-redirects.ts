import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { legacyRouteRedirects } from "../src/lib/config/legacy-routes.ts";
import { shortLinkRedirects } from "../src/lib/data/short-links.ts";

const buildDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "build");

await fs.writeFile(
	path.join(buildDir, "_redirects"),
	shortLinkRedirects() + legacyRouteRedirects(),
);
