# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a one-page, host-agnostic static portfolio for Tanya A. Fontanilla that makes clients and employers contact her.

**Architecture:** A Next.js App Router site compiled to static HTML (`output: 'export'`). Content lives in typed data files; one presentational component per section; global CSS with design tokens. GitHub activity is fetched in the browser so no server runtime is needed.

**Tech Stack:** Next.js (App Router), TypeScript, React, plain CSS, `next/font`, Vitest (logic tests only).

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-design.md`

## Global Constraints

- Static export only: `output: 'export'`; no API routes, server actions, or `next/image` optimization.
- No Tailwind, no UI kit, no animation library.
- All personal data in `src/data/profile.ts`; all projects in `src/data/projects.ts`.
- Honesty: Law Firm and Event Registration cards must say **team project**; never imply solo work.
- No fabricated years, clients, testimonials, or metrics.
- Color tokens: `--bg #FBF7F0`, `--surface #FFFFFF`, `--ink #102F35`, `--muted #4E6165`, `--accent #B8452E`, `--accent-soft #F3D9CE`, `--sea #0F5C66`, `--line #E2D6C6`.
- Type: Fraunces (display), Inter (body) via `next/font/google`.
- Contact email `tanyafontanilla7@gmail.com`; GitHub `https://github.com/Tani-Y3Ah`; LinkedIn `https://www.linkedin.com/in/tanya-mae-fontanilla-57365b304/`.
- Live project URLs: SAMAALON `https://samaalon.vercel.app/`, Law Firm `https://law-firm-management-system.r4ppz.dev/`.
- Responsive from 320px; WCAG AA contrast; visible focus; `prefers-reduced-motion` respected.

## Review Focus

1. **GitHub API fails or rate-limits** — the activity section must show a readable fallback and a profile link, never an empty or broken box.
2. **Missing photo / certificate files** — the build and page must still look intentional, using a styled placeholder, not a broken image icon.
3. **Long text on 320px** — no horizontal scroll, no clipped headings, chips wrap.
4. **Links** — email is a working `mailto:`, external links have `target="_blank"` and `rel="noreferrer noopener"`.
5. **Reduced motion / keyboard focus** — hover/scroll effects disable under `prefers-reduced-motion`; every interactive element has a visible focus ring.

---

### Task 1: Scaffold Next.js static project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- Produces: `npm run dev`, `npm run build`; `npm run build` emits `out/index.html`.

- [ ] **Step 1: Initialise package and install runtime deps**

```bash
npm init -y
npm install next@latest react@latest react-dom@latest
npm install -D typescript @types/node @types/react @types/react-dom
```

- [ ] **Step 2: Add scripts to `package.json`**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "test": "vitest run"
  }
}
```

- [ ] **Step 3: Create `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
```

- [ ] **Step 4: Create `tsconfig.json`** with `"jsx": "preserve"`, `"moduleResolution": "bundler"`, `"strict": true`, `"paths": { "@/*": ["./src/*"] }`, and `"plugins": [{ "name": "next" }]`.

- [ ] **Step 5: Create `.gitignore`** with `node_modules`, `.next`, `out`, `.env*`, `.vercel`.

- [ ] **Step 6: Create minimal `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`**

`layout.tsx` exports default `RootLayout` with `<html lang="en"><body>{children}</body></html>`. `page.tsx` returns `<main><h1>Tanya A. Fontanilla</h1></main>`.

- [ ] **Step 7: Verify the static build**

Run: `npm run build`
Expected: success, and `out/index.html` exists.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts .gitignore src
git commit -m "chore: scaffold static Next.js portfolio"
```

---

### Task 2: Design system and document shell

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Create: `src/lib/fonts.ts` (optional if fonts are configured inline in layout)

**Interfaces:**
- Produces: CSS variables listed in Global Constraints; utility classes `.container`, `.section`, `.eyebrow`, `.btn`, `.btn-primary`, `.btn-ghost`, `.card`.
- Produces: `metadata` with title `Tanya Fontanilla — Full-Stack Developer` and description.

- [ ] **Step 1: Write `globals.css`**

Include: `:root` tokens; `* { box-sizing: border-box }`; body uses `var(--bg)`/`var(--ink)`; `img { max-width: 100%; display: block }`; `.container { width: min(1120px, 100% - 2.5rem); margin-inline: auto }`; `.section { padding-block: clamp(4rem, 9vw, 7rem) }`; heading font `var(--font-display)`; buttons with `:focus-visible` outline `3px solid var(--accent)`; `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important } }`.

- [ ] **Step 2: Configure fonts and metadata in `layout.tsx`**

