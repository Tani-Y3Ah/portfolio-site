# Portfolio — Design

Date: 2026-12-05
Owner: Tanya A. Fontanilla
Repo: https://github.com/Tani-Y3Ah/portfolio-site (public)
Local: `D:\portfolio`

## Intent

A one-page personal portfolio that turns a stranger into someone who contacts
Tanya about work. It serves **both** audiences: clients who want a project built,
and employers hiring a junior/entry full-stack developer. One primary action
(email), with "see my work" as the secondary action. Success is not "looks
nice" — it is a visitor who understands what she does, believes she can build
their idea, and clicks email or LinkedIn.

Second audience: recruiters, other developers, and casual watchers who should
come away impressed by proof — a real shipped project, real GitHub activity, and
a clear learning story.

## The honest position

Tanya is early-career: a 2023–2024 senior-high graduate, one certificate, and a
small but real body of work led by SAMAALON. The site must not pretend to be a
ten-year senior. It sells what is actually convincing at this stage:

- she finishes and ships real things
- she can build end-to-end (Next.js + TypeScript, Postgres/Supabase, Vercel)
- she learns in public and can explain her process
- she is easy to reach

Confidence, not inflation. No invented years, clients, testimonials, or job
titles.

## Goals

- Communicate "full-stack developer" and the kind of work she wants, within the
  first screen.
- Make SAMAALON the centerpiece with a live link, clear value, and her stack.
- Show skills, education, certificate, and a short learning journey.
- Show real GitHub activity, pulled live from the GitHub API.
- Make contact obvious and low-friction (email, LinkedIn, GitHub).
- Be fast, responsive, accessible, and deployable free on Vercel.
- Make projects data-driven so she can add new work later without redesigning.

## Non-goals

- No blog, CMS, admin panel, or login.
- No contact form backend (mailto + links are enough; no spam surface).
- No multi-page routing, animations library, or 3D.
- No fake metrics, testimonials, or client logos.

## Anti-goals (would count as failure even if it "works")

- Reads like a generic dark-mode AI dev template.
- Overclaims experience or fabricates credentials.
- Slow, image-heavy, or broken on mobile.
- Contact details are hidden or wrong.

## Constraints

- Public repo, free hosting.
- **Host-agnostic build**: the site is exported as fully static files
  (`output: 'export'`), so it can deploy to Vercel, Cloudflare Pages, GitHub
  Pages, or Netlify without code changes.
- A custom **`.dev` domain** will be attached after launch (Tanya buys it
  later). `.dev` requires HTTPS, which all candidate hosts provide free.
- Personal data already supplied by Tanya (below).
- Certificate image and personal photo are supplied by Tanya.
- English language.

## Decisions

### Stack
- Next.js (App Router) + TypeScript, configured with `output: 'export'` so the
  build is plain static HTML/CSS/JS.
- Plain global CSS (no Tailwind, no UI kit). Keeps dependencies and config
  minimal while matching the hand-built feel.
- No server runtime required. Deployable to Vercel, Cloudflare Pages, GitHub
  Pages, or Netlify. **Hosting: Vercel** (already authenticated), and the same
  `out/` folder works anywhere else later.
- **Domain: bought at Cloudflare** and pointed at Vercel via Cloudflare DNS
  (DNS-only / grey cloud, not proxied).

### Visual direction — "island editorial"
- Warm, light palette drawn from Samal Island: sand/cream background, deep
  sea-teal text, coral accent. Not dark mode.
- Editorial serif for display headings (e.g. Fraunces or Playfair Display),
  clean sans for body (e.g. Inter). Loaded via `next/font`.
- Generous whitespace, large type, thin rules, a subtle wave/coast motif.
- Motion limited to gentle fade/slide on scroll and link hovers.
- Accessibility: WCAG AA contrast, visible focus states, real alt text,
  reduced-motion support.

### Page structure (single page, anchored nav)
1. **Hero** — photo, name, "Full-Stack Developer", one-line value statement,
   primary CTA (email) + secondary (view work). Small location line: Island
   Garden City of Samal, Philippines.
2. **About** — 2–3 short paragraphs in her voice: builds for real problems,
   wants to help people make their ideas work.
3. **Skills** — grouped: Frontend, Backend & Data, Tools & DevOps, Learning.
   Text chips, not fake percentage bars.
