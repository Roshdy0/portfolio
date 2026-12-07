"use client";
<<<<<<< HEAD

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";
=======
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

const ThemeToggle = () => {
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();
<<<<<<< HEAD
	const { t } = useLanguage();
=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

	useEffect(() => setMounted(true), []);
	if (!mounted) return null;

<<<<<<< HEAD
	const isDark = theme === "dark";

	return (
		<button onClick={() => setTheme(isDark ? "light" : "dark")} className="theme-toggle" aria-label={isDark ? t.nav.themeLightAria : t.nav.themeDarkAria}>
			{isDark ? <Sun size={20} /> : <Moon size={20} />}
=======
	return (
		<button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="theme-toggle" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
			{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
		</button>
	);
};

export default ThemeToggle;
