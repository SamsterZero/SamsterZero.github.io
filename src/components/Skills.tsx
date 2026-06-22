"use client";

const rows = [
  ["Java", "Spring Boot", "Kafka", "Microservices", "Python"],
  ["TypeScript", "Next.js", "SvelteKit", "shadcn-ui"],
  ["Docker", "CI/CD", "Linux", "Grafana", "Prometheus"],
  ["REST APIs", "OAuth2", "JWT", "API Gateway", "OpenAPI"],
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 overflow-hidden">
      {/* Header */}
      <div className="mb-12 md:mb-16 px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Skills & Technologies
        </h2>
      </div>

      <div className="space-y-10 md:space-y-14">
        {rows.map((row, index) => (
          <div key={index} className="relative overflow-hidden">
            {/* edge fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-black to-transparent z-10" />

            <div
              className={`flex w-max gap-16 items-center animate-marquee ${
                index % 2 === 1 ? "direction-reverse" : ""
              }`}
            >
              {/* track 1 */}
              <div className="flex gap-16 pr-16">
                {row.map((skill) => (
                  <span
                    key={skill}
                    className="
                      whitespace-nowrap
                      text-white/80
                      font-semibold
                      tracking-wide
                      text-xl sm:text-2xl md:text-3xl
                      hover:text-white
                      transition
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* track 2 (duplicate for seamless loop) */}
              <div className="flex gap-16 pr-16">
                {row.map((skill) => (
                  <span
                    key={skill + "-dup"}
                    className="
                      whitespace-nowrap
                      text-white/80
                      font-semibold
                      tracking-wide
                      text-xl sm:text-2xl md:text-3xl
                      hover:text-white
                      transition
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
