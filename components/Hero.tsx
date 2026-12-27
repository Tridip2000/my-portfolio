import Image from "next/image";
import portrait from "@/public/tridip.jpg";
import { hero, profile } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          {hero.lines.map((line, i) => (
            <span className="hero__line" key={line} style={{ animationDelay: `${i * 90}ms` }}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="hero__intro">{hero.intro}</p>
        <div className="actions">
          <a className="btn btn--solid" href="#projects">
            See my projects
          </a>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub profile
          </a>
        </div>
      </div>
      <div className="portrait">
        <Image
          src={portrait}
          alt="Portrait of Tridip Maharana in a navy suit"
          priority
          sizes="(max-width: 900px) 80vw, 420px"
        />
      </div>
      <ul className="hero__stack" aria-label="Main tools">
        {hero.stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </section>
  );
}
