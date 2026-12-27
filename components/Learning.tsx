"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { learning } from "@/data/content";
import { UNTRAINED, meanAbsoluteError, predict, train, type Point } from "@/lib/regression";

const TOTAL_STEPS = 200;
const STEPS_PER_FRAME = 4;
const FRAME_MS = 40;

// Made-up orders per month, in thousands. x is scaled to 0..1 for training.
const ORDERS = [2.1, 2.9, 3.2, 4.1, 4.4, 5.3, 5.6, 6.5, 6.8, 7.7];
const DATA: Point[] = ORDERS.map((y, i) => ({ x: i / (ORDERS.length - 1), y }));
const TRAIN_COUNT = 8;
const trainSet = DATA.slice(0, TRAIN_COUNT);
const testSet = DATA.slice(TRAIN_COUNT);

const px = (x: number) => 50 + x * 480;
const py = (y: number) => 270 - y * 28;

export default function Learning() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const reduceMotion = useReducedMotion();
  const model = train(UNTRAINED, trainSet, step);
  const done = step >= TOTAL_STEPS;

  useEffect(() => {
    if (!running) return;
    if (done) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => Math.min(TOTAL_STEPS, s + STEPS_PER_FRAME)), FRAME_MS);
    return () => clearTimeout(timer);
  }, [running, done, step]);

  const start = () => {
    if (running) return;
    if (reduceMotion) {
      setStep(TOTAL_STEPS);
      return;
    }
    setStep(0);
    setRunning(true);
  };

  return (
    <section className="section section--tint" id="learning" aria-labelledby="learning-title">
      <div className="split learning">
        <div>
          <h2 id="learning-title" className="h2">
            {learning.title}
          </h2>
          <p className="lede lede--dark">{learning.intro}</p>
          <button type="button" className="btn btn--solid learning__button" onClick={start} aria-disabled={running}>
            {running ? "Training…" : done ? "Train again" : "Train the model"}
          </button>
          <dl className="learning__stats">
            <div>
              <dt>Training steps</dt>
              <dd>{step}</dd>
            </div>
            <div>
              <dt>Average error on unseen months</dt>
              <dd>{Math.round(meanAbsoluteError(model, testSet) * 1000).toLocaleString("en")} orders</dd>
            </div>
          </dl>
          <p className="visually-hidden" role="status">
            {done ? "Training finished" : ""}
          </p>
        </div>
        <figure className="chart">
          <svg viewBox="0 0 560 320" role="img" aria-label="Orders per month with the line the model has learned">
            {[0, 2, 4, 6, 8].map((tick) => (
              <g key={tick}>
                <line x1="50" x2="530" y1={py(tick)} y2={py(tick)} className="chart__grid" />
                <text x="40" y={py(tick) + 5} textAnchor="end" className="chart__text">
                  {tick === 0 ? "0" : `${tick}k`}
                </text>
              </g>
            ))}
            <line x1={px(0)} y1={py(predict(model, 0))} x2={px(1)} y2={py(predict(model, 1))} className="chart__line" />
            {DATA.map((p, i) => (
              <circle
                key={p.x}
                cx={px(p.x)}
                cy={py(p.y)}
                r="7"
                className={i < TRAIN_COUNT ? "chart__train" : "chart__test"}
              />
            ))}
            <text x="50" y="305" className="chart__text">
              Month 1
            </text>
            <text x="530" y="305" textAnchor="end" className="chart__text">
              Month 10
            </text>
          </svg>
          <figcaption>Filled points train the model. The two hollow points are kept back to test it.</figcaption>
        </figure>
      </div>
    </section>
  );
}
