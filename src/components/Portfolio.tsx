"use client";

import { useEffect, useRef, useState } from "react";

// slots at the exact Figma positions: [left, top, width, height]
const CERTS = [58, 216].flatMap((t) =>
  [27, 219.5, 412].map((l) => [l, t, 176, 125])
);
const CERT_IMAGES = [
  ["/certs/01-seminar.png", "Certificate: From Idea to Deployment seminar"],
  ["/certs/02-rust-school.png", "Certificate: Rust School completion"],
  ["/certs/03-blockchain.png", "Certificate: Blockchain Fundamentals"],
  ["/certs/04-ux-ui.png", "Certificate: UX/UI Design, IT Olympiad"],
  ["/certs/05-sui-builders.png", "Certificate: Sui Builders Program"],
  ["/certs/06-cybersecurity.png", "Certificate: Cybersecurity 101"],
] as const;
const NOTES = [69, 140, 211, 282, 353].map((t) => [27, t, 559, 59]);
const PROJECTS = [68, 308].flatMap((t) =>
  [32, 283, 535, 786].map((l) => [l, t, 233, 218])
);
const SKILLS = [
  [45, [137, 242, 347, 452, 557, 662, 767, 872]],
  [135, [190, 295, 400, 505, 610, 715, 820]],
].flatMap(([t, ls]) => (ls as number[]).map((l) => [l, t as number, 75, 79]));

// separator dot between marquee words; HALF repeated twice for a seamless loop.
const HALF = Array.from({ length: 5 }, () => [
  "AI-ASSISTED DEVELOPMENT",
  "\u2022",
  "WEB DEVELOPMENT",
  "\u2022",
  "APPLICATION DEVELOPMENT",
  "\u2022",
  "AGENTIC WORKFLOWS",
  "\u2022",
  "TECHNOLOGY EXPLORATION",
  "\u2022",
]).flat();
const MARQUEE = [...HALF, ...HALF];

const CHEV = (
  <svg viewBox="0 0 4 8" aria-hidden="true">
    <path d="M.5.5L3.5 4 .5 7.5" fill="none" stroke="currentColor" />
  </svg>
);

function slot(r: number[]) {
  return {
    className: "box",
    style: {
      left: `${r[0]}px`,
      top: `${r[1]}px`,
      width: `${r[2]}px`,
      height: `${r[3]}px`,
    } as const,
  };
}

