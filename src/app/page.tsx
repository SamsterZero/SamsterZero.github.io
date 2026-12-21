import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

const navigation = [
	{ label: "Work", href: "#projects" },
	{ label: "Skills", href: "#skills" },
	{ label: "Expertise", href: "#services" },
	{ label: "Contact", href: "#contact" },
];

export default function Home() {
	return (
		<div className="portfolio" id="top">
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>
			<header className="site-header">
				<div className="site-container header-inner">
					<a className="brand" href="#top">
						<Image src="/icon.svg" alt="" width={38} height={38} />
						<span>
							Vinay Mhatre<span className="brand-dot">.</span>
						</span>
					</a>
					<nav className="site-nav" aria-label="Main navigation">
						{navigation.map(({ label, href }) => (
							<a href={href} key={href}>
								{label}
							</a>
						))}
					</nav>
					<a
						className="header-github"
						href="https://github.com/SamsterZero"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub <ArrowUpRight size={16} aria-hidden="true" />
					</a>
				</div>
			</header>

			<main id="main-content" className="site-container" tabIndex={-1}>
				<Hero />
				<Projects />
				<Skills />
				<Services />
				<Contact />
			</main>

			<Footer />
		</div>
	);
}
