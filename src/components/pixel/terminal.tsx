"use client";

import { useTypingEffect } from "@/hooks/use-typing-effect";

const TERMINAL_LINES = [
	{ text: "$ whoami", isCommand: true, delay: 800 },
	{ text: "Luong Phung (Niko)", isCommand: false },
	{ text: "$ cat role.txt", isCommand: true, delay: 600 },
	{ text: "AI & Fullstack Engineer | Technical Lead", isCommand: false },
	{ text: "$ uptime", isCommand: true, delay: 600 },
	{ text: "11+ years in production", isCommand: false },
	{ text: "$ cat stack.txt", isCommand: true, delay: 600 },
	{
		text: "Go | Python | Node.js | Next.js | LLMs | K8s",
		isCommand: false,
	},
	{ text: "$ echo $STATUS", isCommand: true, delay: 600 },
	{ text: "Ready for new quests_", isCommand: false },
];

export function Terminal() {
	const { displayedLines, isComplete } = useTypingEffect(TERMINAL_LINES);

	return (
		<div className="pixel-border bg-card w-full max-w-xl">
			{/* Title bar */}
			<div className="flex items-center gap-2 border-b border-border px-4 py-2">
				<div className="size-3 bg-pixel-red" />
				<div className="size-3 bg-pixel-yellow" />
				<div className="size-3 bg-pixel-green" />
				<span className="ml-2 font-pixel text-[8px] text-muted-foreground">
					niko@dev:~
				</span>
			</div>

			{/* Terminal body */}
			<div className="p-4 font-mono text-sm leading-relaxed min-h-[280px]">
				{displayedLines.map((line) => (
					<div
						key={line.text}
						className={
							line.isCommand ? "text-pixel-green" : "text-muted-foreground"
						}
					>
						{line.text}
					</div>
				))}
				{!isComplete && (
					<span className="inline-block size-2.5 translate-y-0.5 bg-pixel-green animate-blink" />
				)}
			</div>
		</div>
	);
}
