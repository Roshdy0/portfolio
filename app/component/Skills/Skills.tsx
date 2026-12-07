"use client";

import React from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import "./Skills.css";

const Skills = () => {
	const { t } = useLanguage();

	return (
		<section id="skills" className="skills-section flex justify-center items-center py-20">
			<div className="skills-container mx-auto max-w-7xl px-6 w-full">
				<h2 className="section-title text-center">
					{t.skills.titlePrefix} <span className="gradient-text">{t.skills.titleHighlight}</span>
				</h2>

				<div className="skills-grid mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{t.skills.items.map((skill, index) => (
						<div key={index} className="skill-card">
							<div className="skill-info">
								<h3>{skill.name}</h3>
								<p>{skill.lan}</p>
							</div>
							<div className="skill-progress-bg">
								<div className="skill-progress-fill" style={{ width: skill.level === "Professional" ? "95%" : "80%" }}></div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skills;
