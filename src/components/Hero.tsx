import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <header className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center text-white md:py-32">
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400"
        >
          Full Stack Engineer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-7xl"
        >
          Building scalable systems
          <span className="block">
            and modern web experiences.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mb-10 max-w-2xl text-base text-zinc-400 sm:text-lg md:text-xl"
        >
          I design and build high-performance applications using Spring Boot,
          FastAPI, Kafka, React, Next.js, and cloud-native architectures.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:justify-center"
        >
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:opacity-90 sm:w-auto"
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-zinc-500 sm:w-auto"
          >
            <Mail className="mr-2 h-4 w-4" />
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-500"
        >
          <span>Spring Boot</span>
          <span>•</span>
          <span>FastAPI</span>
          <span>•</span>
          <span>Kafka</span>
          <span>•</span>
          <span>React</span>
          <span>•</span>
          <span>Next.js</span>
          <span>•</span>
          <span>AWS</span>
        </motion.div>
      </div>
    </header>
  );
}