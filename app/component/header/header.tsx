"use client";

import { Menu } from "lucide-react";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";
import { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu/MobileMenu";
import { useLanguage } from "@/app/context/LanguageContext";
import "./header.css";

const Header = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const { t, toggleLang } = useLanguage();

	const links = [
		{ to: "home", label: t.nav.home },
		{ to: "skills", label: t.nav.skills },
		{ to: "about", label: t.nav.about },
		{ to: "CareerJourney", label: t.nav.career },
		{ to: "projects", label: t.nav.projects },
		{ to: "contact", label: t.nav.contact },
	];

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<header className={`main-header pt-4 ${isScrolled ? "scrolled" : ""}`}>
			<nav className="nav-container mx-auto w-[90%] lg:w-[85%] max-w-7xl flex items-center justify-between">
				<div className="logo">
					<span>ROSHDY.DEV</span>
				</div>

				<ul className="nav-links hidden md:flex items-center gap-8">
					{links.map((item) => (
						<li key={item.to}>
							<Link to={item.to} href={`#${item.to}`} className="nav-link" spy={true} smooth={true} duration={1000} aria-label={`${t.nav.scrollToPrefix} ${item.label}`}>
								{item.label}
							</Link>
						</li>
					))}
				</ul>

				<div className="nav-actions flex items-center gap-4 md:gap-3">
					<button type="button" onClick={toggleLang} className="theme-toggle text-xs font-bold px-2.5" aria-label={t.nav.langSwitchAria}>
						{t.nav.langSwitchLabel}
					</button>

					<ThemeToggle />

					<a href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" className="cta-button hidden md:block" aria-label={t.nav.cta}>
						{t.nav.cta}
					</a>

					{/* Mobile Menu */}
					<button
						type="button"
						className="mobile-toggle md:hidden bg-transparent border-none text-[--text-main] cursor-pointer flex items-center justify-center p-2"
						onClick={() => setIsMobileMenuOpen(true)}
						style={{ color: "var(--text-main)" }}
						aria-label={t.nav.openMenuAria}
					>
						<Menu size={28} />
					</button>
				</div>
			</nav>

			{/* Mobile Menu */}
			<MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
		</header>
	);
};

export default Header;
