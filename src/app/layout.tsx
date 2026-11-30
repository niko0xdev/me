import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import { themeBootstrap } from "@/styles/theme-bootstrap";
import "@fontsource-variable/geist/wght.css";
import "./globals.css";

const title = "Luong Phung (Niko) | AI and Full-Stack Engineer";
const description =
	"Portfolio of Luong Phung (Niko), an AI engineer and technical lead working on applied AI, distributed systems, and full-stack engineering.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title,
	description,
	icons: {
		icon: [
			{ url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
		],
		apple: "/apple-touch-icon.png",
	},
	manifest: "/site.webmanifest",
	openGraph: {
		type: "profile",
		url: SITE_URL,
		title,
		description,
		images: [
			{
				url: "/social.png",
				width: 1200,
				height: 630,
				alt: "Luong Phung, AI and full-stack engineer",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/social.png"],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: This is a static, first-party script. */}
				<script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
			</head>
			<body>{children}</body>
		</html>
	);
}
