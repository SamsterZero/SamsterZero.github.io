"use client";

import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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

export default function Services() {
  const plugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  return (
    <section id="services" className="py-20 md:py-32">
      {/* Header */}
      <div className="mb-12 md:mb-16">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          What I Do
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Areas of Expertise
        </h2>

        <p className="mt-4 max-w-2xl text-base md:text-lg text-zinc-400">
          I specialize in building reliable software systems across backend,
          frontend, cloud, and security domains.
        </p>
      </div>

      {/* Carousel */}
      <Carousel
        plugins={[plugin.current]}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {services.map((service) => (
            <CarouselItem
              key={service.title}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card
                className="
                  h-full
                  bg-zinc-900/20
                  border-zinc-800/60
                  p-6 md:p-8
                  transition
                  hover:border-zinc-700/70
                "
              >
                <h3 className="text-lg md:text-2xl font-medium text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Controls */}
        <div className="mt-6 flex justify-end gap-2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
    </section>
  );
}
