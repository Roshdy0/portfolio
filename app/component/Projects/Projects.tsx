"use client";

import "./projects.css";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLink } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LanguageContext";

const Projects = () => {
	const { t } = useLanguage();

	return (
		<section id="projects" className="projects-section py-20">
			<div className="container mx-auto px-6">
				<h2 className="section-title text-center mb-16">
					{t.projects.titlePrefix} <span className="gradient-text">{t.projects.titleHighlight}</span>
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
					{t.projects.items.map((project) => (
						<div key={project.id} className="project-card group">
							<div className="project-image-container">
								<div className="img-overlay"></div>
								<Image src={project.image} alt={project.title} className="project-img" width={500} height={300} priority={false} loading="lazy" />

								<div className="project-links">
									<a href={project.github} target="_blank" className="icon-link" rel="noreferrer" aria-label={`${project.title} - ${t.projects.githubAriaSuffix}`}>
										<FaGithub size={28} aria-hidden="true" />
									</a>

									<Link href={project.demo} target="_blank" className="icon-link demo-btn" rel="noopener noreferrer" aria-label={`${project.title} - ${t.projects.demoAriaSuffix}`}>
										<FaLink aria-hidden="true" />
									</Link>
								</div>
							</div>

							<div className="project-content p-6">
								<h3>{project.title}</h3>
								<p>{project.description}</p>
								<div className="tech-tags mt-4">
									{project.tech.map((techItem, idx) => (
										<span key={idx} className="tag">
											{techItem}
										</span>
									))}
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="text-center mt-16">
					<a href="https://github.com/Roshdy0" target="_blank" className="view-more-btn" rel="noreferrer" aria-label={t.projects.viewAllAria}>
						{t.projects.viewAllButton} <FaGithub className="inline-block ms-2" aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
};

export default Projects;
