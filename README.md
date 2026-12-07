# Tanya Fontanilla — Portfolio

One-page portfolio for Tanya A. Fontanilla, full-stack developer from the
Island Garden City of Samal, Philippines.

Live: https://portfolio-fontanillatanya1-3663s-projects.vercel.app

## Stack

- Next.js (App Router) + TypeScript
- Static export (`output: "export"`) — the generated `out/` folder can be
  hosted on Vercel, Cloudflare Pages, GitHub Pages, or Netlify
- Plain CSS and `next/font`
- Vitest for the content and GitHub-activity logic

## Development

```bash
npm install
npm run dev      # local preview
npm run build    # static build into out/
npm run test     # logic tests
```

## Editing content

All personal content lives in two files:

- `src/data/profile.ts` — name, links, about, skills, journey, education,
  certificate
- `src/data/projects.ts` — the project cards

Add a project by appending one object to the `projects` array; the section
renders it automatically.

## Deploy

The site is a static export, so any static host works. The first deploy target
is Vercel:

```bash
npx vercel --prod --scope fontanillatanya1-3663s-projects
```

## Custom `.dev` domain (later)

1. Buy the domain at Cloudflare Registrar.
2. In Vercel: Project → Settings → Domains → add the domain.
3. In Cloudflare DNS: add the record Vercel shows, set to **DNS only**
   (grey cloud, not proxied).