Use `Fraunces` with `variable: "--font-display"` and `Inter` with `variable: "--font-body"`, both `subsets: ["latin"]`, `display: "swap"`. Apply both variables to `<html className>`.

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: success, no font errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: add island-editorial design system"
```

---

### Task 3: Typed content data and GitHub activity filter

**Files:**
- Create: `src/data/profile.ts`
- Create: `src/data/projects.ts`
- Create: `src/lib/github.ts`
- Create: `vitest.config.ts`
- Create: `src/lib/github.test.ts`, `src/data/data.test.ts`
- Modify: `package.json` (add `vitest` dev dep)

**Interfaces:**
- Produces: `profile` object with `name`, `role`, `location`, `email`, `linkedin`, `github`, `githubUsername`, `photo`, `about: string[]`, `skills: { frontend: string[]; backend: string[]; tools: string[]; learning: string[] }`, `journey: { year: string; text: string }[]`, `education: { school: string; detail: string; years: string }[]`, `certificate: { image: string; name: string; issuer: string; date: string }`.
- Produces: `type Project` and `projects: Project[]` with fields `slug`, `title`, `summary`, `description`, `stack`, `liveUrl?`, `repoUrl?`, `featured?`, `team?`.
- Produces: `type GitHubEvent`, `type ActivityItem { id: string; label: string; repo: string; date: string }`, `filterActivity(events: GitHubEvent[]): ActivityItem[]`.

- [ ] **Step 1: Write the failing tests**

`src/lib/github.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { filterActivity } from "./github";

const events = [
  { id: "1", type: "PushEvent", repo: { name: "Tani-Y3Ah/SAMAALON" }, created_at: "2026-12-01T00:00:00Z" },
  { id: "2", type: "DeleteEvent", repo: { name: "Tani-Y3Ah/old" }, created_at: "2026-12-01T00:00:00Z" },
  { id: "3", type: "PullRequestEvent", repo: { name: "Tani-Y3Ah/portfolio-site" }, created_at: "2026-12-02T00:00:00Z" },
];

describe("filterActivity", () => {
  it("keeps human-meaningful events and drops deletes", () => {
    const result = filterActivity(events);
    expect(result.map((a) => a.id)).toEqual(["1", "3"]);
  });
  it("labels a push with the repo name", () => {
    expect(filterActivity(events)[0].label).toContain("SAMAALON");
  });
  it("returns an empty array for no events", () => {
    expect(filterActivity([])).toEqual([]);
  });
});
```

`src/data/data.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { profile } from "./profile";
import { projects } from "./projects";

describe("content data", () => {
  it("has valid contact details", () => {
    expect(profile.email).toMatch(/@/);
    expect(profile.github).toContain("github.com/Tani-Y3Ah");
  });
  it("has exactly one featured project", () => {
    expect(projects.filter((p) => p.featured)).toHaveLength(1);
  });
  it("marks team projects as team", () => {
    expect(projects.find((p) => p.slug === "law-firm")?.team).toBe(true);
  });
});
```

- [ ] **Step 2: Run tests and confirm they fail**

Run: `npx vitest run`
Expected: FAIL because modules do not exist.

- [ ] **Step 3: Create `src/data/profile.ts`** using the exact facts in the spec. About copy (Tanya approves later): two short first-person paragraphs about building for real problems and wanting to help people make their ideas work. Skills grouped exactly as supplied: frontend HTML, CSS, JavaScript, Tailwind CSS, React, Next.js; backend Node.js, PostgreSQL, Supabase, Java; tools Vercel, Docker, Git, GitHub, GitHub Actions; learning TypeScript, Google Maps embeds.

- [ ] **Step 4: Create `src/data/projects.ts`**

Three entries:
1. `samaalon` — featured, not team, live `https://samaalon.vercel.app/`, stack `["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Google Maps", "Vercel"]`.
2. `law-firm` — team `true`, live `https://law-firm-management-system.r4ppz.dev/`, stack `["TypeScript"]`.
3. `event-registration` — team `true`, repo `https://github.com/Tani-Y3Ah/Event-Registration-and-Notification`, stack `["TypeScript", "PostgreSQL"]`.

- [ ] **Step 5: Create `src/lib/github.ts`**

```ts
export type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
};
export type ActivityItem = { id: string; label: string; repo: string; date: string };

const KEEP = new Set(["PushEvent", "PullRequestEvent", "CreateEvent", "ReleaseEvent", "IssuesEvent"]);
const VERB: Record<string, string> = {
  PushEvent: "Pushed code to",
  PullRequestEvent: "Opened a pull request in",
  CreateEvent: "Created",
  ReleaseEvent: "Released",
  IssuesEvent: "Worked on an issue in",
};

export function filterActivity(events: GitHubEvent[]): ActivityItem[] {
  return events
    .filter((e) => KEEP.has(e.type))
    .map((e) => ({
      id: e.id,
      label: `${VERB[e.type] ?? "Worked on"} ${e.repo.name.split("/")[1]}`,
      repo: e.repo.name,
      date: e.created_at,
    }));
}
```

