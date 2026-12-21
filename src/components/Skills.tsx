const groups = [
	{
		name: "Backend & APIs",
		skills: [
			"Java",
			"Spring Boot",
			"Kafka",
			"Microservices",
			"Python",
			"FastAPI",
		],
	},
	{
		name: "Frontend",
		skills: ["TypeScript", "React", "Next.js", "SvelteKit", "shadcn-ui"],
	},
	{
		name: "Infrastructure & tooling",
		skills: ["Docker", "CI/CD", "Linux", "Grafana", "Prometheus", "AWS"],
	},
	{
		name: "API design & security",
		skills: ["REST APIs", "OAuth2", "JWT", "API Gateway", "OpenAPI"],
	},
];

export default function Skills() {
	return (
		<section
			id="skills"
			className="portfolio-section skills-section"
			aria-labelledby="skills-heading"
		>
			<div className="section-heading section-heading-stacked">
				<h2 id="skills-heading">
					Skills &amp; technologies<span className="accent-text">.</span>
				</h2>
			</div>
			<div className="skills-grid">
				{groups.map(({ name, skills }) => (
					<div className="skill-group" key={name}>
						<h3>{name}</h3>
						<ul className="skill-tags">
							{skills.map((skill) => (
								<li key={skill}>{skill}</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}
