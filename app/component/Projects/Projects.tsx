"use client";
<<<<<<< HEAD

=======
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
import "./projects.css";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLink } from "@fortawesome/free-solid-svg-icons";
<<<<<<< HEAD
import { useLanguage } from "@/app/context/LanguageContext";

const Projects = () => {
	const { t } = useLanguage();
=======

const Projects = () => {
	const projects = [
		{
			title: "Dr. Sabreen Clinic & Medical Platform",
			description:
				"A high-performance responsive medical clinic website featuring dynamic pregnancy calculators, video reels section, patient testimonials, and streamlined single-column layouts optimized for Core Web Vitals.",
			image: "/images/Projects/dr-sabreen-clinic.webp",
			github: "https://github.com/Roshdy0/dr-sabreen-clinic",
			demo: "https://dr-sabreen-clinic.vercel.app/",
			tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "Core Web Vitals"],
		},
		{
			title: "Luxury Digital Wedding Invitation",
			description: "An interactive and elegant digital wedding invitation web app featuring a real-time countdown, custom glassmorphic UI, and seamless WhatsApp RSVP API integration.",
			image: "/images/Projects/wedding-invitation.webp",
			github: "https://github.com/Roshdy0/wedding-invitation",
			demo: "https://wedding-invitation-sand-pi.vercel.app/",
			tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "WhatsApp API"],
		},
		{
			title: "Store.Dev | Premium Developer Gear",
			description: "The official  Store.Dev Store. Providing premium tools and technical gear to enhance your programming productivity.",
			image: "/images/Projects/Store.webp",
			github: "https://github.com/Roshdy0/Roshdy.Dev",
			demo: "https://store-dev-olive.vercel.app/",
			tech: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "React Hook Form", "Zustand"],
		},
		{
			title: "Tourism Egyptian",
			description: "Responsive landing page showcasing the history of ancient Egyptian tourism. Features a sleek dark-themed UI.",
			image: "/images/Projects/Tourism Egyptian.webp",
			github: "https://github.com/Roshdy0/Egyptian",
			demo: "/Projects/Egyptian-Tourism/index.html",
			tech: ["HTML5", "CSS3", "Bootstrap 5", "jQuery"],
		},
		{
			title: "Haircut Barber Shop",
			description: "A comprehensive barber shop landing page featuring dynamic carousels, service pricing, and a fully responsive layout with a dark theme.",
			image: "/images/Projects/Haircut.webp",
			github: "https://github.com/Roshdy0/haircut",
			demo: "/Projects/Haircut/index.html",
			tech: ["HTML5", "CSS3", "jQuery", "Owl Carousel"],
		},
		{
			title: "Pro Admin Dashboard",
			description: "Professional Admin Dashboard featuring a modern Glassmorphism UI and interactive Chart.js analytics. Built with clean HTML5/CSS3 architecture, fully responsive.",
			image: "/images/Projects/Dashboard.webp",
			github: "https://github.com/Roshdy0/pro-admin-dashboard",
			demo: "/Projects/Dashboard/index.html",
			tech: ["HTML5", "CSS3", "jQuery", "Chart.js"],
		},
	];
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5

	return (
		<section id="projects" className="projects-section py-20">
			<div className="container mx-auto px-6">
				<h2 className="section-title text-center mb-16">
<<<<<<< HEAD
					{t.projects.titlePrefix} <span className="gradient-text">{t.projects.titleHighlight}</span>
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
					{t.projects.items.map((project) => (
						<div key={project.id} className="project-card group">
=======
					Featured <span className="gradient-text">Projects</span>
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
					{projects.map((project, index) => (
						<div key={index} className="project-card group">
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
							<div className="project-image-container">
								<div className="img-overlay"></div>
								<Image src={project.image} alt={project.title} className="project-img" width={500} height={300} priority={false} loading="lazy" />

								<div className="project-links">
<<<<<<< HEAD
									<a href={project.github} target="_blank" className="icon-link" rel="noreferrer" aria-label={`${project.title} - ${t.projects.githubAriaSuffix}`}>
										<FontAwesomeIcon icon={faGithub} size="2x" />
									</a>

									<Link href={project.demo} target="_blank" className="icon-link demo-btn" rel="noopener noreferrer" aria-label={`${project.title} - ${t.projects.demoAriaSuffix}`}>
=======
									<a href={project.github} target="_blank" className="icon-link" rel="noreferrer" aria-label={`View ${project.title} GitHub repository`}>
										<FontAwesomeIcon icon={faGithub} size="2x" />
									</a>

									<Link href={project.demo} target="_blank" className="icon-link demo-btn" rel="noopener noreferrer" aria-label={`View ${project.title} Demo`}>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
										<FontAwesomeIcon icon={faLink} />
									</Link>
								</div>
							</div>

							<div className="project-content p-6">
								<h3>{project.title}</h3>
								<p>{project.description}</p>
								<div className="tech-tags mt-4">
<<<<<<< HEAD
									{project.tech.map((techItem, idx) => (
										<span key={idx} className="tag">
											{techItem}
=======
									{project.tech.map((t, i) => (
										<span key={i} className="tag">
											{t}
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
										</span>
									))}
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="text-center mt-16">
<<<<<<< HEAD
					<a href="https://github.com/Roshdy0" target="_blank" className="view-more-btn" rel="noreferrer" aria-label={t.projects.viewAllAria}>
						{t.projects.viewAllButton} <i className="fa-brands fa-github ms-2"></i>
=======
					<a href="https://github.com/Roshdy0" target="_blank" className="view-more-btn" rel="noreferrer" aria-label="View All Projects on GitHub">
						View All Projects on GitHub <i className="fa-brands fa-github ml-2"></i>
>>>>>>> b88ff4ff54f8a6515b772b0588a57dd7fe9633b5
					</a>
				</div>
			</div>
		</section>
	);
};

export default Projects;
