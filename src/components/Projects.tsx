"use client";

import { ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Badge } from "./ui/badge";

const projects = [
  {
    title: "Atlassify",
    description:
      "A gorgeous, high-performance map dashboard built with MapLibre GL and Next.js.",
    image: "/Atlasify.png",
    href: "https://samsterzero.github.io/maps/",
    stack: ["Next.js", "TypeScript", "MapLibre"],
  },
  {
    title: "Mail0",
    description:
      "Production-ready email infrastructure for OTP verification, password recovery, welcome emails, and transactional messaging workflows.",
    image: "/Mail0.png",
    href: "https://github.com/SamsterZero/MailZero",
    stack: ["Spring Boot", "PostgreSQL", "JWT", "REST APIs"],
  },
  {
    title: "Granthalay",
    description:
      "A browser-based ebook reading experience with chapter navigation, reading progress persistence, and customizable typography.",
    image: "/Granthalay.png",
    href: "https://samsterzero.github.io/Granthalay/",
    stack: ["SvelteKit", "TypeScript", "EPUB.js"],
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(projects[0]);

  return (
    <section id="projects" className="py-20 md:py-32">
      {/* Header */}
      <div className="mb-12 md:mb-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          Portfolio
        </p>

        <h2 className="text-3xl font-bold text-white md:text-5xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
          A selection of products, platforms, and developer tools I've designed
          and built.
        </p>
      </div>

      {/* Layout */}
      <div className="grid gap-8 lg:grid-cols-[2.2fr_1fr]">
        {/* HERO */}
        <a
          href={selected.href}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group overflow-hidden rounded-3xl border border-zinc-800 bg-black"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={selected.image}
                src={selected.image}
                alt={selected.title}
                initial={{ scale: 1.08, opacity: 0 }}
                animate={{ scale: 1.02, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex min-h-[520px] flex-col justify-end p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="max-w-xl"
              >
                <h3 className="text-3xl md:text-5xl font-semibold text-white">
                  {selected.title}
                </h3>

                <p className="mt-4 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {selected.description}
                </p>

                {/* Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-zinc-700 text-zinc-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-8 flex items-center gap-3">
                  <span className="text-sm text-zinc-400">Open Project</span>
                  <ExternalLink className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </a>

        {/* SIDEBAR (responsive rail → column) */}
        <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {projects.map((project) => {
            const isActive = selected.title === project.title;

            return (
              <button
                type="button"
                key={project.title}
                onClick={() => setSelected(project)}
                className={`
					group flex-shrink-0 lg:flex lg:w-full lg:items-center lg:gap-3
					rounded-xl border p-1 lg:p-2 transition-all
					${
            isActive
              ? "border-zinc-600 bg-zinc-900/60"
              : "border-zinc-800 hover:border-zinc-700"
          }
				`}
              >
                {/* Square thumbnail */}
                <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Name (desktop only) */}
                <span
                  className={`hidden lg:block text-sm font-medium ${
                    isActive ? "text-white" : "text-zinc-400"
                  }`}
                >
                  {project.title}
                </span>

                {/* Active dot */}
                {isActive && (
                  <span className="ml-auto hidden lg:block h-2 w-2 rounded-full bg-zinc-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
