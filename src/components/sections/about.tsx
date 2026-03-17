import { SectionTitle } from "@/components/pixel/section-title";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { RESUME } from "@/data/resume";

const STRENGTHS = [
	"AI/LLM Integration",
	"Fullstack Engineering",
	"Backend/Microservices",
	"Data Engineering",
	"Distributed Systems",
	"Cloud Architecture",
	"DevOps/MLOps",
	"Observability",
	"High-scale System Design",
];

export function About() {
	return (
		<section id="about" className="py-20">
			<div className="mx-auto max-w-5xl px-4">
				<SectionTitle title="About" subtitle="// who am i?" />

				<Card className="pixel-border">
					<CardContent className="space-y-6">
						<p className="font-mono text-sm text-foreground leading-relaxed">
							{RESUME.summary}
						</p>

						<div>
							<p className="font-pixel text-[8px] text-pixel-teal mb-3">
								STRENGTHS:
							</p>
							<div className="flex flex-wrap gap-2">
								{STRENGTHS.map((s) => (
									<Badge
										key={s}
										variant="secondary"
										className="font-mono text-xs"
									>
										{s}
									</Badge>
								))}
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</section>
	);
}