4. **Projects** —
   - Featured: **SAMAALON** — live at https://samaalon.vercel.app/ . What it
     does (tourists discover Samal beaches/resorts, view descriptions and
     amenities, book via the resort's Facebook page, navigate with Google Maps),
     her stack (Next.js + TypeScript, Postgres via Supabase, Google Maps embed,
     Vercel), and a live link.
   - Card: **Law Firm Management System** — **team** mini-capstone built with
     four4Bytes; Tanya was one contributor. TypeScript, live at
     https://law-firm-management-system.r4ppz.dev/ . Card copy must say "team
     project", never imply solo work.
   - Card: **Event Registration and Notification System** — **team/forked**
     project; Tanya contributed part of the TypeScript domain + PostgreSQL
     persistence layer (264 tests, headless by design). Say "team project".
   - Projects rendered from a typed array so new entries are one object each.
5. **Journey** — short learning timeline that ends in the present: started with
   SAMAALON, learned logical/UX thinking, `.env` secrets and database safety,
   Git/GitHub version control (2024, 2nd semester), and team collaboration with
   a project tracker. She is **still studying** while building, so the last beat
   is "currently studying and shipping projects", not a 2024 stop.
6. **Education & Certificate** — SHS at Nieves Villarica National High School
   (2023–2024), JHS (2021–2022); certificate image with issuer and date.
7. **GitHub activity** — live data for `Tani-Y3Ah`: recent human public activity
   and repo count, plus a link to the profile. Fetched **in the browser** from
   the public GitHub API (so the site stays static). Filter out bots,
   Dependabot, deletions, and forks. Graceful fallback text if the API is
   unavailable or rate-limited.
8. **Contact** — email tanyafontanilla7@gmail.com, LinkedIn
   https://www.linkedin.com/in/tanya-mae-fontanilla-57365b304/, GitHub
   https://github.com/Tani-Y3Ah . Clear "Let's build something" CTA.
9. **Footer** — name, year, small print.

### Content source of truth
All personal content lives in one `src/data/profile.ts` (and
`src/data/projects.ts`) so text and links are edited in one place.

## Content inventory (supplied by Tanya)

- Name: Tanya A. Fontanilla
- Location: Island Garden City of Samal (IGACoS), Philippines
- Target role: Full-Stack Developer
- Email: tanyafontanilla7@gmail.com
- LinkedIn: https://www.linkedin.com/in/tanya-mae-fontanilla-57365b304/
- GitHub: https://github.com/Tani-Y3Ah
- Skills: HTML, CSS, JavaScript, Tailwind CSS, React, Next.js, Node.js,
  PostgreSQL, Supabase, Vercel, Docker, Git, GitHub, GitHub Actions, Java
- Education: Angel Villarica Central Elementary School (2017–2018); Nieves
  Villarica National High School JHS (2021–2022) and SHS (2023–2024)
- Certificate: image on Tanya's drive, valid issuer and date — asset pending
- Photo: pending
- SAMAALON: live at https://samaalon.vercel.app/ , Next.js + TypeScript,
  Postgres/Supabase, Google Maps embed, Vercel
- Law Firm Management System: https://law-firm-management-system.r4ppz.dev/ ,
  school mini-capstone, TypeScript

## Builder's calls (not agreed with Tanya)

- Use plain CSS rather than Tailwind.
- Show SHS and JHS in the education timeline; elementary is optional and may be
  omitted if it clutters.
- Feature exactly one project in depth (SAMAALON) plus two compact cards.
- Use `next/font` for typography.
- Omit a contact form.
- Present the certificate as a single image with issuer/date text; no PDF
  viewer.
- GitHub activity means recent public events + repo count, not a full
  contribution heatmap (a heatmap can be added later via an image service).

## Open items before launch

- Personal photo file.
- Certificate image file and issuer/date text.
- Current course/school (she is still studying) so Education is complete.
- Confirm whether to display the GitHub display name "litgime!" or "Tanya
  Fontanilla" in the activity section (default: Tanya Fontanilla).
- Optional: add a third project card now, or leave the grid ready for future
  work.

## Definition of done

- `npm run build` passes with no type errors and produces a static `out/`
  folder.
- Page is responsive from 320px up.
- Lighthouse accessibility ≥ 95 and performance ≥ 90 on mobile (target).
- All links open correctly; email and socials verified.
- Deployed to a free host and the live URL is linked from the repo.
