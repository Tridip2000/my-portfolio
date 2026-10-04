"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/content";
import Reveal from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.3 });

  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <Reveal>
        <h2 id="exp-title" className="h2 h2--wide">
          {experience.company}
        </h2>
        <p className="lede lede--dark">{experience.meta}</p>
      </Reveal>

      <ol className="timeline" ref={ref}>
        <span className="timeline__rail" aria-hidden />
        <motion.span className="timeline__fill" style={{ scaleY: draw }} aria-hidden />
        {experience.items.map((item) => (
          <li className="timeline__item" key={item.title}>
            <span className="timeline__dot" aria-hidden />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
