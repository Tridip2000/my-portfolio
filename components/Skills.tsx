"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skills } from "@/data/content";

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skills[active];

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="h2 h2--wide">
        What I work with
      </h2>
      <div className="skills">
        <div className="skills__tabs" role="tablist" aria-label="Skill groups">
          {skills.map((s, i) => (
            <button
              key={s.group}
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls="skills-panel"
              className={`skills__tab ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {i === active && <motion.span layoutId="tab-mark" className="skills__mark" />}
              <span>{s.group}</span>
            </button>
          ))}
        </div>
        <div className="skills__panel" role="tabpanel" id="skills-panel" aria-labelledby={`tab-${active}`}>
          <AnimatePresence mode="wait">
            <motion.ul
              key={group.group}
              className="skillist"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28 }}
            >
              {group.items.map(([name, text]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
