import { RESUME } from "@/data/resume";
import { BLOG_URL } from "@/data/site";

export function Footer() {
	const { contact } = RESUME;
	return (
		<footer id="contact" tabIndex={-1} className="site-footer">
			<div className="wrap">
				<div className="section-grid">
					<h2>Contact</h2>
					<div>
						<a className="email-link" href={`mailto:${contact.email}`}>
							{contact.email}
						</a>
						<p className="muted">{contact.location}</p>
						<ul className="contact-links">
							<li>
								<a href={`https://github.com/${contact.github}`}>GitHub</a>
							</li>
							<li>
								<a href={`https://www.linkedin.com/in/${contact.linkedin}/`}>
									LinkedIn
								</a>
							</li>
							<li>
								<a href={BLOG_URL}>Blog</a>
							</li>
						</ul>
					</div>
				</div>
				<p className="copyright">
					© {new Date().getFullYear()} {RESUME.name}
				</p>
			</div>
		</footer>
	);
}
