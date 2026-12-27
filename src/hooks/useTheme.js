import { useEffect, useState } from "react";

const STORAGE_KEY = "mk-portfolio-theme";

/**
 * Single global theme state controlling both the UI palette and the watch lume.
 */
export function useTheme() {
    const [theme, setTheme] = useState(() => {
        if (typeof window === "undefined") return "dark";
        const saved = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") return saved;
        return "dark";
    });

    useEffect(() => {
        const isDark = theme === "dark";
        document.documentElement.classList.toggle("dark", isDark);
        document.documentElement.setAttribute("data-theme", theme);
        window.localStorage.setItem(STORAGE_KEY, theme);
        window.localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return { theme, isDark: theme === "dark", setTheme, toggleTheme };
}
