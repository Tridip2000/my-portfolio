"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { architecture } from "@/data/content";

type Key = keyof typeof architecture.nodes;

const W = 176;
const H = 84;

const layout: Record<Key, [number, number]> = {
  clients: [120, 110],
  api: [360, 110],
  redis: [600, 110],
  workers: [840, 110],
  s3: [360, 320],
  db: [600, 320],
};

const paths = [
  { id: "p1", d: "M208,110 L272,110", dur: 2.2 },
  { id: "p2", d: "M448,110 L512,110", dur: 2.2 },
  { id: "p3", d: "M688,110 L752,110", dur: 2.2 },
  { id: "p4", d: "M360,152 L360,278", dur: 2.6 },
  { id: "p5", d: "M430,152 C470,240 500,250 540,278", dur: 2.8 },
  { id: "p6", d: "M810,152 C780,240 700,250 660,278", dur: 3 },
];

export default function Architecture() {
  const [active, setActive] = useState<Key>("api");
  const node = architecture.nodes[active];

  return (
    <section className="section section--dark" id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title" className="h2 h2--wide">
        {architecture.title}
      </h2>
      <p className="lede">{architecture.intro}</p>

      <div className="arch">
        <svg
          className="arch__svg"
          viewBox="0 0 960 440"
          role="group"
          aria-label="Architecture diagram: clients, API, Redis, workers, database and storage"
        >
          {paths.map((p) => (
            <path key={p.id} id={p.id} d={p.d} className="arch__line" />
          ))}

          {paths.map((p) => (
            <g key={`${p.id}-packets`} className="arch__packets" aria-hidden>
              {[0, 0.5].map((offset) => (
                <circle key={offset} r="5" className="arch__packet">
                  <animateMotion
                    dur={`${p.dur}s`}
                    begin={`${offset * p.dur}s`}
                    repeatCount="indefinite"
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="linear"
                  >
                    <mpath href={`#${p.id}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
          ))}

          {(Object.keys(layout) as Key[]).map((k) => {
            const [cx, cy] = layout[k];
            const n = architecture.nodes[k];
            const on = k === active;
            return (
              <g
                key={k}
                className={`arch__node ${on ? "is-on" : ""}`}
                transform={`translate(${cx - W / 2}, ${cy - H / 2})`}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={`${n.label}: ${n.sub}`}
                onClick={() => setActive(k)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(k);
                  }
                }}
              >
                <rect width={W} height={H} rx="10" />
                <text x={W / 2} y="36" textAnchor="middle" className="arch__label">
                  {n.label}
                </text>
                <text x={W / 2} y="58" textAnchor="middle" className="arch__sub">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="arch__list" role="group" aria-label="Choose a part of the stack">
          {(Object.keys(layout) as Key[]).map((k) => (
            <button key={k} type="button" aria-pressed={k === active} onClick={() => setActive(k)}>
              {architecture.nodes[k].label}
            </button>
          ))}
        </div>

        <div className="arch__detail" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3>{node.label}</h3>
              <p className="arch__stack">{node.sub}</p>
              <p>{node.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
