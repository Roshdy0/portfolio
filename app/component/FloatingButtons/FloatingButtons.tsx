"use client";

import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa6";
import { animateScroll as scroll } from "react-scroll";
import { useLanguage } from "@/app/context/LanguageContext";
import "./FloatingButtons.css";

const FloatingButtons = () => {
	const [isVisible, setIsVisible] = useState(false);
	const { t } = useLanguage();

	useEffect(() => {
		const toggleVisibility = () => {
			if (window.scrollY > 100) {
				setIsVisible(true);
			} else {
				setIsVisible(false);
			}
		};
		window.addEventListener("scroll", toggleVisibility);
		return () => window.removeEventListener("scroll", toggleVisibility);
	}, []);

	const scrollToTop = () => {
		scroll.scrollToTop({ duration: 800, smooth: "easeInOutQuart" });
	};

	return (
		<div className={`floating-container ${isVisible ? "visible" : ""}`}>
			<button onClick={scrollToTop} className="scroll-btn" title={t.floatingButtons.scrollTopTitle} aria-label={t.floatingButtons.scrollTopAria}>
				<FaArrowUp size={20} aria-hidden="true" />
			</button>
		</div>
	);
};

export default FloatingButtons;
