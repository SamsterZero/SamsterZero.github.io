import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PageGuide from "@/components/PageGuide";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]
          bg-[size:64px_64px]
          opacity-20
        "
      />

      <div className="relative z-10">
        <Hero />

        <div className="mx-auto max-w-6xl px-6">
          <Projects />
          <Skills />
          <Services />
          <Contact />
        </div>

        <Footer />
      </div>

      <PageGuide />
    </main>
  );
}
