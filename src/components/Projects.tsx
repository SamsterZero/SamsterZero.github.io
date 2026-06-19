import { ExternalLink } from "lucide-react";

const projects = [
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
    href: "https://samsterzero.github.io/reader/",
    stack: ["SvelteKit", "TypeScript", "EPUB.js"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="mb-12 md:mb-16">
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

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              overflow-hidden
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              backdrop-blur-sm
              transition
              duration-300
              hover:-translate-y-1
              hover:border-zinc-600
              active:scale-[0.99]
            "
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="
                  h-48
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                  sm:h-56
                  md:h-64
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-5 md:p-8">
              <h3 className="mb-3 text-xl font-semibold text-white md:text-2xl">
                {project.title}
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-zinc-400 md:text-base">
                {project.description}
              </p>

              {/* Stack */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-zinc-700
                      px-2.5
                      py-1
                      text-[11px]
                      font-medium
                      text-zinc-400
                      md:text-xs
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-zinc-800 pt-5">
                <span className="text-sm font-medium text-zinc-500">
                  View Project
                </span>

                <ExternalLink className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}