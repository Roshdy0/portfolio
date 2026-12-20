"use client";

import { FaEnvelope, FaGithub, FaLinkedinIn, FaLocationDot, FaPaperPlane, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LanguageContext";
import "./contact.css";

const Contact = () => {
	const { t, lang } = useLanguage();
	const hoverShift = lang === "ar" ? -10 : 10;

	return (
		<section id="contact" className="contact py-20">
			<div className="container mx-auto px-6">
				<h2 className="section-title text-center mb-16">
					{t.contact.titlePrefix} <span className="gradient-text">{t.contact.titleHighlight}</span>
				</h2>

				<div className="flex flex-col lg:flex-row gap-12 items-start">
					<div className="lg:w-1/3 space-y-8 w-full">
						<a href="mailto:roshdy.mammdouh@gmail.com" aria-label={t.contact.cards.emailAria}>
							<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
								<FaEnvelope className="info-icon shrink-0" aria-hidden="true" />
								<div>
									<h3>{t.contact.cards.emailTitle}</h3>
									<p>roshdy.mammdouh@gmail.com</p>
								</div>
							</div>
						</a>
						<a href="tel:+201117651690" aria-label={t.contact.cards.phoneAria}>
							<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
								<FaPhone className="info-icon shrink-0" aria-hidden="true" />
								<div>
									<h3>{t.contact.cards.phoneTitle}</h3>
									<p dir="ltr">+02 0111 765 1690</p>
								</div>
							</div>
						</a>
						<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
							<FaLocationDot className="info-icon shrink-0" aria-hidden="true" />
							<div>
								<h4>{t.contact.cards.locationTitle}</h4>
								<p>{t.contact.cards.locationValue}</p>
							</div>
						</div>

						<div className="social-links flex gap-4 mt-10">
							<a href="https://wa.me/+0201117651690" className="social-btn" aria-label={t.contact.social.whatsappAria}>
								<FaWhatsapp aria-hidden="true" />
							</a>
							<a href="https://github.com/Roshdy0" target="_blank" rel="noreferrer" className="social-btn" aria-label={t.contact.social.githubAria}>
								<FaGithub aria-hidden="true" />
							</a>
							<a href="https://www.linkedin.com/in/roshdy-mammdouh-2b29653b1/" target="_blank" rel="noreferrer" className="social-btn" aria-label={t.contact.social.linkedinAria}>
								<FaLinkedinIn aria-hidden="true" />
							</a>
						</div>
					</div>

					<div className="lg:w-2/3 w-full">
						<form className="contact-form" action="https://formspree.io/f/mbdqwodr" method="POST" aria-label={t.contact.form.ariaLabel}>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
								<input type="text" placeholder={t.contact.form.namePlaceholder} className="form-input" name="name" required aria-label={t.contact.form.namePlaceholder} />
								<input type="email" placeholder={t.contact.form.emailPlaceholder} className="form-input" name="email" required aria-label={t.contact.form.emailPlaceholder} />
							</div>
							<input type="text" placeholder={t.contact.form.subjectPlaceholder} className="form-input mb-6" name="subject" required aria-label={t.contact.form.subjectPlaceholder} />
							<textarea
								placeholder={t.contact.form.messagePlaceholder}
								rows={6}
								className="form-input mb-6"
								name="message"
								required
								aria-label={t.contact.form.messagePlaceholder}
							></textarea>
							<button type="submit" className="submit-btn" aria-label={t.contact.form.submitAria}>
								{t.contact.form.submitButton} <FaPaperPlane className="inline-block ms-2" aria-hidden="true" />
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
