"use client";
<<<<<<< HEAD

=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import { Menu } from "lucide-react";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";
import { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu/MobileMenu";
<<<<<<< HEAD
import { useLanguage } from "@/app/context/LanguageContext";
=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import "./header.css";

const Header = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
<<<<<<< HEAD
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

=======

	const links = [
		{
			to: "home",
			link: "home",
		},
		{
			to: "skills",
			link: "skills",
		},
		{
			to: "about",
			link: "about",
		},
		{
			to: "CareerJourney",
			link: "CareerJourney",
		},
		{
			to: "projects",
			link: "projects",
		},
		{
			to: "contact",
			link: "contact",
		},
	];

	const [isScrolled, setIsScrolled] = useState(false);

>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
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
<<<<<<< HEAD
					{links.map((item) => (
						<li key={item.to}>
							<Link to={item.to} href={`#${item.to}`} className="nav-link" spy={true} smooth={true} duration={1000} aria-label={`${t.nav.scrollToPrefix} ${item.label}`}>
								{item.label}
=======
					{links.map((link, index) => (
						<li key={index}>
							<Link to={link.to} href={`#${link.to}`} className="nav-link" spy={true} smooth={true} duration={1000} aria-label={`Scroll to ${link.link}`}>
								{link.link}
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
							</Link>
						</li>
					))}
				</ul>

<<<<<<< HEAD
				<div className="nav-actions flex items-center gap-4 md:gap-3">
					<button type="button" onClick={toggleLang} className="theme-toggle text-xs font-bold px-2.5" aria-label={t.nav.langSwitchAria}>
						{t.nav.langSwitchLabel}
					</button>

					<ThemeToggle />

					<a href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" className="cta-button hidden md:block" aria-label={t.nav.cta}>
						{t.nav.cta}
=======
				<div className="nav-actions flex items-center gap-6 md:gap-4">
					<ThemeToggle />

					<a href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" className="cta-button hidden md:block" aria-label="Let's Talk">
						Let's Talk
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
					</a>

					{/* Mobile Menu */}
					<button
<<<<<<< HEAD
						type="button"
						className="mobile-toggle md:hidden bg-transparent border-none text-[--text-main] cursor-pointer flex items-center justify-center p-2"
						onClick={() => setIsMobileMenuOpen(true)}
						style={{ color: "var(--text-main)" }}
						aria-label={t.nav.openMenuAria}
=======
						className="mobile-toggle md:hidden bg-transparent border-none text-[--text-main] cursor-pointer flex items-center justify-center p-2"
						onClick={() => setIsMobileMenuOpen(true)}
						style={{ color: "var(--text-main)" }}
						aria-label="Open Menu"
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
					>
						<Menu size={28} />
					</button>
				</div>
			</nav>

<<<<<<< HEAD
			{/* Mobile Menu */}
=======
			{/*Mobile Menu*/}
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
			<MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
		</header>
	);
};

export default Header;
