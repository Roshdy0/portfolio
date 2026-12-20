"use client";
import Image from "next/image";
import { FaBolt, FaCode, FaLayerGroup } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LanguageContext";
import "./about.css";

const About = () => {
	const { t } = useLanguage();

	return (
		<section id="about" className="about-section py-20">
			<div className="container mx-auto px-6">
				<h2 className="section-title text-center">
					{t.about.sectionTitlePrefix} <span className="gradient-text">{t.about.sectionTitleHighlight}</span>
				</h2>

				<div className="flex flex-col lg:flex-row items-center gap-12">
					<div className="about-image-wrapper lg:w-1/3 flex justify-center">
						<div className="avatar-container">
							<Image src="/images/About.webp" alt={t.about.avatarAlt} placeholder="blur" blurDataURL="data:..." className="avatar-img" priority={false} width={500} height={500} />
							<div className="neon-circle"></div>
						</div>
					</div>
					<div className="about-content lg:w-2/3">
						<h3 className="text-3xl font-bold">
							{t.about.greetingPrefix} <span className="gradient-text">{t.about.name}</span>
						</h3>
						<h4 className="text-xl gradient-text font-medium">{t.about.role}</h4>

						<p className="bio-text">
							{t.about.bioPart1}
							<br />
							{t.about.bioPart2Prefix} <strong className="gradient-text">React</strong> {t.about.bioPart2Middle} <strong className="gradient-text">Next.js</strong>.{" "}
							{t.about.bioPart2Suffix}
						</p>

						<div className="stats-grid grid grid-cols-1 sm:grid-cols-3 gap-6">
							<div className="stat-card">
								<FaCode className="stat-icon inline-block" />
								<h4 className="stat-number">{t.about.stats.experience.value}</h4>
								<p className="stat-label">{t.about.stats.experience.label}</p>
							</div>
							<div className="stat-card">
								<FaLayerGroup className="stat-icon inline-block" />
								<h4 className="stat-number">{t.about.stats.projects.value}</h4>
								<p className="stat-label">{t.about.stats.projects.label}</p>
							</div>
							<div className="stat-card">
								<FaBolt className="stat-icon inline-block" />
								<h4 className="stat-number">{t.about.stats.cleanCode.value}</h4>
								<p className="stat-label">{t.about.stats.cleanCode.label}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
