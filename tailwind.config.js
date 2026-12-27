/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                surface: "var(--surface)",
                "surface-alt": "var(--surface-alt)",
                ink: "var(--ink)",
                "ink-muted": "var(--ink-muted)",
                "ink-subtle": "var(--ink-subtle)",
                line: "var(--line)",
                "line-strong": "var(--line-strong)",
                accent: "var(--accent)",
                "accent-soft": "var(--accent-soft)",
            },
            fontFamily: {
                sans: [
                    '"Inter"',
                    "system-ui",
                    "-apple-system",
                    "BlinkMacSystemFont",
                    '"Segoe UI"',
                    "sans-serif",
                ],
                mono: [
                    '"JetBrains Mono"',
                    "ui-monospace",
                    "SFMono-Regular",
                    "Menlo",
                    "monospace",
                ],
            },
        },
    },
    plugins: [],
};
