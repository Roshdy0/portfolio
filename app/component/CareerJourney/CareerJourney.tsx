"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LanguageContext";
import styles from "./CareerJourney.module.css";

const INITIAL_VISIBLE_COUNT = 3;

export const CareerJourney: React.FC = () => {
	const { t } = useLanguage();
	const [showAll, setShowAll] = useState(false);

	const visibleItems = showAll ? t.career.items : t.career.items.slice(0, INITIAL_VISIBLE_COUNT);
	const hasMore = t.career.items.length > INITIAL_VISIBLE_COUNT;

	return (
		<section id="CareerJourney" aria-label={t.career.ariaLabel} className={styles.careerSection}>
			<div className={styles.headerWrapper}>
				<h2 className={styles.sectionTitle}>
					{t.career.titlePrefix} <span className={styles.highlight}>{t.career.titleHighlight}</span>
				</h2>
				<p className={styles.sectionSubtitle}>{t.career.subtitle}</p>
			</div>

			<div className={styles.timeline}>
				<div className="grid grid-cols-1 gap-5 md:gap-10">
					{visibleItems.map((item) => (
						<article key={item.id} className={styles.timelineItem}>
							<span className={styles.sideDate}>{item.period}</span>
							<span className={styles.timelineDot} aria-hidden="true" />

							<div className={styles.card}>
								<header className={styles.cardHeader}>
									<span className={styles.mobileDateBadge}>{item.period}</span>
									<h3 className={styles.roleTitle}>{item.role}</h3>
									{item.company && <span className={styles.companyName}>{item.company}</span>}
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

			{hasMore && (
				<div className={styles.showMoreWrapper}>
					<button type="button" onClick={() => setShowAll((prev) => !prev)} className={styles.viewMoreBtn} aria-expanded={showAll}>
						<span>{showAll ? t.career.showLess : `${t.career.showMore} (${t.career.items.length})`}</span>
						{showAll ? <FaChevronUp aria-hidden="true" /> : <FaChevronDown aria-hidden="true" />}
					</button>
				</div>
			)}
		</section>
	);
};

export default CareerJourney;
