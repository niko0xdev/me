"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeSelect } from "@/components/layout/theme-select";
import { BLOG_URL } from "@/data/site";

const sections = [
	["about", "About"],
	["skills", "Skills"],
	["experience", "Experience"],
	["education", "Education"],
	["contact", "Contact"],
] as const;

export function Header() {
	const [open, setOpen] = useState(false);
	const [current, setCurrent] = useState<string>();
	const menuButton = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const targets = sections.map(([id]) => document.getElementById(id));
		let frame = 0;
		const update = () => {
			const fromTop = targets.findLast(
				(section) => section && section.getBoundingClientRect().top < 132,
			);
			const atEnd =
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 2;
			setCurrent(atEnd ? "contact" : fromTop?.id);
		};
		const schedule = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
				menuButton.current?.focus();
			}
		};
		window.addEventListener("keydown", closeOnEscape);
		return () => window.removeEventListener("keydown", closeOnEscape);
	}, [open]);

	return (
		<header className="site-header">
			<div className="wrap header-inner">
				<a className="wordmark" href="#top">
					0xNIKO
				</a>
				<nav
					id="site-navigation"
					aria-label="Main navigation"
					data-open={open}
					className="site-nav"
				>
					{sections.map(([id, label]) => (
						<a
							key={id}
							href={`#${id}`}
							aria-current={current === id ? "location" : undefined}
							onClick={() => {
								if (open)
									document.getElementById(id)?.focus({ preventScroll: true });
								setOpen(false);
							}}
						>
							{label}
						</a>
					))}
					<a href={BLOG_URL}>Blog</a>
				</nav>
				<div className="header-actions">
					<ThemeSelect />
					<button
						type="button"
						className="menu-button"
						ref={menuButton}
						aria-expanded={open}
						aria-controls="site-navigation"
						onClick={() => setOpen(!open)}
					>
						Menu
					</button>
				</div>
			</div>
		</header>
	);
}
