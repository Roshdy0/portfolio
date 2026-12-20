"use client";

import { useTheme } from "next-themes";
import { FaSun, FaMoon } from "react-icons/fa6";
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
			{isDark ? <FaSun size={20} aria-hidden="true" /> : <FaMoon size={20} aria-hidden="true" />}
		</button>
	);
};

export default ThemeToggle;
