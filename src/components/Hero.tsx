import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{profile.role}</span>
          <h1>I build useful things for real people.</h1>
          <p className="lede">
            Full-stack developer from Samal Island. I turn ideas into working
            web apps — from the database to the last pixel.
          </p>
          <p className="hero-location">{profile.location}</p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
            </a>
            <a href="#projects" className="btn btn-ghost">
              See my work
            </a>
          </div>
        </div>
        <div className="hero-photo">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.name} />
          ) : (
            <div className="hero-photo-placeholder" aria-label={profile.name}>
              TF
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
