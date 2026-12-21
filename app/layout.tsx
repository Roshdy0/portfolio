import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Cairo, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import SecurityCode from "./component/SecurityCode/SecurityCode";
import { LanguageProvider } from "./context/LanguageContext";
import "./globals.css";

export const dynamic = "force-static";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	variable: "--font-space-grotesk",
});

const cairo = Cairo({
	subsets: ["arabic", "latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-cairo",
});

export const metadata: Metadata = {
	title: "ROSHDY.DEV | Frontend Developer",
	description: "Portfolio of Roshdy Mammdouh - Modern Web Developer & UI Enthusiast",
	metadataBase: new URL("https://roshdy-dev.vercel.app"),
	alternates: {
		canonical: "/",
	},
	icons: {
		icon: "/icon.png",
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Roshdy Mammdouh",
		url: "https://roshdy-dev.vercel.app/",
		jobTitle: "Frontend Developer",
		knowsAbout: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Web Performance", "SEO"],
		sameAs: ["https://github.com/Roshdy0", "https://www.linkedin.com/in/roshdy-mammdouh-2b29653b1/"],
	};

	return (
		<html lang="en" className={`${spaceGrotesk.variable} ${cairo.variable} ${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
			<body>
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
				<LanguageProvider>
					<ThemeProvider attribute="data-theme" defaultTheme="dark">
						<SecurityCode>{children}</SecurityCode>
					</ThemeProvider>
				</LanguageProvider>
				<Analytics />
			</body>
		</html>
	);
}
