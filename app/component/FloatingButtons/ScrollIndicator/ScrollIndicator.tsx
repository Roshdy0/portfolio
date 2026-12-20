// @/app/component/FloatingButtons/ScrollIndicator/ScrollIndicator.tsx
"use client";

import { Link } from "react-scroll";
import "./ScrollIndicator.css";

interface ScrollIndicatorProps {
	targetId?: string;
	ariaLabel?: string;
}

const ScrollIndicator = ({ targetId = "skills", ariaLabel = "Scroll down" }: ScrollIndicatorProps) => {
	return (
		<Link to={targetId} href={`#${targetId}`} smooth={true} duration={800} className="scroll-indicator" aria-label={ariaLabel}>
			<span className="mouse-frame" aria-hidden="true">
				<span className="mouse-wheel" />
			</span>
		</Link>
	);
};

export default ScrollIndicator;