- [ ] **Step 6: Run tests and confirm they pass**

Run: `npx vitest run`
Expected: PASS (6 tests).

- [ ] **Step 7: Commit**

```bash
git add src/data src/lib vitest.config.ts package.json package-lock.json
git commit -m "feat: add typed content and GitHub activity filter"
```

---

### Task 4: Navigation and hero

**Files:**
- Create: `src/components/Nav.tsx`
- Create: `src/components/Hero.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `profile` from Task 3.
- Produces: `<Nav />`, `<Hero />`; hero `id="top"`.

- [ ] **Step 1: Write the failing check**

Add to `src/app/page.tsx` a temporary `<Nav />` and `<Hero />`, then run `npm run build` and `grep -c "Full-Stack Developer" out/index.html`.
Expected: FAIL (components missing).

- [ ] **Step 2: Implement `Nav`**

Sticky header, `.container`, wordmark "Tanya Fontanilla", links: About, Skills, Projects, Journey, Contact. On screens under 640px, hide the link list and show a single "Contact" link (no JS menu).

- [ ] **Step 3: Implement `Hero`**

Two-column layout on desktop. Left: eyebrow "Full-Stack Developer", `<h1>` "I build useful things for real people.", one-line value sentence, location, primary `mailto:` button "Email me", secondary anchor "See my work" → `#projects`. Right: photo in an arch/rounded frame; if `profile.photo` is empty, render a `<div>` with initials "TF" and `aria-label="Tanya Fontanilla"` instead of an `<img>`.

- [ ] **Step 4: Verify build and content**

Run: `npm run build` then `grep -c "Full-Stack Developer" out/index.html`
Expected: at least 1.

- [ ] **Step 5: Commit**

```bash
git add src/components/Nav.tsx src/components/Hero.tsx src/app/page.tsx
git commit -m "feat: add navigation and hero"
```

---

### Task 5: About and skills

**Files:**
- Create: `src/components/About.tsx`
- Create: `src/components/Skills.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `profile.about`, `profile.skills`.

- [ ] **Step 1: Implement `About`** with `id="about"`, `.section`, eyebrow "About", `<h2>`, and `profile.about.map` paragraphs.

- [ ] **Step 2: Implement `Skills`** with `id="skills"`, a group per `profile.skills` key, each chip rendered as `<li>` in a wrapping `<ul>`. Group labels: Frontend, Backend & Data, Tools & DevOps, Learning.

- [ ] **Step 3: Verify build and content**

Run: `npm run build` then `grep -c "Supabase" out/index.html`
Expected: at least 1.

- [ ] **Step 4: Commit**

```bash
git add src/components/About.tsx src/components/Skills.tsx src/app/page.tsx
git commit -m "feat: add about and skills sections"
```

---

### Task 6: Projects section

**Files:**
- Create: `src/components/Projects.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `projects` from Task 3.
- Produces: `id="projects"`; featured card and card grid.

- [ ] **Step 1: Implement `Projects`**

Render the `featured` project as a large card: title, summary, description, stack chips, "View live site" link (if `liveUrl`) and "View code" (if `repoUrl`). Render non-featured projects in a responsive grid of `.card`. For `team === true`, show a visible "Team project" badge. External links use `target="_blank" rel="noreferrer noopener"`.

- [ ] **Step 2: Verify links and team labels**

Run: `npm run build`, then:
```bash
grep -c "samaalon.vercel.app" out/index.html
grep -c "Team project" out/index.html
```
Expected: both at least 1.

- [ ] **Step 3: Commit**

```bash
git add src/components/Projects.tsx src/app/page.tsx
git commit -m "feat: add projects section"
```

---

### Task 7: Journey, education, certificate

**Files:**
- Create: `src/components/Journey.tsx`
- Create: `src/components/Education.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `profile.journey`, `profile.education`, `profile.certificate`.

- [ ] **Step 1: Implement `Journey`** with `id="journey"`, an ordered timeline from `profile.journey`; last entry states she is still studying and shipping.

- [ ] **Step 2: Implement `Education`** with `id="education"`, a list from `profile.education`, and a certificate block. If `profile.certificate.image` is empty, render a styled placeholder card with the certificate name, issuer, and date instead of a broken `<img>`. If an image exists, render it with descriptive alt text.

- [ ] **Step 3: Verify build and content**

Run: `npm run build` then `grep -c "Nieves Villarica" out/index.html`
Expected: at least 1.

- [ ] **Step 4: Commit**

```bash
git add src/components/Journey.tsx src/components/Education.tsx src/app/page.tsx
git commit -m "feat: add journey and education sections"
```

---

### Task 8: Live GitHub activity

**Files:**
- Create: `src/components/GitHubActivity.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `filterActivity` and `ActivityItem` from Task 3; `profile.githubUsername`.
- Produces: `id="github"`; client component (`"use client"`).

