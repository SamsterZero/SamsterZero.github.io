import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const links = [
	{ label: "GitHub", href: "https://github.com/SamsterZero", icon: FaGithub },
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/vinay-mhatre-401595206",
		icon: FaLinkedin,
	},
];

export default function Contact() {
	return (
		<section
			id="contact"
			className="portfolio-section contact-section"
			aria-labelledby="contact-heading"
		>
			<div className="contact-panel">
				<div className="contact-copy">
					<p className="eyebrow">
						<span className="accent-mark" /> Get in touch
					</p>
					<h2 id="contact-heading">
						Let’s build something <em>great.</em>
					</h2>
					<p>
						I’m always interested in discussing software engineering,
						distributed systems, backend architecture, and new opportunities.
					</p>
				</div>
				<div className="contact-links">
					<a
						className="action action-primary contact-email"
						href="mailto:vinaymhatre@gmail.com"
					>
						<Mail size={20} aria-hidden="true" />
						<span>Send me an email</span>
						<ArrowUpRight size={19} aria-hidden="true" />
					</a>
					<div className="social-links">
						{links.map(({ label, href, icon: Icon }) => (
							<a
								className="action action-secondary"
								href={href}
								key={label}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Icon size={18} aria-hidden="true" />
								{label}
								<ArrowUpRight size={15} aria-hidden="true" />
							</a>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
