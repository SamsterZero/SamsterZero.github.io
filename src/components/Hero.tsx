import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-heading">
			<div className="hero-copy">
				<p className="eyebrow">
					<span className="accent-mark" /> Full-stack engineer
				</p>
				<h1 id="hero-heading">
					Building systems
					<br className="hero-break" /> that <em>scale.</em>
				</h1>
				<p className="hero-intro">
					I’m Vinay Mhatre. I design and build scalable backend systems,
					cloud-native applications, and modern web experiences.
				</p>
				<div className="hero-actions">
					<a className="action action-primary" href="#projects">
						Explore my work <ArrowRight size={19} aria-hidden="true" />
					</a>
					<a className="action action-secondary" href="#contact">
						Get in touch <ArrowUpRight size={18} aria-hidden="true" />
					</a>
				</div>
			</div>
			<div className="hero-profile">
				<div className="profile-art">
					<div className="profile-orbit profile-orbit-outer" />
					<div className="profile-orbit profile-orbit-inner" />
					<Image
						src="/icon.svg"
						alt=""
						width={220}
						height={220}
						priority
						className="profile-mark"
					/>
					<span className="profile-handle">@SamsterZero</span>
				</div>
				<div className="profile-details">
					<span className="eyebrow">Core stack</span>
					<ul aria-label="Core technology stack">
						{["Spring Boot", "FastAPI", "Kafka", "React", "Next.js", "AWS"].map(
							(tech) => (
								<li key={tech}>{tech}</li>
							),
						)}
					</ul>
				</div>
			</div>
		</section>
	);
}
