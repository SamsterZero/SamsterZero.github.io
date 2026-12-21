import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
	{
		title: "Atlassify",
		category: "Geospatial application",
		description:
			"A high-performance map dashboard built with MapLibre GL and Next.js.",
		image: "/Atlasify.png",
		href: "https://samsterzero.github.io/maps/",
		stack: ["Next.js", "TypeScript", "MapLibre"],
		theme: "atlas",
	},
	{
		title: "Mail0",
		category: "Email infrastructure",
		description:
			"Transactional email infrastructure for OTP verification, password recovery, welcome emails, and messaging workflows.",
		image: "/Mail0.png",
		href: "https://github.com/SamsterZero/MailZero",
		stack: ["Spring Boot", "PostgreSQL", "JWT", "REST APIs"],
		theme: "mail",
	},
	{
		title: "Granthalay",
		category: "Reading experience",
		description:
			"A browser-based ebook reader with chapter navigation, saved reading progress, and customizable typography.",
		image: "/Granthalay.png",
		href: "https://samsterzero.github.io/Granthalay/",
		stack: ["SvelteKit", "TypeScript", "EPUB.js"],
		theme: "reader",
	},
];

export default function Projects() {
	return (
		<section
			id="projects"
			className="portfolio-section"
			aria-labelledby="projects-heading"
		>
			<div className="section-heading">
				<h2 id="projects-heading">
					Selected work<span className="accent-text">.</span>
				</h2>
				<p>Products, platforms, and developer tools I’ve designed and built.</p>
			</div>
			<div className="project-grid">
				{projects.map((project) => (
					<article className="project-card" key={project.title}>
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Open ${project.title} (opens in a new tab)`}
							className="project-link"
						>
							<div className={`project-art project-art-${project.theme}`}>
								<Image src={project.image} alt="" width={256} height={256} />
								<span className="project-arrow">
									<ArrowUpRight size={21} aria-hidden="true" />
								</span>
							</div>
							<div className="project-content">
								<p className="project-category">{project.category}</p>
								<h3>{project.title}</h3>
								<p className="project-description">{project.description}</p>
								<ul className="tech-tags" aria-label="Technologies">
									{project.stack.map((tech) => (
										<li key={tech}>{tech}</li>
									))}
								</ul>
							</div>
						</a>
					</article>
				))}
			</div>
		</section>
	);
}
