import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        {profile.photo ? (
          <img className="hero-photo" src={profile.photo} alt={profile.name} />
        ) : (
          <div className="hero-photo-placeholder" aria-hidden="true">
            TF
          </div>
        )}
        <div>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-location">{profile.location}</p>
        </div>
      </div>
    </section>
  );
}

const roles = ["Full-Stack Developer", "Web Developer", "UI/UX Designer"];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) =>
          roles.map((role) => <span key={`${copy}-${role}`}>{role}</span>)
        )}
      </div>
    </div>
  );
}