- [ ] **Step 1: Implement the client component**

On mount, fetch `https://api.github.com/users/${profile.githubUsername}` and `https://api.github.com/users/${profile.githubUsername}/events/public?per_page=30` with `Promise.all`. Set state `{ repos: number | null; items: ActivityItem[]; status: "loading" | "ready" | "error" }`. On success, `filterActivity(events).slice(0, 5)`. On failure, `status = "error"`.

Render: heading, repo count ("15 public repositories"), up to 5 activity rows (label + relative date), and a "View GitHub profile" link. Loading shows a short line; error shows "Live activity is unavailable right now — visit my GitHub profile." Always render the profile link.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: success. Confirm `grep -c "View GitHub profile" out/index.html` is at least 1.

- [ ] **Step 3: Verify the fallback path manually**

Temporarily set `profile.githubUsername` to `does-not-exist-xyz`, run `npm run dev`, open the page, confirm the error text appears and the profile link is still present. Revert the value.

- [ ] **Step 4: Commit**

```bash
git add src/components/GitHubActivity.tsx src/app/page.tsx
git commit -m "feat: add live GitHub activity with fallback"
```

---

### Task 9: Contact, footer, and page assembly

**Files:**
- Create: `src/components/Contact.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `profile`.

- [ ] **Step 1: Implement `Contact`** with `id="contact"`, heading "Let's build something.", email button (`mailto:`), and links for LinkedIn and GitHub with `target="_blank" rel="noreferrer noopener"`.

- [ ] **Step 2: Implement `Footer`** with name and current year.

- [ ] **Step 3: Assemble `page.tsx`** in order: Nav, Hero, About, Skills, Projects, Journey, Education, GitHubActivity, Contact, Footer.

- [ ] **Step 4: Verify every anchor resolves**

Run: `npm run build` and confirm `out/index.html` contains `id="about"`, `id="skills"`, `id="projects"`, `id="journey"`, `id="education"`, `id="github"`, `id="contact"`.

- [ ] **Step 5: Commit**

```bash
git add src/components/Contact.tsx src/components/Footer.tsx src/app/page.tsx
git commit -m "feat: add contact, footer, and assemble page"
```

---

### Task 10: Assets, polish, and deployment

**Files:**
- Create: `public/photo.jpg` (if supplied), `public/certificate.jpg` (if supplied)
- Modify: `src/data/profile.ts` (set `photo` / `certificate.image` when files arrive)
- Create: `README.md`
- Modify: `src/app/globals.css` (final responsive polish)

**Interfaces:**
- Produces: deployed static site.

- [ ] **Step 1: Add supplied assets**

Copy Tanya's photo to `public/photo.jpg` and certificate to `public/certificate.jpg`; set `profile.photo = "/photo.jpg"` and `profile.certificate.image = "/certificate.jpg"`. If not supplied, leave empty and keep the placeholders.

- [ ] **Step 2: Responsive and accessibility pass**

Check at 320px, 768px, and 1280px: no horizontal scroll; hero stacks; project grid collapses to one column; chips wrap; headings do not clip. Tab through the page and confirm a visible focus ring on every link and button. Run Lighthouse mobile and confirm accessibility ≥ 95.

- [ ] **Step 3: Write `README.md`**

Include: project name, live URL (fill after deploy), stack, `npm install` / `npm run dev` / `npm run build`, and a note that `out/` can be hosted anywhere.

- [ ] **Step 4: Commit and push**

```bash
git add .
git commit -m "feat: add assets, polish, and README"
git push -u origin main
```

- [ ] **Step 5: Deploy to Vercel**

Run: `npx vercel --prod --yes`
Expected: a production URL. Open it and confirm the page loads and links work. Add the URL to `README.md` and commit.

- [ ] **Step 6: Record the domain steps for later**

In the README, add: buy `.dev` at Cloudflare Registrar; in Vercel → Project → Domains add the domain; in Cloudflare DNS add the record Vercel shows as **DNS only (grey cloud)**.

---

## Self-Review

- **Spec coverage:** intent/audience → Hero + About; skills → Task 5; projects with team credit → Task 6; journey → Task 7; education/certificate → Task 7; GitHub activity → Task 8; contact → Task 9; host-agnostic static export → Tasks 1 and 10; `.dev` domain later → Task 10.
- **Placeholders:** the About/Journey copy is drafted from supplied facts and must be approved by Tanya before launch (Task 10, Step 1).
- **Type consistency:** `Project` fields match their uses in Task 6; `ActivityItem` matches Task 8; `profile` keys match Tasks 4–9.
- **Review Focus coverage:** fallback → Task 8 Step 3; missing assets → Tasks 4 and 7; 320px → Task 10 Step 2; links → Tasks 6, 8, 9; reduced motion/focus → Task 2 and Task 10.
