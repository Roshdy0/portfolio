"use client";

import React from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import "./Skills.css";

const Skills = () => {
	const { t } = useLanguage();

	const getProgressWidth = (level: string) => {
		const isAdvanced = level === "Advanced" || level === "متقدم" || level === "Professional";
		return isAdvanced ? "95%" : "80%";
	};

	return (
		<section id="skills" className="skills-section flex items-center justify-center">
			<div className="skills-container mx-auto w-full max-w-7xl px-5 md:px-6">
				<h2 className="section-title text-center">
					{t.skills.titlePrefix} <span className="gradient-text">{t.skills.titleHighlight}</span>
				</h2>

				<div className="skills-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
					{t.skills.items.map((skill, index) => (
						<div key={index} className="skill-card">
							<div className="skill-info">
								<div className="skill-header">
									<h3>{skill.name}</h3>
									<span className="skill-badge">{skill.level}</span>
								</div>
								<p>{skill.lan}</p>
							</div>
							<div className="skill-progress-bg">
								<div className="skill-progress-fill" style={{ width: getProgressWidth(skill.level) }}></div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skills;
