import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RESUME } from "@/data/resume";
import { BLOG_URL, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
	alternates: { canonical: "/" },
};

const profile = `${SITE_URL}/#person`;
const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			name: "0xNiko",
			url: `${SITE_URL}/`,
		},
		{
			"@type": "ProfilePage",
			"@id": `${SITE_URL}/#profile`,
			url: `${SITE_URL}/`,
			mainEntity: { "@id": profile },
		},
		{
			"@type": "Person",
			"@id": profile,
			name: RESUME.name,
			alternateName: RESUME.nickname,
			url: `${SITE_URL}/`,
			image: `${SITE_URL}/luong-phung.webp`,
			jobTitle: RESUME.title,
			sameAs: [
				`https://github.com/${RESUME.contact.github}`,
				`https://www.linkedin.com/in/${RESUME.contact.linkedin}/`,
			],
		},
	],
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: The first-party profile is serialised and escaped below.
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
				}}
			/>
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>
			<Header />
			<main id="main-content" tabIndex={-1} className="wrap">
				<section id="top" className="hero" aria-labelledby="name">
					<div>
						<h1 id="name">
							{RESUME.name}
							<span> (Niko)</span>
						</h1>
						<p className="role">AI &amp; Full-Stack Engineer</p>
						<p className="hero-detail">
							{RESUME.subtitle} <span aria-hidden="true">/</span>{" "}
							{RESUME.contact.location}
						</p>
						<div className="hero-actions">
							<a className="action primary" href="#experience">
								View experience
							</a>
							<a className="action" href={BLOG_URL}>
								Read the blog
							</a>
							<a className="action quiet" href="#contact">
								Contact
							</a>
						</div>
					</div>
					<Image
						className="portrait"
						src="/luong-phung.webp"
						alt=""
						width={320}
						height={320}
					/>
				</section>
				<section id="about" tabIndex={-1} className="section-grid">
					<h2>About</h2>
					<p className="intro">{RESUME.summary}</p>
				</section>
				<section id="skills" tabIndex={-1} className="section-grid">
					<h2>Skills</h2>
					<dl className="skill-list">
						{RESUME.skillCategories.map(({ title, skills }) => (
							<div key={title}>
								<dt>{title}</dt>
								<dd>{skills.join(", ")}</dd>
							</div>
						))}
					</dl>
				</section>
				<section id="experience" tabIndex={-1} className="section-grid">
					<h2>Experience</h2>
					<ol className="timeline">
						{RESUME.experience.map(({ company, role, period, highlights }) => (
							<li key={company}>
								<p className="period">{period.replace(" - ", " – ")}</p>
								<h3>{company}</h3>
								<p className="job-title">{role.replace(" - ", " · ")}</p>
								<ul>
									{highlights.map((highlight) => (
										<li key={highlight}>{highlight}</li>
									))}
								</ul>
							</li>
						))}
					</ol>
				</section>
				<section id="education" tabIndex={-1} className="section-grid">
					<h2>Education</h2>
					<div className="education-list">
						{RESUME.education.map(({ institution, degree, period }) => (
							<div key={institution}>
								<h3>{degree}</h3>
								<p>{institution}</p>
								<p className="period">{period.replace(" - ", " – ")}</p>
							</div>
						))}
						<div>
							<h3>Certifications</h3>
							{RESUME.certifications.map(({ name, year }) => (
								<p key={name}>
									{name} <span className="period">· {year}</span>
								</p>
							))}
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
