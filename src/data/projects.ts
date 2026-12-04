export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  team?: boolean;
};

export const projects: Project[] = [
  {
    slug: "samaalon",
    title: "SAMAALON",
    summary:
      "A travel discovery platform for the beaches and resorts of Samal Island.",
    description:
      "Tourists explore beaches and resorts, read what each place offers, book directly through the resort's Facebook page, and navigate there with Google Maps.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Google Maps",
      "Vercel",
    ],
    liveUrl: "https://samaalon.vercel.app/",
    repoUrl: "https://github.com/Tani-Y3Ah/SAMAALON",
    featured: true,
  },
  {
    slug: "law-firm",
    title: "Law Firm Management System",
    summary: "A case management system for a law firm.",
    description:
      "A team mini-capstone project built with four4Bytes to manage cases and firm records.",
    stack: ["TypeScript"],
    liveUrl: "https://law-firm-management-system.r4ppz.dev/",
    repoUrl: "https://github.com/Tani-Y3Ah/law-firm-management-system",
    team: true,
  },
  {
    slug: "event-registration",
    title: "Event Registration & Notification",
    summary:
      "University event registration, approval, notification, and attendance.",
    description:
      "A team project with a TypeScript domain layer and PostgreSQL persistence, covered by 264 tests and headless by design.",
    stack: ["TypeScript", "PostgreSQL"],
    repoUrl:
      "https://github.com/Tani-Y3Ah/Event-Registration-and-Notification",
    team: true,
  },
];
