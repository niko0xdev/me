"use client";

import { ChevronDown } from "lucide-react";
import { Terminal } from "@/components/pixel/terminal";
import { Button } from "@/components/ui/button";
import { RESUME } from "@/data/resume";

export function Hero() {
	return (
		<section className="relative min-h-screen flex items-center justify-center scanlines overflow-hidden">
			{/* Background grid */}
			<div
				className="absolute inset-0 opacity-[0.03]"
				style={{
					backgroundImage:
						"radial-gradient(circle, #e6edf3 1px, transparent 1px)",
					backgroundSize: "24px 24px",
				}}
			/>

			<div className="relative z-10 mx-auto max-w-5xl px-4 py-24 w-full">
				<div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
					{/* Text side */}
					<div className="text-center lg:text-left">
						<p className="font-pixel text-[10px] text-pixel-teal mb-4 tracking-wider">
							HELLO WORLD, I AM
						</p>
						<h1 className="font-pixel text-2xl sm:text-3xl text-foreground pixel-text-shadow mb-3 leading-relaxed">
							{RESUME.name}
						</h1>
						<p className="font-pixel text-xs text-pixel-orange mb-2">
							({RESUME.nickname})
						</p>
						<p className="font-pixel text-[10px] text-muted-foreground mb-8 leading-relaxed">
							{RESUME.title}
							<br />
							{RESUME.subtitle}
						</p>

						{/* Stats */}
						<div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
							{RESUME.stats.map((stat) => (
								<div
									key={stat.label}
									className="pixel-border bg-card px-4 py-3 text-center"
								>
									<div className="font-pixel text-sm text-pixel-green">
										{stat.value}
									</div>
									<div className="font-pixel text-[7px] text-muted-foreground mt-1">
										{stat.label}
									</div>
								</div>
							))}
						</div>

						<div className="flex gap-3 justify-center lg:justify-start">
							<Button asChild>
								<a href="#experience" className="font-pixel text-[8px]">
									View My Quests
								</a>
							</Button>
							<Button variant="outline" asChild>
								<a href="#contact" className="font-pixel text-[8px]">
									Contact Me
								</a>
							</Button>
						</div>
					</div>

					{/* Terminal side */}
					<div className="flex justify-center lg:justify-end">
						<Terminal />
					</div>
				</div>

				{/* Scroll indicator */}
				<div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
					<span className="font-pixel text-[7px] text-muted-foreground">
						SCROLL
					</span>
					<ChevronDown className="size-4 text-muted-foreground animate-bounce" />
				</div>
			</div>
		</section>
	);
}
