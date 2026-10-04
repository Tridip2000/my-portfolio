import { about } from "@/data/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="split">
        <Reveal>
          <h2 id="about-title" className="h2">
            Hands-on engineer, accountable for delivery
          </h2>
          {about.paragraphs.map((p) => (
            <p className="prose" key={p}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="facts">
            {about.facts.map(([k, v]) => (
              <div className="facts__row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
