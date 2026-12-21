"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Building2, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const organizations = [
	{
		name: "Isopleth Labs",
		subtitle: "Geospatial intelligence",
		href: "https://github.com/Isopleth-Labs",
	},
	{
		name: "Mysterious Zero",
		subtitle: "Engineering collective",
		href: "https://github.com/MysteriousZero",
	},
	{
		name: "EpicGames",
		subtitle: "Game engine & tooling",
		href: "https://github.com/EpicGames",
	},
];

const techStack = [
	"Spring Boot",
	"FastAPI",
	"Kafka",
	"React",
	"Next.js",
	"AWS",
];

const ASCII_TRAIL = [".", ":", "-", "=", "+"];

function AsciiScramble({
	text,
	reducedMotion,
	delayMs = 0,
}: {
	text: string;
	reducedMotion: boolean;
	delayMs?: number;
}) {
	const [display, setDisplay] = useState(text);

	useEffect(() => {
		if (reducedMotion) {
			setDisplay(text);
			return;
		}

		let cursor = 0;
		let intervalId: number | undefined;

		// Start with subtle dots before sweeping left-to-right
		setDisplay(
			text
				.split("")
				.map((c) => (c === " " || c === "." ? c : "·"))
				.join(""),
		);

		const timeoutId = window.setTimeout(() => {
			intervalId = window.setInterval(() => {
				cursor += 1;

				const next = text
					.split("")
					.map((char, idx) => {
						if (char === " " || char === ".") return char;
						if (idx < cursor - ASCII_TRAIL.length) return char;
						if (idx < cursor) {
							const trailIdx = cursor - idx - 1;
							return ASCII_TRAIL[
								Math.min(ASCII_TRAIL.length - 1, Math.max(0, trailIdx))
							];
						}
						return "·";
					})
					.join("");

				setDisplay(next);

				if (cursor >= text.length + ASCII_TRAIL.length) {
					if (intervalId !== undefined) window.clearInterval(intervalId);
					setDisplay(text);
				}
			}, 26);
		}, delayMs);

		return () => {
			window.clearTimeout(timeoutId);
			if (intervalId !== undefined) window.clearInterval(intervalId);
		};
	}, [text, reducedMotion, delayMs]);

	return (
		<>
			<span className="sr-only">{text}</span>
			<span aria-hidden="true">{display}</span>
		</>
	);
}

export default function Hero() {
	const shouldReduceMotion = useReducedMotion();

	const fadeUp = (delay: number) =>
		shouldReduceMotion
			? {
					initial: { opacity: 0 },
					animate: { opacity: 1 },
					transition: { duration: 0.2 },
				}
			: {
					initial: { opacity: 0, y: 14 },
					animate: { opacity: 1, y: 0 },
					transition: { duration: 0.45, delay, ease: "easeOut" as const },
				};

	return (
		<header className="relative flex min-h-[100svh] items-center overflow-hidden px-6 py-20 lg:min-h-[80svh] lg:py-24">
			{/* Subtle radial depth over grid */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_45%,rgba(255,255,255,0.06),transparent_70%)]"
			/>

			<div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.35fr_0.95fr] lg:gap-12">
				{/* Left: Primary Hero Copy & CTAs */}
				<div className="flex flex-col items-center text-center lg:items-start lg:text-left">
					<motion.div
						{...fadeUp(0)}
						className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-zinc-300 backdrop-blur-sm"
					>
						<span>Vinay Mhatre</span>
						<span aria-hidden="true" className="text-zinc-600">
							/
						</span>
						<span className="text-zinc-400">Full Stack Engineer</span>
					</motion.div>

					<motion.h1
						{...fadeUp(0.08)}
						className="mb-5 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl"
					>
						<AsciiScramble
							text="Building scalable systems"
							reducedMotion={Boolean(shouldReduceMotion)}
							delayMs={80}
						/>
						<span className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
							<AsciiScramble
								text="and modern web experiences."
								reducedMotion={Boolean(shouldReduceMotion)}
								delayMs={260}
							/>
						</span>
					</motion.h1>

					<motion.p
						{...fadeUp(0.16)}
						className="mb-8 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
					>
						I design and build high-performance applications using Spring Boot,
						FastAPI, Kafka, React, Next.js, and cloud-native architectures.
					</motion.p>

					<motion.div
						{...fadeUp(0.24)}
						className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
					>
						<a
							href="#projects"
							className="group inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-black transition-all duration-200 ease-out hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98] sm:w-auto"
						>
							View Projects
							<ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
						</a>

						<a
							href="#contact"
							className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900/40 px-6 py-3 font-semibold text-zinc-100 backdrop-blur-sm transition-all duration-200 ease-out hover:border-zinc-500 hover:bg-zinc-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98] sm:w-auto"
						>
							<Mail className="mr-2 h-4 w-4 text-zinc-400" />
							Contact Me
						</a>
					</motion.div>
				</div>

				{/* Right: Organizations & Core Stack (boxless editorial) */}
				<motion.aside
					{...fadeUp(0.28)}
					aria-label="Organizations and core stack"
					className="w-full text-left lg:border-l lg:border-zinc-800/70 lg:pl-10"
				>
					<div>
						<p className="mb-3 text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
							Current Organizations
						</p>
						<div className="divide-y divide-zinc-800/60">
							{organizations.map((org) => (
								<a
									key={org.name}
									href={org.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex cursor-pointer items-center justify-between py-3 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
								>
									<div className="flex items-baseline gap-3">
										<Building2 className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-zinc-500 transition-colors duration-200 group-hover:text-white" />
										<div>
											<span className="text-sm font-medium text-zinc-200 transition-colors duration-200 group-hover:text-white">
												{org.name}
											</span>
											<span className="ml-2.5 text-xs text-zinc-500">
												{org.subtitle}
											</span>
										</div>
									</div>
									<ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
								</a>
							))}
						</div>
					</div>

					<div className="mt-8">
						<p className="mb-3 text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
							Core Stack
						</p>
						<div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-zinc-400">
							{techStack.map((tech, index) => (
								<span key={tech} className="inline-flex items-center gap-3">
									<span>{tech}</span>
									{index < techStack.length - 1 && (
										<span aria-hidden="true" className="text-zinc-700">
											•
										</span>
									)}
								</span>
							))}
						</div>
					</div>
				</motion.aside>
			</div>
		</header>
	);
}
