"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const ThemeToggle = () => {
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();
	const { t } = useLanguage();

	useEffect(() => setMounted(true), []);
	if (!mounted) return null;

	const isDark = theme === "dark";

	return (
		<button onClick={() => setTheme(isDark ? "light" : "dark")} className="theme-toggle" aria-label={isDark ? t.nav.themeLightAria : t.nav.themeDarkAria}>
			{isDark ? <Sun size={20} /> : <Moon size={20} />}
		</button>
	);
};

export default ThemeToggle;
