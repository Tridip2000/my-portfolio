import { projects, profile } from "@/data/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section section--tint" id="projects" aria-labelledby="proj-title">
      <Reveal>
        <h2 id="proj-title" className="h2 h2--wide">
          {projects.title}
        </h2>
      </Reveal>
      <Reveal>
        <article className="feature">
          <h3>{projects.featured.name}</h3>
          <p>{projects.featured.text}</p>
          <ul className="tags tags--dark">
            {projects.featured.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
      </Reveal>
      <h3 className="repos__title">{projects.reposTitle}</h3>
      <ul className="repos">
        {projects.repos.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.06}>
            <li>
              <a
                className="repo"
                href={`${profile.github}/${r.name}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="repo__name">{r.name}</span>
                <span className="repo__text">{r.text}</span>
                <span className="repo__tag">{r.tag}</span>
              </a>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