function Iconify({
  src,
  className,
  style,
  alt = "",
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
}) {
  return (
    <img
      alt={alt}
      src={src}
      className={className}
      style={style}
      onError={(event) => {
        event.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

export function Portfolio() {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    // keep the 1440px layout intact on smaller screens by scaling it to fit
    function fit() {
      if (!stage) return;
      stage.style.zoom = String(Math.min(1, window.innerWidth / 1440));
    }
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let x = 0;
    // one half of the duplicated track; measured so the loop has no seam
    const period = () => {
      const n = track.children.length / 2;
      if (!n) return 0;
      const first = track.children[0] as HTMLElement;
      const secondHalf = track.children[n] as HTMLElement;
      return secondHalf.offsetLeft - first.offsetLeft;
    };
    const wrap = () => {
      const p = period();
      if (!p) return;
      while (x <= -p) x += p;
      while (x > 0) x -= p;
    };
    const render = () => {
      track.style.transform = `translateX(${x}px)`;
    };
    let speed = 80; // px per second
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) speed = 0;
    let dragging = false;
    let startX = 0;
    let startOffset = 0;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (!dragging) {
        x -= speed * dt;
        wrap();
        render();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = (event: PointerEvent) => {
      dragging = true;
      startX = event.clientX;
      startOffset = x;
      track.classList.add("dragging");
      try {
        track.setPointerCapture(event.pointerId);
      } catch {
        /* synthetic pointer */
      }
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      x = startOffset + (event.clientX - startX);
      wrap();
      render();
    };
    const up = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      last = performance.now();
      track.classList.remove("dragging");
      try {
        track.releasePointerCapture(event.pointerId);
      } catch {
        /* synthetic pointer */
      }
    };

    track.addEventListener("pointerdown", down);
    track.addEventListener("pointermove", move);
    track.addEventListener("pointerup", up);
    track.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("pointerdown", down);
      track.removeEventListener("pointermove", move);
      track.removeEventListener("pointerup", up);
      track.removeEventListener("pointercancel", up);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    try {
      const t = localStorage.getItem("theme");
      if (t) root.dataset.theme = t;
    } catch {
      /* storage unavailable */
    }
    setThemeReady(true);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const dark =
      getComputedStyle(root).getPropertyValue("--bg").trim() === "#111";
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <div className="stage" id="stage" ref={stageRef} data-ready={themeReady}>
      <header className="header">
        <a className="logo" href="#stage">
          <p>TaNYAbaNi.</p>
        </a>
        <a className="nav" style={{ gridColumn: 3 }} href="#projects">
          PROJECTS
        </a>
        <a className="nav" style={{ gridColumn: 4 }} href="#skills">
          SKILLS
        </a>
        <a className="nav" style={{ gridColumn: 5 }} href="#contact">
          CONTACT{" "}
        </a>
        <button
          className="theme"
          id="theme"
          aria-label="Toggle dark mode"
          onClick={toggleTheme}
        >
          <Iconify
            alt=""
            src="https://api.iconify.design/ic/round-dark-mode.svg"
            style={{ width: 28, height: 28 }}
          />
        </button>
      </header>

      {/* profile (personal details to be filled in later) */}
      <div className="abs avatar"><img src="/avatar.png" alt="Tanya Mae A. Fontanilla" /></div>
      <h1 className="abs name">
        Tanya Mae A. Fontanilla
        <svg className="verified" viewBox="0 0 24 24" aria-label="Verified">
          <circle cx="12" cy="12" r="12" fill="#1d9bf0" />
          <path
            d="M7 12.5l3.2 3.2L17 9"
            stroke="#fff"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </h1>
      <p className="abs loc">Island Garden City of Samal, Davao del Norte, Philippines</p>
      <a className="abs cv" href="#" onClick={(e) => e.preventDefault()}>
        <Iconify alt="" src="https://api.iconify.design/pixelarticons/download.svg" />
        DOWNLOAD CV
      </a>

      {/* marquee */}
      <div className="abs marquee" role="presentation">
        <div className="track" ref={trackRef}>
          {MARQUEE.map((item, i) =>
            item === "\u2022" ? <i key={i} /> : <span key={i}>{item}</span>
          )}
        </div>
      </div>

      {/* About me (187,451 435x315) */}
      <section className="card" style={{ left: 187, top: 451, width: 435, height: 317 }}>
        <Iconify
          className="ic"
          style={{ left: 24, top: 17, width: 17, height: 17, transform: "rotate(180deg)" }}
          src="https://api.iconify.design/wordpress/caution.svg"
        />
        <h2 className="t thin" style={{ left: 44, top: 25.5, fontWeight: 400 }}>
          About me
        </h2>
        <div
          className="box about-text"
          style={{ left: 44, top: 41, width: 366, height: 270 }}
        >
          <p>
            I&apos;m an aspiring {"</>"} <strong>Fullstack Developer</strong>{" "}
            passionate about turning ideas into digital solutions. I explore web
            and app development, leveraging AI tools like{" "}
            <strong>Claude</strong>, <strong>Gemini</strong>, and{" "}
            <strong>ChatGPT</strong> to build, experiment, and innovate.
          </p>
          <p>
            Always learning and adapting, I strive to turn possibilities into
            practical experiences.
          </p>
          <p>
            <strong className="cta">
              Have an idea? Let&apos;s build something meaningful together.
            </strong>
          </p>
        </div>
      </section>

      {/* Educational background (187,776 435x485) */}
      <section className="card" style={{ left: 187, top: 776, width: 435, height: 485 }}>
        <Iconify
          className="ic"
          style={{ left: 38, top: 30, width: 17, height: 17 }}
          src="https://api.iconify.design/boxicons/education-filled.svg"
        />
        <h2 className="t" style={{ left: 65, top: 38.5, lineHeight: "25px", fontWeight: 400 }}>
          Educational Background
        </h2>
        <div className="abs" style={{ left: 46, top: 78, width: 2, height: 318, background: "var(--ink)" }} />
        <i className="dot" style={{ left: 42, top: 71 }} />
        <i className="dot" style={{ left: 42, top: 177 }} />
        <i className="dot" style={{ left: 42, top: 283 }} />
        <i className="dot" style={{ left: 42, top: 389 }} />
      </section>

      {/* Certificates (631,451 615x376) */}
      <section className="card" id="certs" style={{ left: 631, top: 451, width: 615, height: 376 }}>
        <Iconify
          className="ic"
          style={{ left: 27, top: 17, width: 17, height: 17, transform: "rotate(180deg)" }}
          src="https://api.iconify.design/wordpress/caution.svg"
        />
        <h2 className="t" style={{ left: 47, top: 25.5, fontWeight: 400 }}>
          Certificates
        </h2>
        <a className="link" href="#" onClick={(e) => e.preventDefault()} style={{ right: 35, top: 28 }}>
          All Certifications
        </a>
        <span className="chev" style={{ left: 583, top: 25 }}>{CHEV}</span>
        {CERTS.map((r, i) => (
          <a key={i} href="#" aria-label={CERT_IMAGES[i][1]} onClick={(e) => e.preventDefault()} {...slot(r)}>
            <img src={CERT_IMAGES[i][0]} alt={CERT_IMAGES[i][1]} />
          </a>
        ))}
      </section>

      {/* Notes & Learnings (631,836 615x427) */}
      <section className="card" id="notes" style={{ left: 631, top: 836, width: 615, height: 427 }}>
        <Iconify
          className="ic"
          style={{ left: 27, top: 17, width: 17, height: 17, transform: "rotate(180deg)" }}
          src="https://api.iconify.design/wordpress/caution.svg"
        />
        <h2 className="t" style={{ left: 47, top: 25.5, fontWeight: 400 }}>
          Notes &amp; Learnings
        </h2>
        <a className="link" href="#" onClick={(e) => e.preventDefault()} style={{ right: 35, top: 28 }}>
          All Notes &amp; Learnings
        </a>
        <span className="chev" style={{ left: 583, top: 25 }}>{CHEV}</span>
        {NOTES.map((r, i) => <a key={i} href="#" aria-label={`Note ${i + 1}`} onClick={(e) => e.preventDefault()} {...slot(r)} />)}
      </section>

      {/* Projects (187,1270 1059x560) */}
      <section className="card" id="projects" style={{ left: 187, top: 1270, width: 1059, height: 560 }}>
        <h2 className="t" style={{ left: 32, top: 29.5, lineHeight: "25px", fontWeight: 400 }}>
          Projects
        </h2>
        <a className="link" href="#" onClick={(e) => e.preventDefault()} style={{ right: 50, top: 29 }}>
          All projects
        </a>
        <span className="chev" style={{ left: 1014, top: 27 }}>{CHEV}</span>
        {PROJECTS.map((r, i) => <a key={i} href="#" aria-label={`Project ${i + 1}`} onClick={(e) => e.preventDefault()} {...slot(r)} />)}
      </section>

      {/* Skills (187,1839 1059x260) */}
      <section className="card" id="skills" style={{ left: 187, top: 1839, width: 1059, height: 260 }}>
        <h2 className="t" style={{ left: 28, top: 25.5, fontWeight: 400 }}>
          Skills
        </h2>
        <a className="link" href="#" onClick={(e) => e.preventDefault()} style={{ right: 49, top: 24, fontSize: 24 }}>
          View All
        </a>
        <span className="chev" style={{ left: 1014, top: 21 }}>{CHEV}</span>
        {SKILLS.map((r, i) => <div key={i} {...slot(r)} />)}
      </section>

      {/* Github Activity (187,2114 1059x189) */}
      <section className="card" id="github" style={{ left: 187, top: 2114, width: 1059, height: 189 }}>
        <h2 className="t" style={{ left: 28, top: 30.5, fontWeight: 400 }}>
          Github Activity
        </h2>
        <img
          id="ghchart"
          className="abs"
          alt="GitHub contribution graph"
          style={{ left: 28, top: 60, maxWidth: 1000, height: 110 }}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </section>

      {/* Outside the IDE (187,2318 615x424) */}
      <section className="card" id="ide" style={{ left: 187, top: 2318, width: 615, height: 424 }}>
        <h2 className="t" style={{ left: 25, top: 29.5, fontWeight: 400 }}>
          Outside the IDE
        </h2>
        <div className="abs" style={{ left: 264, top: 119, width: 245, height: 218, background: "#6a6a6a", border: "1px solid #000" }} />
        <div className="abs" style={{ left: 336, top: 45, width: 245, height: 218, background: "#4a4a4a", border: "1px solid #000" }} />
        <div className="abs" style={{ left: 311, top: 154, width: 245, height: 218, background: "#000", border: "1px solid #000" }} />
        <div className="box" style={{ left: 15, top: 62, width: 216, height: 323 }} />
      </section>

      {/* Let's Get Intouch (818,2318 428x424) */}
      <section className="card" id="contact" style={{ left: 818, top: 2318, width: 428, height: 424 }}>
        <h2 className="t" style={{ left: 22, top: 30.5, fontWeight: 400 }}>
          Let&rsquo;s Get Intouch
        </h2>
        <a className="cbox" aria-label="GitHub" href="#" onClick={(e) => e.preventDefault()} style={{ left: 22, top: 59 }}>
          <Iconify className="ic" style={{ left: 20, top: 14, width: 23, height: 23 }} src="https://api.iconify.design/pixel/github.svg" />
        </a>
        <a className="cbox" aria-label="Google" href="#" onClick={(e) => e.preventDefault()} style={{ left: 21, top: 130 }}>
          <Iconify className="ic" style={{ left: 23, top: 14, width: 23, height: 23 }} src="https://api.iconify.design/pixel/google.svg" />
        </a>
        <a className="cbox" aria-label="Facebook" href="#" onClick={(e) => e.preventDefault()} style={{ left: 21, top: 201 }}>
          <Iconify className="ic" style={{ left: 25, top: 14, width: 23, height: 23 }} src="https://api.iconify.design/pixel/facebook-round.svg" />
        </a>
        <a className="cbox" aria-label="LinkedIn" href="#" onClick={(e) => e.preventDefault()} style={{ left: 21, top: 272 }}>
          <Iconify className="ic" style={{ left: 23, top: 13, width: 24, height: 24 }} src="https://api.iconify.design/pixel/linkedin.svg" />
        </a>
        <a className="cbox" aria-label="Instagram" href="#" onClick={(e) => e.preventDefault()} style={{ left: 21, top: 343 }}>
          <Iconify className="ic" style={{ left: 21, top: 13, width: 25, height: 25 }} src="https://api.iconify.design/selfhst/instagram-dark.svg" />
        </a>
      </section>
    </div>
  );
}
