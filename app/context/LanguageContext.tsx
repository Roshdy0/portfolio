// @/app/context/LanguageContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { en, Dictionary } from "../dictionaries/en";
import { ar } from "../dictionaries/ar";

type Lang = "en" | "ar";

interface LanguageContextType {
	lang: Lang;
	dir: "ltr" | "rtl";
	t: Dictionary;
	toggleLang: () => void;
	setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
	const [lang, setLangState] = useState<Lang>("en");

	// استرجاع اللغة المحفوظة عند فتح الموقع أول مرة
	useEffect(() => {
		const savedLang = localStorage.getItem("portfolio-lang") as Lang | null;
		if (savedLang === "ar" || savedLang === "en") {
			setLangState(savedLang);
			updateDocumentAttributes(savedLang);
		} else {
			updateDocumentAttributes("en");
		}
	}, []);

	// دالة تحديث اتجاه ولغة الصفحة في وسم <html>
	const updateDocumentAttributes = (currentLang: Lang) => {
		const direction = currentLang === "ar" ? "rtl" : "ltr";
		document.documentElement.lang = currentLang;
		document.documentElement.dir = direction;
	};

	// تغيير اللغة وحفظها
	const setLang = (newLang: Lang) => {
		setLangState(newLang);
		localStorage.setItem("portfolio-lang", newLang);
		updateDocumentAttributes(newLang);
	};

	// التبديل السريع والناعم بين العربي والإنجليزي
	const toggleLang = () => {
		const nextLang: Lang = lang === "en" ? "ar" : "en";

		if (typeof document !== "undefined" && "startViewTransition" in document) {
			(document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
				setLang(nextLang);
			});
		} else {
			setLang(nextLang);
		}
	};

	const t = lang === "ar" ? ar : en;
	const dir = lang === "ar" ? "rtl" : "ltr";

	return <LanguageContext.Provider value={{ lang, dir, t, toggleLang, setLang }}>{children}</LanguageContext.Provider>;
}

// Hook مخصص لاستخدام اللغة والترجمة في أي مكون بسهولة
export function useLanguage() {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error("useLanguage must be used within a LanguageProvider");
	}
	return context;
}
