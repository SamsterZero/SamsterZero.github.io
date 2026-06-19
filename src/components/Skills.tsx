export default function Skills() {
  const categories = [
    {
      title: "Backend",
      skills: [
        "Java",
        "Spring Boot",
        "Kotlin",
        "Python",
        "FastAPI",
        "Microservices",
        "Kafka",
      ],
    },
    {
      title: "Frontend",
      skills: [
        "TypeScript",
        "Next.js",
        "SvelteKit",
        "Tanstack Start",
        "shadcn-ui",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: ["Docker", "Prometheus", "Grafana", "CI/CD", "Linux"],
    },
    {
      title: "Security & APIs",
      skills: ["JWT", "OAuth2", "API Gateway", "REST APIs", "OpenAPI"],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="mb-12 md:mb-16">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          Expertise
        </p>

        <h2 className="text-3xl font-bold text-white md:text-5xl">
          Skills & Technologies
        </h2>

        <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
          Technologies I use to build scalable backend systems, modern web
          applications, and cloud-native platforms.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <div
            key={category.title}
            className="
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-5
              backdrop-blur-sm
              transition
              duration-300
              hover:border-zinc-600
              md:p-8
            "
          >
            <h3 className="mb-5 text-lg font-semibold text-white md:text-xl">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    rounded-full
                    border
                    border-zinc-700
                    px-2.5
                    py-1
                    text-[11px]
                    text-zinc-300
                    md:px-3
                    md:py-1.5
                    md:text-sm
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}