"use client";
<<<<<<< HEAD

import { Link } from "react-scroll";
import { X, Home, Code, User, Briefcase, Mail } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
=======
import { Link } from "react-scroll";
import { X, Home, Code, User, Briefcase, Mail } from "lucide-react";

>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import "./MobileMenu.css";

interface MobileMenuProps {
	isOpen: boolean;
	onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
<<<<<<< HEAD
	const { t, lang } = useLanguage();
	const slideFrom = lang === "ar" ? "-100%" : "100%";

	const menuLinks = [
		{ to: "home", name: t.nav.home, href: "#home", icon: <Home size={20} /> },
		{ to: "skills", name: t.nav.skills, href: "#skills", icon: <Code size={20} /> },
		{ to: "about", name: t.nav.about, href: "#about", icon: <User size={20} /> },
		{ to: "projects", name: t.nav.projects, href: "#projects", icon: <Briefcase size={20} /> },
		{ to: "contact", name: t.nav.contact, href: "#contact", icon: <Mail size={20} /> },
=======
	const menuLinks = [
		{ to: "home", name: "Home", href: "#home", icon: <Home size={20} /> },
		{ to: "skills", name: "Skills", href: "#skills", icon: <Code size={20} /> },
		{ to: "about", name: "About", href: "#about", icon: <User size={20} /> },
		{ to: "projects", name: "Projects", href: "#projects", icon: <Briefcase size={20} /> },
		{ to: "contact", name: "Contact", href: "#contact", icon: <Mail size={20} /> },
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
	];

	if (!isOpen) return null;

	return (
		<div className="mobile-menu-overlay" onClick={onClose}>
<<<<<<< HEAD
			<div className="mobile-menu-content" style={{ "--slide-from": slideFrom } as React.CSSProperties} onClick={(e) => e.stopPropagation()}>
				<div className="mobile-menu-header">
					<span className="mobile-logo">ROSHDY.DEV</span>
					<button type="button" className="close-btn" onClick={onClose} aria-label={t.nav.closeMenuAria}>
=======
			<div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
				<div className="mobile-menu-header">
					<span className="mobile-logo">ROSHDY.DEV</span>
					<button className="close-btn" onClick={onClose} aria-label="Close Menu">
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
						<X size={28} />
					</button>
				</div>

				<nav className="mobile-nav">
<<<<<<< HEAD
					{menuLinks.map((link) => (
						<Link key={link.to} to={link.to} spy={true} smooth={true} duration={1000} onClick={onClose} className="mobile-nav-link" aria-label={link.name}>
=======
					{menuLinks.map((link, index) => (
						<Link key={index} to={link.to} spy={true} smooth={true} duration={1000} onClick={onClose} className="mobile-nav-link" aria-label={link.name}>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
							<span className="link-icon">{link.icon}</span>
							{link.name}
						</Link>
					))}
				</nav>

				<div className="mobile-menu-footer">
<<<<<<< HEAD
					<a href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" className="mobile-cta block text-center" aria-label={t.nav.cta} onClick={onClose}>
						{t.nav.cta}
					</a>
=======
					<button className="mobile-cta" aria-label="Let's Talk">
						Let's Talk
					</button>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
				</div>
			</div>
		</div>
	);
};

export default MobileMenu;
