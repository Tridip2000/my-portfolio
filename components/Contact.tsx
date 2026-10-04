import { contact, profile } from "@/data/content";

export default function Contact() {
  return (
    <section className="section section--dark contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="h2 h2--wide">
        {contact.title}
      </h2>
      <p className="lede">{contact.text}</p>
      <div className="hero__actions">
        {profile.email && (
          <a className="btn btn--brass" href={`mailto:${profile.email}`}>
            Email me
          </a>
        )}
        {profile.phone && (
          <a className="btn btn--light" href={`tel:${profile.phone}`}>
            {profile.phoneDisplay}
          </a>
        )}
        <a className="btn btn--light" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {profile.linkedin && (
          <a className="btn btn--light" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
        {profile.resume && (
          <a className="btn btn--light" href={profile.resume}>
            Resume
          </a>
        )}
      </div>
      <p className="footer">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
}
