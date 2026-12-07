"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import "./footer.css";

const Footer = () => {
	const currentYear = new Date().getFullYear();
	const { t } = useLanguage();

	return (
		<footer className="footer-section">
			<div className="container mx-auto px-6 py-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-4">
					<div className="footer-left text-sm" style={{ color: "var(--text-muted)" }}>
						{currentYear} {t.footer.copyright}
					</div>

					<div className="footer-center">
						<p className="signature-text">
							{t.footer.poweredBy} <span className="name">{t.footer.name}</span> {t.footer.connector} <span className="ai">{t.footer.ai}</span>
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
