import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Skills from "@/components/Skills";
import Architecture from "@/components/Architecture";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Leadership />
        <Skills />
        <Architecture />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
