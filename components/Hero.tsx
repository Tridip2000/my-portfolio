"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import portrait from "@/public/tridip.jpg";
import { hero, profile } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          {hero.lines.map((line, i) => (
            <span className="hero__line" key={line}>
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="hero__intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {hero.intro}
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <a className="btn btn--solid" href="#projects">
            See my projects
          </a>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub profile
          </a>
        </motion.div>
      </div>

      <div className="hero__visual">
        <motion.div
          className="portrait"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
        >
          <Image
            src={portrait}
            alt="Portrait of Tridip Maharana in a navy suit"
            priority
            sizes="(max-width: 900px) 80vw, 420px"
          />
        </motion.div>
        {hero.chips.map((chip, i) => (
          <motion.span
            key={chip}
            className={`chip chip--${i + 1}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.3 + i * 0.15 }}
          >
            <span className="chip__float">{chip}</span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}
