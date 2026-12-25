import type { Config } from "tailwindcss";

export default {
	content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./mdx-components.tsx"],
	theme: {
		extend: {
			fontFamily: {
				sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
				mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
			},
			colors: {
				ink: "#010206",
				panel: "#0D1117",
				raised: "#161B22",
				line: "#2D333B",
				brand: { DEFAULT: "#2563EB", light: "#60A5FA" },
				accent: "#A855F7",
				muted: "#9CA3AF",
			},
		},
	},
	plugins: [],
} satisfies Config;
