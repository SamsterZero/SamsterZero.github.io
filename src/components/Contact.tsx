import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function Contact() {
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

  return (
    <section id="contact" className="py-20 md:py-32">
      <div
        className="
          mx-auto
          max-w-4xl
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-900/40
          p-6
          text-center
          backdrop-blur-sm
          md:p-12
        "
      >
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
            className="
              inline-flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-white
              px-6
              py-3
              font-semibold
              text-black
              transition
              hover:opacity-90
              active:scale-[0.98]
              sm:w-auto
            "
          >
            <Mail size={18} />
            Get In Touch
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Social links */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-zinc-700
                  px-4
                  py-3
                  text-sm
                  text-zinc-300
                  transition
                  hover:border-zinc-500
                  hover:bg-zinc-800/50
                  active:scale-[0.98]
                  sm:w-auto
                "
              >
                <Icon size={18} />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}