// Works with Tailwind 3.0 (what react-scripts installs): supports opacity modifiers like bg-ink/10.
const color =
	(name) =>
	({ opacityValue }) =>
		opacityValue === undefined ? `rgb(var(--${name}))` : `rgb(var(--${name}) / ${opacityValue})`;

module.exports = {
	darkMode: "class",
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		fontFamily: {
			sans: ['"IBM Plex Sans"', "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
			mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
		},
		extend: {
			colors: {
				bg: color("bg"),
				surface: color("surface"),
				ink: color("ink"),
				muted: color("muted"),
				rule: color("rule"),
				accent: color("accent"),
				ok: color("ok"),
				warn: color("warn"),
			},
		},
	},
	plugins: [],
};
