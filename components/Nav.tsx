import { profile } from "@/data/content";

const links = [
  ["About", "#about"],
  ["Leadership", "#leadership"],
  ["Skills", "#skills"],
  ["Stack", "#stack"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
];

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label="Back to top">
        {profile.name}
      </a>
      <nav aria-label="Main">
        <ul className="nav__links">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="nav__cta" href="#contact">
        Contact
      </a>
    </header>
  );
}
