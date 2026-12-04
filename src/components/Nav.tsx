import { profile } from "@/data/profile";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
] as const;

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          {profile.name}
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${profile.email}`} className="btn btn-primary nav-cta">
          Contact
        </a>
      </div>
    </header>
  );
}
