"use client";

import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const links = [
	{
		label: "GitHub",
		href: "https://github.com/SamsterZero",
		icon: FaGithub,
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/vinay-mhatre-401595206",
		icon: FaLinkedin,
	},
];

export default function Contact() {
	return (
		<section id="contact" className="py-20 md:py-32">
			<div className="mx-auto max-w-3xl text-center">
				<p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
					Contact
				</p>

				<h2 className="text-3xl font-bold text-white md:text-5xl">
					Let's Build Something Great
				</h2>

				<p className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 md:mt-6 md:text-lg">
					I'm always interested in discussing software engineering, backend
					architecture, distributed systems, and new opportunities.
				</p>

				{/* Primary CTA */}
				<div className="mt-8 md:mt-10">
					<a
						href="mailto:vinaymhatre@gmail.com"
						className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98] sm:w-auto"
					>
						<Mail size={18} />
						Get In Touch
						<ArrowRight size={18} />
					</a>
				</div>

				{/* Boxless social links */}
				<div className="mt-10 flex items-center justify-center gap-8 border-t border-zinc-800/60 pt-8">
					{links.map((link) => {
						const Icon = link.icon;

						return (
							<a
								key={link.label}
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
							>
								<Icon
									size={16}
									className="text-zinc-500 transition-colors duration-200 group-hover:text-white"
								/>
								<span>{link.label}</span>
							</a>
						);
					})}
				</div>
			</div>
		</section>
	);
}
