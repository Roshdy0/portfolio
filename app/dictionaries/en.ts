// @/app/dictionaries/en.ts

export const en = {
	nav: {
		home: "home",
		closeMenuAria: "Close Menu",
		skills: "skills",
		about: "about",
		career: "career",
		projects: "projects",
		contact: "contact",
		scrollToPrefix: "Scroll to",
		cta: "Let's Talk",
		openMenuAria: "Open Menu",
		langSwitchLabel: "AR",
		langSwitchAria: "Switch language to Arabic",
		themeLightAria: "Switch to light mode",
		themeDarkAria: "Switch to dark mode",
	},
	hero: {
		subtitle: "Frontend Developer (React.js, Next.js, TypeScript) ",
		greeting: "I'm",
		name: "Roshdy Mammdouh",
		description:
			"Performance-driven Frontend Developer with 3+ years of experience building scalable, accessible web applications using React.js, Next.js (App Router), TypeScript, and Tailwind CSS. Proven track record achieving 100/100 Google Lighthouse scores across SEO, Accessibility, and Best Practices with Core Web Vitals (LCP ≤ 1.1s), clean component-driven architecture, and seamless REST API integration.",
		downloadCv: "Download CV",
		downloadCvAria: "Download CV",
		contactMe: "Contact Me",
		contactMeAria: "Contact Me",
		imageAlt: "Roshdy_Mammdouh_Frontend_React_NextJS",
	},
	skills: {
		titlePrefix: "My",
		titleHighlight: "Skills",
		items: [
			{
				name: "Frontend Development",
				level: "Advanced",
				lan: "HTML5, CSS3, JavaScript (ES6+, OOP, DOM/BOM), React.js, Next.js, TypeScript, jquery",
			},
			{
				name: "Modern Styling",
				level: "Advanced",
				lan: "CSS3, SASS, Bootstrap 5, Tailwind CSS",
			},
			{
				name: "Architecture & APIs",
				level: "Intermediate",
				lan: "Zustand, Context API, React Hook Form, REST API Integration, Asynchronous JavaScript (Promises, Async/Await), JSON",
			},
			{
				name: "The Analytical Edge",
				level: "Advanced",
				lan: "VBA, SQL Server, Database Management & Design",
			},
			{
				name: "Design & Productivity",
				level: "Advanced",
				lan: "Problem Solving, Attention to Detail, Analytical Thinking, Continuous Learning",
			},
			{
				name: "E-Commerce & CMS",
				level: "Intermediate",
				lan: "Shopify (Liquid), WordPress, WooCommerce, ExpandCart, Payment Gateway Integration",
			},
		],
	},
	about: {
		sectionTitlePrefix: "About",
		sectionTitleHighlight: "Me",
		avatarAlt: "Roshdy_Mammdouh_Frontend_React_NextJS",
		greetingPrefix: "Hello, I'm",
		name: "Roshdy Mammdouh",
		role: "Frontend Developer (React.js, Next.js, TypeScript)",
		bioPart1:
			"I approach frontend engineering through a systems and analytical lens shaped by my background in Management Information Systems (MIS). Understanding how data flows, how rules are structured, and how systems behave behind the scenes helps me build clean component architectures and predictable state flows that support smooth user experiences.",
		bioPart2Prefix: "Today, I build fast, scalable web applications with",
		bioPart2Middle: "and",
		bioPart2Suffix: "prioritizing Core Web Vitals, accessibility, and maintainable UI code so every interface performs reliably across devices.",
		stats: {
			experience: { value: "3+", label: "Years of Experience." },
			projects: { value: "25+", label: "Projects Delivered" },
			cleanCode: { value: "100%", label: "Lighthouse Score" },
		},
	},
	career: {
		ariaLabel: "Career Journey and Professional Experience",
		titlePrefix: "Career",
		titleHighlight: "Journey",
		subtitle: "My professional timeline and engineering experience",
		accomplishmentsSuffix: "accomplishments",
		showMore: "Show Full Journey",
		showLess: "Show Less",
		items: [
			// 1 - Dr. Sabreen Clinic – Medical Platform
			{
				id: "exp-1",
				role: "Frontend Developer | Dr. Sabreen Clinic – Medical Platform",
				period: "Oct 2026 – Nov 2026",
				highlights: [
					"Engineered a mobile-first,  medical platform using Next.js (App Router), TypeScript, and Tailwind CSS with Light/Dark mode support, service showcases, FAQs, and Google Maps integration.",
					"Built interactive Pregnancy Due-Date (gestational age, trimester, progress tracking) and Ovulation/Fertility Calculators alongside a tabbed appointment booking & WhatsApp inquiry flow.",
					"Achieved 100/100 scores across SEO, Accessibility, Best Practices, and Agentic Browsing readiness through semantic HTML, structured metadata, and Core Web Vitals optimization.",
				],
			},
			// 2 - Luxury Digital Wedding Invitation Platform
			{
				id: "exp-2",
				role: "Frontend Developer | Luxury Digital Wedding Invitation Platform",
				period: "Jul 2026 – Aug 2026",
				highlights: [
					"Engineered a dark-mode, RTL Arabic Glassmorphic invitation platform using Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion.",
					"Designed an animated interactive entry gate and fluid micro-interactions alongside a live countdown timer, responsive photo gallery, Google Maps venue integration, and a WhatsApp RSVP form.",
					"Optimized asset loading and component rendering to achieve 100/100 Google Lighthouse scores in Accessibility and SEO across mobile and desktop viewport.",
				],
			},
			// 3 - STORE.DEV – E-Commerce Platform
			{
				id: "exp-3",
				role: "Frontend Developer — STORE.DEV (E-Commerce Platform)",
				period: "Jun 2026 – Jul 2026",
				highlights: [
					"Built a full-flow e-commerce web application using Next.js (App Router), TypeScript, and Tailwind CSS, featuring dynamic product routes (/product/[id]), search and filtering, recently viewed tracking, and Light/Dark Mode.",
					"Engineered persistent client-side state for a Wishlist (/wishlist), interactive mini-cart dropdown, full shopping cart (/cart) with live quantity and subtotal updates, and a multi-option checkout flow (/checkout).",
					"Achieved 100/100 Lighthouse scores in Best Practices and SEO with an LCP of 1.1s through image and bundle optimization.",
				],
			},
			// 4 - Roshdy Dev – Digital Storefront & UI Kits
			{
				id: "exp-4",
				role: "Frontend Developer | Roshdy Dev – Digital Storefront & UI Kits (Shopify & Liquid)",
				period: "Nov 2025 – Dec 2025",
				highlights: [
					"Engineered a custom dark-mode e-commerce storefront using Shopify & Liquid, featuring modular collections, a cart drawer, search suggestions, and an Engineering Journal blog architecture.",
					"Optimized on-page metadata, alt-text accessibility, and asset delivery, achieving a 100/100 Google Lighthouse SEO score.",
				],
			},
			// 5 - Mine Store – E-Commerce Platform
			{
				id: "exp-5",
				role: "Web & E-commerce Developer | Mine Store (Giza, Egypt – Hybrid)",
				period: "Sep 2021 – May 2023",
				highlights: [
					"Owned the end-to-end frontend design, custom coding, and administration of the Mine e-commerce storefront on the Expand Cart platform.",
					"Configured payment gateways, product catalog databases, sizing structures, and inventory workflows to support smooth end-to-end checkout operations.",
					"Doubled page load speeds and boosted organic search visibility SEO through JavaScript optimization, lazy loading, and structured media/asset formatting.",
					"Collaborated directly with Expand Cart technical teams to master platform capabilities, resolve complex access issues, and maintain cross-browser compatibility.",
				],
			},
			// 6 - MIS Analyst (Internship)
			{
				id: "exp-6",
				role: "MIS Analyst (Internship)",
				company: "Ministry of Military Production",
				period: "Dec 2020 – Jan 2021",
				highlights: [
					"Audited personnel records and restructured legacy data entry processes into structured databases.",
					"Supervised critical data backup workflows to prevent data loss across governmental databases.",
				],
			},
			// 7 - Web Developer Trainee (Internship)
			{
				id: "exp-7",
				role: "Web Developer Trainee",
				company: "Vodafone",
				period: "Dec 2019 – Feb 2020",
				highlights: [
					"Trained in frontend fundamentals (HTML5, CSS3, JavaScript), building practical web interfaces and writing custom scripts tailored for VIP client workflows.",
					"Supported daily operational documentation and delivered structured end-of-day progress reports to supervising management.",
				],
			},
			// 8 - Information Systems Specialist
			{
				id: "exp-8",
				role: "Information Systems Specialist",
				company: "Market El-Mustafa",
				period: "Jan 2018 – Dec 2019",
				highlights: [
					"Operational Analysis & Stakeholder Pitching: Analyzed hypermarket operational workflows, identified manual tracking vulnerabilities, and presented a structured automation proposal directly to executive ownership.",
					"Excel VBA & Custom UI Automation: Designed and built custom Excel VBA applications featuring user-friendly GUI forms (UserForms) for security-logged employee attendance and warehouse inventory tracking.",
					"Data Integrity & Access Control: Automated record logging into password-protected Excel databases, eliminating unauthorized edits, accidental deletions, and manual data entry errors.",
				],
			},
			// 9 - Data Entry & MIS Specialist
			{
				id: "exp-9",
				role: "Data Entry & MIS Specialist",
				company: "United Storage Company",
				period: "Nov 2012 – Jan 2013",
				highlights: [
					"Data Processing & Digitization: Accurately entered, structured, and verified operational records prior to system ingestion.",
					"Database Management & Integrity: Performed end-of-day data logging and record updates into centralized company databases, ensuring high accuracy and consistency.",
					"Management Reporting: Compiled and submitted regular status reports to the administration department to support daily operational tracking.",
				],
			},
		],
	},
	projects: {
		titlePrefix: "Featured",
		titleHighlight: "Projects",
		githubAriaSuffix: "GitHub repository",
		demoAriaSuffix: "Demo",
		viewAllButton: "View All Projects on GitHub",
		viewAllAria: "View All Projects on GitHub",
		items: [
			{
				id: "dr-sabreen-clinic",
				title: "Dr. Sabreen Clinic & Medical Platform",
				description:
					"A high-performance responsive medical clinic website featuring dynamic pregnancy calculators, video reels section, patient testimonials, and streamlined single-column layouts optimized for Core Web Vitals.",
				image: "/images/Projects/dr-sabreen-clinic.webp",
				github: "https://github.com/Roshdy0/dr-sabreen-clinic",
				demo: "https://dr-sabreen-clinic.vercel.app/",
				tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "Core Web Vitals"],
			},
			{
				id: "wedding-invitation",
				title: "Luxury Digital Wedding Invitation",
				description: "An interactive and elegant digital wedding invitation web app featuring a real-time countdown, custom glassmorphic UI, and seamless WhatsApp RSVP API integration.",
				image: "/images/Projects/wedding-invitation.webp",
				github: "https://github.com/Roshdy0/wedding-invitation",
				demo: "https://wedding-invitation-sand-pi.vercel.app/",
				tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "WhatsApp API"],
			},
			{
				id: "store-dev",
				title: "Store.Dev | Premium Developer Gear",
				description: "The official Store.Dev Store. Providing premium tools and technical gear to enhance your programming productivity.",
				image: "/images/Projects/Store.webp",
				github: "https://github.com/Roshdy0/Roshdy.Dev",
				demo: "https://store-dev-olive.vercel.app/",
				tech: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "React Hook Form", "Zustand"],
			},
			{
				id: "tourism-egyptian",
				title: "Tourism Egyptian",
				description: "Responsive landing page showcasing the history of ancient Egyptian tourism. Features a sleek dark-themed UI.",
				image: "/images/Projects/Tourism Egyptian.webp",
				github: "https://github.com/Roshdy0/Egyptian",
				demo: "/Projects/Egyptian-Tourism/index.html",
				tech: ["HTML5", "CSS3", "Bootstrap 5", "jQuery"],
			},
			{
				id: "haircut-barber",
				title: "Haircut Barber Shop",
				description: "A comprehensive barber shop landing page featuring dynamic carousels, service pricing, and a fully responsive layout with a dark theme.",
				image: "/images/Projects/Haircut.webp",
				github: "https://github.com/Roshdy0/haircut",
				demo: "/Projects/Haircut/index.html",
				tech: ["HTML5", "CSS3", "jQuery", "Owl Carousel"],
			},
			{
				id: "pro-admin-dashboard",
				title: "Pro Admin Dashboard",
				description: "Professional Admin Dashboard featuring a modern Glassmorphism UI and interactive Chart.js analytics. Built with clean HTML5/CSS3 architecture, fully responsive.",
				image: "/images/Projects/Dashboard.webp",
				github: "https://github.com/Roshdy0/pro-admin-dashboard",
				demo: "/Projects/Dashboard/index.html",
				tech: ["HTML5", "CSS3", "jQuery", "Chart.js"],
			},
		],
	},
	contact: {
		titlePrefix: "Get In",
		titleHighlight: "Touch",
		cards: {
			emailAria: "Email Me",
			emailTitle: "Contact Me",
			phoneAria: "Call Me",
			phoneTitle: "Call Me",
			locationTitle: "Location",
			locationValue: "Egypt, Cairo",
		},
		social: {
			whatsappAria: "WhatsApp",
			githubAria: "GitHub",
			linkedinAria: "LinkedIn",
		},
		form: {
			ariaLabel: "Contact Form",
			namePlaceholder: "Your Name",
			emailPlaceholder: "Your Email",
			subjectPlaceholder: "Subject",
			messagePlaceholder: "Your Message",
			submitButton: "Send Message",
			submitAria: "Send Message",
		},
	},
	footer: {
		copyright: "© All rights reserved.",
		poweredBy: "Powered by",
		name: "Roshdy",
		connector: "&",
		ai: "AI",
	},
	floatingButtons: {
		scrollTopTitle: "Back to Top",
		scrollTopAria: "Back to Top",
	},
};

export type Dictionary = typeof en;
