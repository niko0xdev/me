import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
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
			{ url: "/favicon.svg", type: "image/svg+xml" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
		],
		apple: "/apple-touch-icon.png",
	},
	manifest: "/site.webmanifest",
	openGraph: {
		type: "profile",
		title,
		description,
		images: [
			{
				url: "/android-chrome-512x512.png",
				width: 512,
				height: 512,
				alt: "Niko's pixel-art logo",
			},
		],
	},
	twitter: {
		card: "summary",
		title,
		description,
		images: ["/android-chrome-512x512.png"],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="font-mono antialiased">{children}</body>
		</html>
	);
}
