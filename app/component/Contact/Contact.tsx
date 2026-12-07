"use client";
<<<<<<< HEAD

import { useLanguage } from "@/app/context/LanguageContext";
import "./contact.css";

const Contact = () => {
	const { t, lang } = useLanguage();
	const hoverShift = lang === "ar" ? -10 : 10;

=======
import "./contact.css";

const Contact = () => {
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
	return (
		<section id="contact" className="contact py-20">
			<div className="container mx-auto px-6">
				<h2 className="section-title text-center mb-16">
<<<<<<< HEAD
					{t.contact.titlePrefix} <span className="gradient-text">{t.contact.titleHighlight}</span>
				</h2>

				<div className="flex flex-col lg:flex-row gap-12 items-start">
					<div className="lg:w-1/3 space-y-8 w-full">
						<a href="mailto:roshdy.mammdouh@gmail.com" aria-label={t.contact.cards.emailAria}>
							<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
								<i className="fa-solid fa-envelope info-icon"></i>
								<div>
									<h3>{t.contact.cards.emailTitle}</h3>
=======
					Get In <span className="gradient-text">Touch</span>
				</h2>

				<div className="flex flex-col lg:flex-row gap-12 items-start">
					<div className="lg:w-1/3 space-y-8">
						<a href="mailto:roshdy.mammdouh@gmail.com" aria-label="Email Me">
							<div className="card">
								<i className="fa-solid fa-envelope info-icon"></i>
								<div>
									<h3>Contact Me</h3>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
									<p>roshdy.mammdouh@gmail.com</p>
								</div>
							</div>
						</a>
<<<<<<< HEAD
						<a href="tel:+201117651690" aria-label={t.contact.cards.phoneAria}>
							<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
								<i className="fa-solid fa-phone info-icon"></i>
								<div>
									<h3>{t.contact.cards.phoneTitle}</h3>
									<p dir="ltr">+02 0111 765 1690</p>
								</div>
							</div>
						</a>
						<div className="card" style={{ "--hover-x": `${hoverShift}px` } as React.CSSProperties}>
							<i className="fa-solid fa-location-dot info-icon"></i>
							<div>
								<h4>{t.contact.cards.locationTitle}</h4>
								<p>{t.contact.cards.locationValue}</p>
=======
						<a href="tel:+201117651690" aria-label="Call Me">
							<div className="card">
								<i className="fa-solid fa-phone info-icon"></i>
								<div>
									<h3>Call Me</h3>
									<p>+02 0111 765 1690</p>
								</div>
							</div>
						</a>
						<div className="card">
							<i className="fa-solid fa-location-dot info-icon"></i>
							<div>
								<h4>Location</h4>
								<p>Egypt, Cairo</p>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
							</div>
						</div>

						<div className="social-links flex gap-4 mt-10">
<<<<<<< HEAD
							<a href="https://wa.me/+0201117651690" className="social-btn" aria-label={t.contact.social.whatsappAria}>
								<i className="fa-brands fa-whatsapp"></i>
							</a>
							<a href="https://github.com/Roshdy0" target="_blank" rel="noreferrer" className="social-btn" aria-label={t.contact.social.githubAria}>
								<i className="fa-brands fa-github"></i>
							</a>
							<a href="https://www.linkedin.com/in/roshdy-mammdouh-2b29653b1/" target="_blank" rel="noreferrer" className="social-btn" aria-label={t.contact.social.linkedinAria}>
=======
							<a href="https://wa.me/+0201117651690" className="social-btn" aria-label="WhatsApp">
								<i className="fa-brands fa-whatsapp"></i>
							</a>
							<a href="https://github.com/Roshdy0" target="_blank" className="social-btn" aria-label="GitHub">
								<i className="fa-brands fa-github"></i>
							</a>
							<a href="https://www.linkedin.com/in/roshdy-mammdouh-2b29653b1/" className="social-btn" aria-label="LinkedIn">
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
								<i className="fa-brands fa-linkedin-in"></i>
							</a>
						</div>
					</div>

					<div className="lg:w-2/3 w-full">
<<<<<<< HEAD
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
								{t.contact.form.submitButton} <i className="fa-solid fa-paper-plane ms-2"></i>
=======
						<form className="contact-form" action="https://formspree.io/f/mbdqwodr" method="POST" aria-label="Contact Form">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
								<input type="text" placeholder="Your Name" className="form-input" name="name" required aria-label="Your Name" />
								<input type="email" placeholder="Your Email" className="form-input" name="email" required aria-label="Your Email" />
							</div>
							<input type="text" placeholder="Subject" className="form-input mb-6" name="subject" required aria-label="Subject" />
							<textarea placeholder="Your Message" rows={6} className="form-input mb-6" name="message" required aria-label="Your Message"></textarea>
							<button type="submit" className="submit-btn" aria-label="Send Message">
								Send Message <i className="fa-solid fa-paper-plane ml-2"></i>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
