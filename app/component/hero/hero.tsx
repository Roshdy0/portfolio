"use client";
<<<<<<< HEAD

import Image from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";
import "./hero.css";

const Hero = () => {
	const { t } = useLanguage();

	return (
		<section id="home" className="hero-section flex min-h-screen items-center justify-center px-6 py-20">
			<div className="hero-container flex w-full max-w-7xl flex-col items-center justify-between gap-12 md:flex-row">
				<div className="hero-content flex-1 text-center md:text-start">
					<h2 className="hero-subtitle">{t.hero.subtitle}</h2>
					<h1 className="hero-title">
						{t.hero.greeting} <span className="gradient-text">{t.hero.name}</span>
					</h1>
					<p className="hero-description mx-auto max-w-lg md:mx-0">{t.hero.description}</p>
=======
import Image from "next/image";
import "./hero.css";

const Hero = () => {
	return (
		<section id="home" className="hero-section flex min-h-screen items-center justify-center px-6 py-20">
			<div className="hero-container flex w-full max-w-7xl flex-col items-center justify-between gap-12 md:flex-row">
				<div className="hero-content flex-1 text-center md:text-left">
					<h2 className="hero-subtitle">Frontend Developer | Next.js & React.js</h2>
					<h1 className="hero-title">
						I'm <span className="gradient-text">Roshdy Mammdouh</span>
					</h1>
					<p className="hero-description mx-auto max-w-lg md:mx-0">
						Performance-driven Frontend Developer with 3+ years of experience specializing in React.js, Next.js (App Router), TypeScript, and Tailwind CSS. Proven track record in architecting fast, scalable web applications with a strong focus on optimizing Core Web Vitals (LCP, TBT, CLS), implementing modern state management, and delivering maximum performance with seamless UI/UX.
					</p>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

					<div className="hero-btns mt-10 flex flex-wrap justify-center gap-6 md:justify-start">
						<a
							className="btn-primary"
							href="https://drive.google.com/file/d/15LHVzjO06GJHjLt6DsogJvKlm4XRIKyi/view?usp=sharing"
							target="_blank"
							rel="noopener noreferrer"
<<<<<<< HEAD
							aria-label={t.hero.downloadCvAria}
						>
							{t.hero.downloadCv}
						</a>
						<a className="btn-secondary" href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" aria-label={t.hero.contactMeAria}>
							{t.hero.contactMe}
=======
							aria-label="Download CV"
						>
							Download CV
						</a>
						<a className="btn-secondary" href="https://linktr.ee/Roshdy_Mammdouh" target="_blank" rel="noopener noreferrer" aria-label="Contact Me">
							Contact Me
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
						</a>
					</div>
				</div>

<<<<<<< HEAD
				<div className="hero-visual flex flex-1 items-center justify-center md:justify-end">
					<div className="visual-card">
						<div className="inner-glass">
							<Image src="/images/my-image.webp" alt={t.hero.imageAlt} priority width={500} height={500} fetchPriority="high" loading="eager" />
=======
				<div className="hero-visual flex flex-1 items-center justify-end">
					<div className="visual-card">
						<div className="inner-glass">
							<Image src="/images/my-image.webp" alt="Roshdy_Mammdouh_Frontend_React_NextJS" priority width={500} height={500} fetchPriority="high" loading="eager" />
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
