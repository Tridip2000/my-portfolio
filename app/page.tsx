import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Apps from "@/components/Apps";
import Capacity from "@/components/Capacity";
import Architecture from "@/components/Architecture";
import Skills from "@/components/Skills";
import Learning from "@/components/Learning";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Motion>
      <ScrollProgress />
      <Nav />
      <main id="top">
        <Hero />
        <Projects />
        <Apps />
        <Capacity />
        <Architecture />
        <Skills />
        <Learning />
        <Experience />
        <Leadership />
        <About />
        <Contact />
      </main>
    </Motion>
  );
}
