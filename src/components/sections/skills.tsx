import { SectionTitle } from "@/components/pixel/section-title";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RESUME } from "@/data/resume";
import { cn } from "@/lib/utils";

const COLOR_MAP = {
	orange: "bg-pixel-orange",
	teal: "bg-pixel-teal",
	purple: "bg-pixel-purple",
	green: "bg-pixel-green",
	yellow: "bg-pixel-yellow",
} as const;

const BADGE_COLOR_MAP = {
	orange: "border-pixel-orange/30 bg-pixel-orange/10 text-pixel-orange",
	teal: "border-pixel-teal/30 bg-pixel-teal/10 text-pixel-teal",
	purple: "border-pixel-purple/30 bg-pixel-purple/10 text-pixel-purple",
	green: "border-pixel-green/30 bg-pixel-green/10 text-pixel-green",
	yellow: "border-pixel-yellow/30 bg-pixel-yellow/10 text-pixel-yellow",
} as const;

export function Skills() {
	return (
		<section id="skills" className="py-20">
			<div className="mx-auto max-w-5xl px-4">
				<SectionTitle title="Skills" subtitle="// skill tree unlocked" />

				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{RESUME.skillCategories.map((category) => (
						<Card key={category.title} className="pixel-border">
							<CardHeader className="pb-3">
								<CardTitle className="flex items-center gap-2">
									<div className={cn("size-3", COLOR_MAP[category.color])} />
									<span className="font-pixel text-[10px] text-foreground">
										{category.title}
									</span>
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex flex-wrap gap-2">
									{category.skills.map((skill) => (
										<Badge
											key={skill}
											variant="outline"
											className={cn(
												"font-mono text-xs",
												BADGE_COLOR_MAP[category.color],
											)}
										>
											{skill}
										</Badge>
									))}
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
