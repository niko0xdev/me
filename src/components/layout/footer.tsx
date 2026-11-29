import { Github, Linkedin, Mail, MapPin, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RESUME } from "@/data/resume";
import { BLOG_URL } from "@/data/site";

export function Footer() {
	return (
		<footer id="contact" className="border-t border-border py-16">
			<div className="mx-auto max-w-5xl px-4">
				<h2 className="font-pixel text-lg text-pixel-orange pixel-text-shadow mb-8 text-center">
					<span className="text-pixel-teal">&gt;&gt;&gt;</span> Contact
				</h2>

				<div className="flex flex-wrap items-center justify-center gap-4 mb-8">
					<Button variant="outline" size="sm" asChild>
						<a
							href={`mailto:${RESUME.contact.email}`}
							className="pixel-border font-mono text-xs"
						>
							<Mail className="size-4" />
							{RESUME.contact.email}
						</a>
					</Button>
					<Button variant="outline" size="sm" asChild>
						<a
							href={`https://linkedin.com/in/${RESUME.contact.linkedin}`}
							target="_blank"
							rel="noopener noreferrer"
							className="pixel-border font-mono text-xs"
						>
							<Linkedin className="size-4" />
							LinkedIn
						</a>
					</Button>
					<Button variant="outline" size="sm" asChild>
						<a
							href={`https://github.com/${RESUME.contact.github}`}
							target="_blank"
							rel="noopener noreferrer"
							className="pixel-border font-mono text-xs"
						>
							<Github className="size-4" />
							GitHub
						</a>
					</Button>
					<Button variant="outline" size="sm" asChild>
						<a
							href={BLOG_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="pixel-border font-mono text-xs"
						>
							<PenLine className="size-4" />
							Blog
						</a>
					</Button>
				</div>

				<div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-6">
					<MapPin className="size-3" />
					<span className="font-mono">{RESUME.contact.location}</span>
				</div>

				<Separator className="mb-6" />

				<p className="text-center font-pixel text-[8px] text-muted-foreground">
					&copy; 2026 {RESUME.name}.
				</p>
			</div>
		</footer>
	);
}
