import { describe, expect, it } from "vitest";
import { highlight, highlighter, themes } from "./highlight";

const coloured = (html: string, text: string) => {
	const span = new RegExp(`<span style="([^"]*)">${text}</span>`).exec(html);
	return span ? span[1] : null;
};

const both = (role: "command" | "option" | "quote") =>
	`--shiki-light:${themes.light[role]};--shiki-dark:${themes.dark[role]}`;

describe("console blocks", () => {
	it("colours a command's name, options and quoted strings as the talk's recordings do", () => {
		const html = highlight('$ git commit -m "add lib"', "console");
		expect(coloured(html, "git")).toBe(both("command"));
		expect(coloured(html, "-m")).toBe(both("option"));
		expect(coloured(html, '"add lib"')).toBe(both("quote"));
	});

	it("leaves the prompt and the output plain", () => {
		const html = highlight("$ git status --short\n M app/main.txt", "console");
		expect(html).toContain("\n M app/main.txt</code>");
		expect(html).toMatch(/<code>\$ <span/);
	});

	it("highlights a command's continuation lines as part of the command", () => {
		const html = highlight(
			"$ git fetch main &&\n>   git rev-list --count FETCH_HEAD\n30",
			"console",
		);
		expect(html).toMatch(/\n&gt; {3}<span style="[^"]*">git<\/span>/);
		expect(coloured(html, "--count")).toBe(both("option"));
		expect(html).toContain("\n30</code>");
	});

	it("doesn't colour output that looks like a command", () => {
		const html = highlight("$ git log --format=%s -1\ngit fetch origin", "console");
		expect(html).toContain("\ngit fetch origin</code>");
	});
});

describe("other code blocks", () => {
	it("highlights sh blocks as shell, without prompts", () => {
		const html = highlight("git clone https://example.com/x.git", "sh");
		expect(coloured(html, "git")).toBe(both("command"));
	});

	it("shows text blocks as they are, escaped", () => {
		expect(highlight("a < b && c", "text")).toBe(
			'<pre class="shiki language-text"><code>a &lt; b &amp;&amp; c</code></pre>',
		);
	});
});

describe("the mdsvex highlighter", () => {
	it("escapes what Svelte would read as code", () => {
		const svelte = highlighter("$ export B=$(git splice boundary lib) {x}\n`y`", "console");
		expect(svelte).not.toMatch(/[^&#\d]\{x\}/);
		expect(svelte.startsWith("{@html `")).toBe(true);
	});

	it("keeps a backslash that continues a command on the next line", () => {
		const svelte = highlighter(
			"$ git submodule add \\\n>   https://example.com/lib.git",
			"console",
		);
		const shown = new Function(`return \`${svelte.slice("{@html `".length, -"`}".length)}\``)();
		expect(shown).toMatch(/add (<span[^>]*>)?&#92;(<\/span>)?\n&gt; {3}/);
	});
});
