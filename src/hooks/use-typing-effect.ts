"use client";

import { useCallback, useEffect, useState } from "react";

interface TypingLine {
	text: string;
	isCommand: boolean;
	delay?: number;
}

interface TypingState {
	displayedLines: { text: string; isCommand: boolean }[];
	isComplete: boolean;
}

export function useTypingEffect(
	lines: TypingLine[],
	typingSpeed = 40,
): TypingState {
	const [displayedLines, setDisplayedLines] = useState<
		{ text: string; isCommand: boolean }[]
	>([]);
	const [lineIndex, setLineIndex] = useState(0);
	const [charIndex, setCharIndex] = useState(0);
	const [isComplete, setIsComplete] = useState(false);

	const currentLine = lines[lineIndex];

	const advanceLine = useCallback(() => {
		setLineIndex((prev) => prev + 1);
		setCharIndex(0);
	}, []);

	useEffect(() => {
		if (!currentLine || isComplete) return;

		if (currentLine.isCommand) {
			// Type out command character by character
			if (charIndex <= currentLine.text.length) {
				const timeout = setTimeout(
					() => {
						const partial = currentLine.text.slice(0, charIndex);
						setDisplayedLines((prev) => {
							const next = [...prev];
							if (next.length === lineIndex) {
								next.push({
									text: partial,
									isCommand: true,
								});
							} else {
								next[lineIndex] = {
									text: partial,
									isCommand: true,
								};
							}
							return next;
						});

						if (charIndex === currentLine.text.length) {
							setTimeout(advanceLine, 300);
						} else {
							setCharIndex((prev) => prev + 1);
						}
					},
					charIndex === 0 ? (currentLine.delay ?? 500) : typingSpeed,
				);
				return () => clearTimeout(timeout);
			}
		} else {
			// Output lines appear instantly after a brief pause
			const timeout = setTimeout(() => {
				setDisplayedLines((prev) => [
					...prev,
					{ text: currentLine.text, isCommand: false },
				]);
				advanceLine();
			}, 150);
			return () => clearTimeout(timeout);
		}
	}, [currentLine, charIndex, lineIndex, isComplete, typingSpeed, advanceLine]);

	useEffect(() => {
		if (lineIndex >= lines.length && !isComplete) {
			setIsComplete(true);
		}
	}, [lineIndex, lines.length, isComplete]);

	return { displayedLines, isComplete };
}
