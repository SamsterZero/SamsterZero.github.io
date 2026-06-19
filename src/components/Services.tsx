export default function Services() {
  const services = [
    {
      title: "Backend Systems",
      description:
        "Designing scalable backend architectures, APIs, and distributed systems that handle real-world traffic and business requirements.",
    },
    {
      title: "Web Applications",
      description:
        "Building responsive and performant web experiences with modern frameworks, strong accessibility, and clean user interfaces.",
    },
    {
      title: "Cloud Infrastructure",
      description:
        "Deploying, monitoring, and operating applications using containerized and cloud-native workflows with observability built in.",
    },
    {
      title: "Platform Security",
      description:
        "Implementing authentication, authorization, API protection, and secure development practices across the application stack.",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32">
      <div className="mb-12 md:mb-16">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          What I Do
        </p>

        <h2 className="text-3xl font-bold text-white md:text-5xl">
          Areas of Expertise
        </h2>

        <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
          I specialize in building reliable software systems from backend
          services and APIs to modern web applications and cloud platforms.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="
              group
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-5
              backdrop-blur-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-zinc-600
              active:scale-[0.99]
              md:p-8
            "
          >
            <h3 className="mb-3 text-xl font-semibold text-white md:text-2xl">
              {service.title}
            </h3>

            <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}