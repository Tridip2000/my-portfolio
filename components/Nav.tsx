"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { profile } from "@/data/content";

const links = [
  ["Projects", "#projects"],
  ["Apps", "#apps"],
  ["Capacity", "#capacity"],
  ["Stack", "#stack"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["About", "#about"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    close();
    toggleRef.current?.focus();
  };

  return (
    <header className="nav" onKeyDown={closeOnEscape}>
      <a className="nav__brand" href="#top" onClick={close}>
        {profile.name}
      </a>
      <button
        type="button"
        ref={toggleRef}
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav aria-label="Main" id="main-nav" className={open ? "is-open" : undefined}>
        <ul className="nav__links">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="nav__cta" href="#contact" onClick={close}>
        Contact
      </a>
    </header>
  );
}
