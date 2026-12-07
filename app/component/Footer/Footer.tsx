"use client";
<<<<<<< HEAD

import { useLanguage } from "@/app/context/LanguageContext";
=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import "./footer.css";

const Footer = () => {
	const currentYear = new Date().getFullYear();
<<<<<<< HEAD
	const { t } = useLanguage();
=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

	return (
		<footer className="footer-section">
			<div className="container mx-auto px-6 py-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-4">
					<div className="footer-left text-sm" style={{ color: "var(--text-muted)" }}>
<<<<<<< HEAD
						{currentYear} {t.footer.copyright}
=======
						{currentYear} © All rights reserved.
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
					</div>

					<div className="footer-center">
						<p className="signature-text">
<<<<<<< HEAD
							{t.footer.poweredBy} <span className="name">{t.footer.name}</span> {t.footer.connector} <span className="ai">{t.footer.ai}</span>
=======
							Powered by <span className="name">Roshdy</span> & <span className="ai">AI</span>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
