"use client";

import Image from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";
import "./hero.css";
import ScrollIndicator from "../FloatingButtons/ScrollIndicator/ScrollIndicator";

const Hero = () => {
	const { t } = useLanguage();

	return (
		<section id="home" className="hero-section flex items-center justify-center px-5 md:px-6">
			<div className="hero-container flex w-full max-w-7xl flex-col items-center justify-between gap-8 md:flex-row md:gap-12">
				<div className="hero-content flex-1 text-center md:text-start">
					<h2 className="hero-subtitle">{t.hero.subtitle}</h2>
					<h1 className="hero-title">
						{t.hero.greeting} <span className="gradient-text">{t.hero.name}</span>
					</h1>
					<p className="hero-description mx-auto max-w-lg md:mx-0">{t.hero.description}</p>

					<div className="hero-btns">
						<a
							className="btn-primary"
							href="https://drive.google.com/file/d/17Jk6d9Vzg6qClwAKzDNrXjgez7KSBUJJ/view?usp=sharing"
							target="_blank"
							rel="noopener noreferrer"
							aria-label={t.hero.downloadCvAria}
						>
							{t.hero.downloadCv}
						</a>
						<a className="btn-secondary" href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" aria-label={t.hero.contactMeAria}>
							{t.hero.contactMe}
						</a>
					</div>
				</div>

				<div className="hero-visual flex flex-1 items-center justify-center md:justify-end">
					<div className="visual-card">
						<div className="inner-glass">
							<Image src="/images/my-image.webp" alt={t.hero.imageAlt} priority width={500} height={500} />
						</div>
					</div>
				</div>
			</div>

			<ScrollIndicator targetId="skills" />
		</section>
	);
};

export default Hero;
