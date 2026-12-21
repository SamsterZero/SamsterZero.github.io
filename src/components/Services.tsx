import { Cloud, Code, Server, Shield } from "lucide-react";

const services = [
	{
		title: "Backend systems",
		description:
			"Scalable backend architectures, APIs, and distributed systems designed around real-world traffic and business requirements.",
		icon: Server,
	},
	{
		title: "Web applications",
		description:
			"Responsive, performant web experiences built with modern frameworks, accessibility, and clean user interfaces.",
		icon: Code,
	},
	{
		title: "Cloud infrastructure",
		description:
			"Containerized and cloud-native deployment workflows with monitoring and observability built in.",
		icon: Cloud,
	},
	{
		title: "Platform security",
		description:
			"Authentication, authorization, API protection, and secure development practices across the application stack.",
		icon: Shield,
	},
];

export default function Services() {
	return (
		<section
			id="services"
			className="portfolio-section"
			aria-labelledby="services-heading"
		>
			<div className="section-heading">
				<h2 id="services-heading">
					Areas of expertise<span className="accent-text">.</span>
				</h2>
				<p>Building reliable software across the application stack.</p>
			</div>
			<div className="expertise-grid">
				{services.map(({ title, description, icon: Icon }) => (
					<article className="expertise-card" key={title}>
						<div className="expertise-icon">
							<Icon size={23} strokeWidth={1.7} aria-hidden="true" />
						</div>
						<h3>{title}</h3>
						<p>{description}</p>
					</article>
				))}
			</div>
		</section>
	);
}
