import { escapeSvelte } from "mdsvex";
import { createHighlighter } from "shiki";

/**
 * The colours of the git-splice talk's terminal recordings (the episodes'
 * `talks/recordings/terminal.fish`), and lighter shades of them for the dark theme.
 */
export const themes = {
	light: {
		background: "#f3f5f8",
		text: "#081421",
		command: "#0a6b9c",
		option: "#7950a3",
		quote: "#247044",
	},
	dark: {
		background: "#080b10",
		text: "#d3d7df",
		command: "#5cb8e6",
		option: "#c3a3ef",
		quote: "#7fd19b",
	},
};

const shikiTheme = (name, colours) => ({
	name,
	type: name,
	colors: { "editor.background": colours.background, "editor.foreground": colours.text },
	tokenColors: [
		{ settings: { foreground: colours.text } },
		{
			scope: ["entity.name.command", "support.function.builtin"],
			settings: { foreground: colours.command },
		},
		{ scope: ["constant.other.option"], settings: { foreground: colours.option } },
		{ scope: ["string.quoted"], settings: { foreground: colours.quote } },
	],
});

const shiki = await createHighlighter({
	themes: [shikiTheme("light", themes.light), shikiTheme("dark", themes.dark)],
	langs: ["bash", "ini"],
});

const grammars = { sh: "bash", bash: "bash", shell: "bash", ini: "ini" };

const escapeHtml = (text) =>
	text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Each line of `code` as HTML, its text-coloured parts plain, the rest in spans with both themes' colours. */
const lines = (code, grammar) =>
	shiki
		.codeToTokens(code, {
			lang: grammar,
			themes: { light: "light", dark: "dark" },
			defaultColor: false,
		})
		.tokens.map((line) =>
			line
				.map((token) => {
					const style = token.htmlStyle ?? {};
					const plain =
						style["--shiki-light"]?.toLowerCase() === themes.light.text &&
						style["--shiki-dark"]?.toLowerCase() === themes.dark.text;
					if (plain) return escapeHtml(token.content);
					const css = Object.entries(style)
						.map(([property, value]) => `${property}:${value.toLowerCase()}`)
						.join(";");
					return `<span style="${css}">${escapeHtml(token.content)}</span>`;
				})
				.join(""),
		);

/**
 * A terminal session: each command after its "$ " prompt, with the "> "
 * lines that continue it, as shell; everything else is output and stays plain.
 */
const session = (code) => {
	const source = code.split("\n");
	const shown = [];
	for (let start = 0; start < source.length; ) {
		if (!source[start].startsWith("$ ")) {
			shown.push(escapeHtml(source[start]));
			start++;
			continue;
		}
		let end = start + 1;
		while (end < source.length && source[end].startsWith("> ")) end++;
		const command = source.slice(start, end);
		const highlighted = lines(command.map((line) => line.slice(2)).join("\n"), "bash");
		shown.push(...command.map((line, index) => escapeHtml(line.slice(0, 2)) + highlighted[index]));
		start = end;
	}
	return shown;
};

/** A code block as HTML, coloured for both the light and the dark theme. */
export const highlight = (code, lang) => {
	const language = lang?.toLowerCase() || "text";
	const grammar = grammars[language];
	const shown =
		language === "console"
			? session(code)
			: grammar
				? lines(code, grammar)
				: code.split("\n").map(escapeHtml);
	return `<pre class="shiki language-${escapeHtml(language)}"><code>${shown.join("\n")}</code></pre>`;
};

/**
 * The code block highlighter for mdsvex: the HTML goes into a JavaScript
 * template literal, where a backslash would escape what follows it.
 */
export const highlighter = (code, lang) =>
	`{@html \`${escapeSvelte(highlight(code, lang).replace(/\\/g, "&#92;"))}\`}`;
