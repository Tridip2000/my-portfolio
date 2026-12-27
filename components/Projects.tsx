import { projects } from "@/data/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section section--tint" id="projects" aria-labelledby="proj-title">
      <Reveal>
        <h2 id="proj-title" className="h2 h2--wide">
          {projects.title}
        </h2>
        <p className="lede lede--dark">{projects.intro}</p>
      </Reveal>
      <div className="studies">
        {projects.studies.map((study) => (
          <Reveal key={study.name}>
            <article className="study">
              <div>
                <h3 className="study__name">{study.name}</h3>
                <p className="study__kind">{study.kind}</p>
                <p className="study__summary">{study.summary}</p>
                <ul className="tags">
                  {study.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {study.links.length > 0 && (
                  <p className="study__links">
                    {study.links.map(([label, href]) => (
                      <a key={href} href={href} target="_blank" rel="noreferrer">
                        {label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
              <div>
                <h4>The problem</h4>
                <p>{study.problem}</p>
                <h4>What I decided</h4>
                <ul className="study__decisions">
                  {study.decisions.map((decision) => (
                    <li key={decision}>{decision}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
