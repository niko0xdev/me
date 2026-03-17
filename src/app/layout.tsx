import type { Metadata } from "next";
import { JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const pixelFont = Press_Start_2P({
	weight: "400",
	subsets: ["latin"],
	variable: "--font-pixel",
	display: "swap",
});

const monoFont = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Luong Phung (Niko) — AI & Fullstack Engineer",
	description:
		"Portfolio of Luong Phung (Niko) — AI Engineer & Technical Lead with 11+ years of experience in AI/ML, distributed systems, and full-stack engineering.",
	icons: {
		icon: [
			{ url: "/favicon.svg", type: "image/svg+xml" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
		],
		apple: "/apple-touch-icon.png",
	},
	manifest: "/site.webmanifest",
	openGraph: {
		title: "Luong Phung (Niko) — AI & Fullstack Engineer",
		description:
			"11+ years experience in AI/ML, Fullstack, and Cloud Architecture",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={`${pixelFont.variable} ${monoFont.variable}`}>
			<body className="font-mono antialiased">{children}</body>
		</html>
	);
}
