"use client";

import { Link } from "react-scroll";
import { FaBriefcase, FaCode, FaEnvelope, FaHouse, FaUser, FaXmark } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LanguageContext";
import "./MobileMenu.css";

interface MobileMenuProps {
	isOpen: boolean;
	onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
	const { t, lang } = useLanguage();
	const slideFrom = lang === "ar" ? "-100%" : "100%";

	const menuLinks = [
		{ to: "home", name: t.nav.home, href: "#home", icon: <FaHouse size={20} aria-hidden="true" /> },
		{ to: "skills", name: t.nav.skills, href: "#skills", icon: <FaCode size={20} aria-hidden="true" /> },
		{ to: "about", name: t.nav.about, href: "#about", icon: <FaUser size={20} aria-hidden="true" /> },
		{ to: "projects", name: t.nav.projects, href: "#projects", icon: <FaBriefcase size={20} aria-hidden="true" /> },
		{ to: "contact", name: t.nav.contact, href: "#contact", icon: <FaEnvelope size={20} aria-hidden="true" /> },
	];

	if (!isOpen) return null;

	return (
		<div className="mobile-menu-overlay" onClick={onClose}>
			<div className="mobile-menu-content" style={{ "--slide-from": slideFrom } as React.CSSProperties} onClick={(e) => e.stopPropagation()}>
				<div className="mobile-menu-header">
					<span className="mobile-logo">ROSHDY.DEV</span>
					<button type="button" className="close-btn" onClick={onClose} aria-label={t.nav.closeMenuAria}>
						<FaXmark size={28} aria-hidden="true" />
					</button>
				</div>

				<nav className="mobile-nav">
					{menuLinks.map((link) => (
						<Link key={link.to} to={link.to} spy={true} smooth={true} duration={1000} onClick={onClose} className="mobile-nav-link" aria-label={link.name}>
							<span className="link-icon">{link.icon}</span>
							{link.name}
						</Link>
					))}
				</nav>

				<div className="mobile-menu-footer">
					<a href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" className="mobile-cta block text-center" aria-label={t.nav.cta} onClick={onClose}>
						{t.nav.cta}
					</a>
				</div>
			</div>
		</div>
	);
};

export default MobileMenu;