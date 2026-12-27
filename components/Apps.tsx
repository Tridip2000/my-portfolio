"use client";
import { useState } from "react";
import { apps } from "@/data/content";

const GUESTS = ["Maya", "Leo", "Amara", "Kenji"];
const SECTIONS = ["Guests", "Invites", "Settings"];

export default function Apps() {
  const [active, setActive] = useState(0);
  const [coming, setComing] = useState<readonly string[]>(["Maya"]);
  const platform = apps.platforms[active];

  const toggle = (name: string) =>
    setComing((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));

  return (
    <section className="section section--signal" id="apps" aria-labelledby="apps-title">
      <h2 id="apps-title" className="h2 h2--wide">
        {apps.title}
      </h2>
      <p className="lede">{apps.intro}</p>

      <div className="apps">
        <div>
          <div className="apps__picker" role="group" aria-label="Choose a platform">
            {apps.platforms.map((p, i) => (
              <button key={p.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                {p.name}
              </button>
            ))}
          </div>
          <div className="apps__detail" aria-live="polite">
            <div key={platform.id} className="swap">
              <h3>{platform.when}</h3>
              <ul>
                {platform.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="stage">
          <div className={`device device--${platform.id}`}>
            <p className="device__bar">{platform.bar}</p>
            <div className="demo">
              <ul className="demo__nav" aria-hidden="true">
                {SECTIONS.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <div className="demo__main">
                <p className="demo__title">Guest list</p>
                <p className="demo__count" role="status">
                  {coming.length} of {GUESTS.length} coming
                </p>
                <ul className="demo__guests">
                  {GUESTS.map((name) => {
                    const isComing = coming.includes(name);
                    return (
                      <li key={name}>
                        <span>{name}</span>
                        <button
                          type="button"
                          aria-pressed={isComing}
                          aria-label={`${name} is coming`}
                          onClick={() => toggle(name)}
                        >
                          {isComing ? "Coming" : "Invite"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
