import { Award, GraduationCap } from "lucide-react";
import { SectionTitle } from "@/components/pixel/section-title";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RESUME } from "@/data/resume";

export function Education() {
	return (
		<section id="education" className="py-20">
			<div className="mx-auto max-w-5xl px-4">
				<SectionTitle title="Education" subtitle="// knowledge base" />

				<div className="grid gap-4 sm:grid-cols-2">
					{RESUME.education.map((edu) => (
						<Card key={edu.institution} className="pixel-border">
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<GraduationCap className="size-4 text-pixel-purple" />
									<span className="font-pixel text-[9px] text-foreground leading-relaxed">
										{edu.degree}
									</span>
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2">
								<p className="font-mono text-xs text-muted-foreground">
									{edu.institution}
								</p>
								<Badge
									variant="outline"
									className="font-mono text-[10px] border-pixel-purple/30 text-pixel-purple"
								>
									{edu.period}
								</Badge>
							</CardContent>
						</Card>
					))}

					{RESUME.certifications.map((cert) => (
						<Card key={cert.name} className="pixel-border">
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Award className="size-4 text-pixel-yellow" />
									<span className="font-pixel text-[9px] text-foreground leading-relaxed">
										Certification
									</span>
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2">
								<p className="font-mono text-xs text-foreground/80">
									{cert.name}
								</p>
								<Badge
									variant="outline"
									className="font-mono text-[10px] border-pixel-yellow/30 text-pixel-yellow"
								>
									{cert.year}
								</Badge>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
