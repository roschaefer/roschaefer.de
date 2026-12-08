type Colours = { background: string; text: string; command: string; option: string; quote: string };

export const themes: { light: Colours; dark: Colours };
export const highlight: (code: string, lang?: string | null) => string;
export const highlighter: (code: string, lang?: string | null) => string;
