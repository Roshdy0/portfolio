"use client";

import React from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import styles from "./CareerJourney.module.css";

export const CareerJourney: React.FC = () => {
	const { t } = useLanguage();

	return (
		<section id="CareerJourney" aria-label={t.career.ariaLabel} className={styles.careerSection}>
			<div className={styles.headerWrapper}>
				<h2 className={styles.sectionTitle}>
					{t.career.titlePrefix} <span className={styles.highlight}>{t.career.titleHighlight}</span>
				</h2>
				<p className={styles.sectionSubtitle}>{t.career.subtitle}</p>
			</div>

			<div className={styles.timeline}>
				<div className="grid grid-cols-1 gap-8 md:gap-10">
					{t.career.items.map((item) => (
						<article key={item.id} className={styles.timelineItem}>
							<span className={styles.timelineDot} aria-hidden="true" />

							<div className={styles.card}>
								<header className={styles.cardHeader}>
									<div className="grid grid-cols-1 gap-1 md:grid-cols-[1fr_auto] md:items-center">
										<div>
											<h3 className={styles.roleTitle}>{item.role}</h3>
											{item.company && <span className={styles.companyName}>{item.company}</span>}
										</div>
										<span className={styles.dateBadge}>{item.period}</span>
									</div>
								</header>

								<ul className={styles.descriptionList} aria-label={`${item.role} ${t.career.accomplishmentsSuffix}`}>
									{item.highlights.map((highlight, idx) => (
										<li key={idx}>{highlight}</li>
									))}
								</ul>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default CareerJourney;
