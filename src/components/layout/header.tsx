"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BLOG_URL } from "@/data/site";

const NAV_ITEMS: {
	label: string;
	href: string;
	external?: boolean;
}[] = [
	{ label: "About", href: "#about" },
	{ label: "Skills", href: "#skills" },
	{ label: "XP", href: "#experience" },
	{ label: "Edu", href: "#education" },
	{ label: "Contact", href: "#contact" },
	{ label: "Blog", href: BLOG_URL, external: true },
];

export function Header() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
			<nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
				<a
					href="#top"
					className="font-pixel text-xs text-pixel-orange hover:text-pixel-yellow transition-colors"
				>
					{"<NIKO/>"}
				</a>

				{/* Desktop nav */}
				<div className="hidden sm:flex items-center gap-1">
					{NAV_ITEMS.map((item) => (
						<Button key={item.href} variant="ghost" size="sm" asChild>
							<a
								href={item.href}
								className="font-pixel text-[8px] text-muted-foreground hover:text-pixel-teal"
								{...(item.external
									? { target: "_blank", rel: "noopener noreferrer" }
									: {})}
							>
								{item.label}
							</a>
						</Button>
					))}
				</div>

				{/* Mobile hamburger */}
				<button
					type="button"
					className="sm:hidden font-pixel text-xs text-muted-foreground hover:text-pixel-teal"
					aria-label="Toggle navigation"
					aria-expanded={menuOpen}
					aria-controls="mobile-navigation"
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? "[X]" : "[=]"}
				</button>
			</nav>

			{/* Mobile menu */}
			<div
				id="mobile-navigation"
				hidden={!menuOpen}
				className="sm:hidden border-t border-border bg-card px-4 py-3"
			>
				{NAV_ITEMS.map((item) => (
					<a
						key={item.href}
						href={item.href}
						className="block font-pixel text-[8px] text-muted-foreground hover:text-pixel-teal py-2"
						onClick={() => setMenuOpen(false)}
						{...(item.external
							? { target: "_blank", rel: "noopener noreferrer" }
							: {})}
					>
						{`> ${item.label}`}
					</a>
				))}
			</div>
		</header>
	);
}
