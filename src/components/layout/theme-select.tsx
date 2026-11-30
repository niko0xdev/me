"use client";

import { useEffect, useState } from "react";
import { readSharedTheme, saveTheme, type Theme } from "@/styles/theme";

export function ThemeSelect() {
	const [choice, setChoice] = useState<Theme>("system");

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const root = document.documentElement;
		const sync = () => {
			const current = readSharedTheme() || root.dataset.themeChoice;
			const next =
				current === "light" || current === "dark" ? current : "system";
			root.dataset.themeChoice = next;
			root.dataset.theme =
				next === "system" ? (media.matches ? "dark" : "light") : next;
			setChoice(next);
		};
		sync();
		media.addEventListener("change", sync);
		window.addEventListener("pageshow", sync);
		window.addEventListener("focus", sync);
		return () => {
			media.removeEventListener("change", sync);
			window.removeEventListener("pageshow", sync);
			window.removeEventListener("focus", sync);
		};
	}, []);

	return (
		<select
			className="nk-theme"
			aria-label="Colour theme"
			value={choice}
			onChange={(event) => {
				const next = event.currentTarget.value as Theme;
				const root = document.documentElement;
				saveTheme(next);
				root.dataset.themeChoice = next;
				root.dataset.theme =
					next === "system"
						? window.matchMedia("(prefers-color-scheme: dark)").matches
							? "dark"
							: "light"
						: next;
				setChoice(next);
			}}
		>
			<option value="system">System</option>
			<option value="light">Light</option>
			<option value="dark">Dark</option>
		</select>
	);
}
