"use client";
import { useState } from "react";
import { capacity } from "@/data/content";
import {
  CONCURRENT_PER_INSTANCE,
  TARGET_UTILISATION,
  planCapacity,
  type CapacityInput,
} from "@/lib/capacity";

const USER_STEPS = [1_000, 5_000, 10_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_000_000, 5_000_000];
const DEFAULT_USER_STEP = 6;

const MAX_BLOCKS = 40;

const format = (value: number) =>
  value.toLocaleString("en", { maximumFractionDigits: value < 10 ? 1 : 0 });

type Field = Exclude<keyof CapacityInput, "dailyUsers">;

const fields: { key: Field; label: string; min: number; max: number; step: number; unit: string }[] = [
  { key: "requestsPerUser", label: "Requests per user per day", min: 5, max: 200, step: 5, unit: "" },
  { key: "peakFactor", label: "Peak compared with average", min: 1, max: 20, step: 1, unit: "×" },
  { key: "responseMs", label: "Response time", min: 20, max: 2000, step: 20, unit: " ms" },
  { key: "cacheHitPercent", label: "Reads served from cache", min: 0, max: 95, step: 5, unit: "%" },
];

export default function Capacity() {
  const [userStep, setUserStep] = useState(DEFAULT_USER_STEP);
  const [values, setValues] = useState<Omit<CapacityInput, "dailyUsers">>({
    requestsPerUser: 40,
    peakFactor: 5,
    responseMs: 200,
    cacheHitPercent: 80,
  });
  const dailyUsers = USER_STEPS[userStep];
  const plan = planCapacity({ ...values, dailyUsers });

  const results: [string, string][] = [
    ["Requests per second at peak", format(plan.peakRps)],
    ["Requests in progress at once", format(plan.inFlight)],
    ["Database reads per second", format(plan.databaseRps)],
  ];

  return (
    <section className="section" id="capacity" aria-labelledby="capacity-title">
      <h2 id="capacity-title" className="h2 h2--wide">
        {capacity.title}
      </h2>
      <p className="lede lede--dark">{capacity.intro}</p>

      <div className="planner">
        <div className="planner__inputs">
          <div className="slider">
            <label htmlFor="slider-users">Daily users</label>
            <output htmlFor="slider-users">{format(dailyUsers)}</output>
            <input
              id="slider-users"
              type="range"
              min={0}
              max={USER_STEPS.length - 1}
              value={userStep}
              aria-valuetext={`${format(dailyUsers)} users`}
              onChange={(e) => setUserStep(Number(e.target.value))}
            />
          </div>
          {fields.map(({ key, label, min, max, step, unit }) => (
            <div className="slider" key={key}>
              <label htmlFor={`slider-${key}`}>{label}</label>
              <output htmlFor={`slider-${key}`}>
                {values[key]}
                {unit}
              </output>
              <input
                id={`slider-${key}`}
                type="range"
                min={min}
                max={max}
                step={step}
                value={values[key]}
                aria-valuetext={`${values[key]}${unit}`}
                onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })}
              />
            </div>
          ))}
        </div>
        <div className="planner__result">
          <p className="planner__big" role="status">
            <strong>{format(plan.instances)}</strong> app servers
          </p>
          <div className="rack" aria-hidden="true">
            {Array.from({ length: Math.min(plan.instances, MAX_BLOCKS) }, (_, i) => (
              <span key={i} />
            ))}
            {plan.instances > MAX_BLOCKS && <em>+{format(plan.instances - MAX_BLOCKS)}</em>}
          </div>
          <dl>
            {results.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="planner__note">
            Assumes {CONCURRENT_PER_INSTANCE} requests at once per server, kept {TARGET_UTILISATION * 100}% busy, plus
            one spare.
          </p>
        </div>
      </div>

      <ul className="pillars">
        {capacity.principles.map(([name, text]) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
