import { SectionTitle } from "@/components/pixel/section-title";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RESUME } from "@/data/resume";

export function Experience() {
	return (
		<section id="experience" className="py-20">
			<div className="mx-auto max-w-5xl px-4">
				<SectionTitle title="Experience" subtitle="// quest log" />

				<div className="relative">
					{/* Timeline line */}
					<div className="absolute left-[7px] top-0 bottom-0 w-0.5 bg-border hidden sm:block" />

					<div className="space-y-6">
						{RESUME.experience.map((exp) => (
							<div key={exp.company} className="relative sm:pl-10">
								{/* Timeline dot */}
								<div className="absolute left-0 top-6 hidden sm:block">
									<div className="size-4 bg-pixel-orange border-2 border-background" />
								</div>

								<Card className="pixel-border">
									<CardHeader>
										<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
											<CardTitle className="font-pixel text-[10px] text-pixel-teal leading-relaxed">
												{exp.company}
											</CardTitle>
											<Badge
												variant="outline"
												className="font-mono text-[10px] w-fit border-pixel-orange/30 text-pixel-orange"
											>
												{exp.period}
											</Badge>
										</div>
										<p className="font-mono text-xs text-muted-foreground">
											{exp.role}
										</p>
									</CardHeader>
									<CardContent>
										<ul className="space-y-2">
											{exp.highlights.map((highlight) => (
												<li
													key={highlight}
													className="flex gap-2 text-xs font-mono text-foreground/80 leading-relaxed"
												>
													<span className="text-pixel-green shrink-0 mt-0.5">
														&gt;
													</span>
													{highlight}
												</li>
											))}
										</ul>
									</CardContent>
								</Card>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
