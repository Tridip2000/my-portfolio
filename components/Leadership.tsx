import { leadership } from "@/data/content";
import Reveal from "./Reveal";

export default function Leadership() {
  return (
    <section className="section section--tint" id="leadership" aria-labelledby="lead-title">
      <Reveal>
        <h2 id="lead-title" className="h2 h2--wide">
          {leadership.title}
        </h2>
      </Reveal>
      <div className="split split--lead">
        <ol className="principles">
          {leadership.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <li className="principle">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={0.1}>
          <div className="areas">
            <h3 className="areas__title">Where my team works</h3>
            {leadership.areas.map((a) => (
              <div className="area" key={a.name}>
                <p className="area__name">{a.name}</p>
                <ul className="tags">
                  {a.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
