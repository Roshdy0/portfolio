"use client";
<<<<<<< HEAD

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { animateScroll as scroll } from "react-scroll";
import { useLanguage } from "@/app/context/LanguageContext";
=======
import React, { useState, useEffect } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { animateScroll as scroll } from "react-scroll";
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import "./FloatingButtons.css";

const FloatingButtons = () => {
	const [isVisible, setIsVisible] = useState(false);
<<<<<<< HEAD
	const { t } = useLanguage();
=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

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
<<<<<<< HEAD
			<button onClick={scrollToTop} className="scroll-btn" title={t.floatingButtons.scrollTopTitle} aria-label={t.floatingButtons.scrollTopAria}>
=======
			<button onClick={scrollToTop} className="scroll-btn" title="Back to Top" aria-label="Back to Top">
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
				<ArrowUp size={24} />
			</button>
		</div>
	);
};

export default FloatingButtons;
