export const profile = {
  name: "Tanya A. Fontanilla",
  role: "Full-Stack Developer",
  location: "Island Garden City of Samal, Philippines",
  email: "tanyafontanilla7@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanya-mae-fontanilla-57365b304/",
  github: "https://github.com/Tani-Y3Ah",
  githubUsername: "Tani-Y3Ah",
  photo: "",
  about: [
    "I build things for real problems. If something is broken or missing, I tend to treat it as mine to fix — that is usually where a project starts for me.",
    "I am a full-stack developer from Samal Island, currently studying at Assumption College of Davao. I like working with people who have an idea and helping them turn it into something that actually works, end to end.",
  ],
  skills: {
    frontend: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React", "Next.js"],
    backend: ["Node.js", "PostgreSQL", "Supabase", "Java"],
    tools: ["Vercel", "Docker", "Git", "GitHub", "GitHub Actions"],
    learning: ["TypeScript", "Google Maps embeds"],
  },
  journey: [
    {
      year: "2024",
      text: "Started building SAMAALON, my first real full-stack project, and learned how much logic and user experience sit behind a simple idea.",
    },
    {
      year: "2024",
      text: "Learned to protect databases with .env files and to keep secrets out of source control.",
    },
    {
      year: "2024",
      text: "Picked up Git and GitHub for version control during my second semester.",
    },
    {
      year: "2025",
      text: "Learned to work with a team using a project tracker, splitting decisions and tasks across contributors.",
    },
    {
      year: "Now",
      text: "Still studying at Assumption College of Davao while shipping projects and learning TypeScript in depth.",
    },
  ],
  education: [
    {
      school: "Assumption College of Davao",
      detail: "BS in Information Technology",
      years: "Present",
    },
    {
      school: "Nieves Villarica National High School",
      detail: "Senior High School",
      years: "2023–2024",
    },
    {
      school: "Nieves Villarica National High School",
      detail: "Junior High School",
      years: "2021–2022",
    },
    {
      school: "Nieves Villarica Elementary School",
      detail: "Elementary",
      years: "2015–2019",
    },
  ],
  certificates: [
    {
      image: "/certificates/cybersecurity-101.jpg",
      name: "Certificate of Participation",
      title: "Cybersecurity 101: 5 Pillars of InfoSec | Foundational Security",
      issuer: "UpskillTechPH Training Services",
      date: "October 18, 2026",
    },
    {
      image: "/certificates/graphic-design-101.jpg",
      name: "Certificate of Participation",
      title: "Graphic Design 101: Apparel Mockups | Realistic Merch",
      issuer: "UpskillTechPH Training Services",
      date: "October 17, 2026",
    },
    {
      image: "/certificates/ux-ui-olympiad.jpg",
      name: "Certificate of Recognition",
      title: "UX/UI Design — IT Olympiad 2026",
      issuer: "PSITE Region XI · CDITE Region XI",
      date: "October 16, 2026",
    },
    {
      image: "/certificates/blockchain-fundamentals.jpg",
      name: "Certificate of Participation",
      title:
        "Blockchain Fundamentals: Understanding the Technology Behind Web3",
      issuer: "Davao DeFi Community · Assumption College of Davao",
      date: "September 29, 2026",
    },
    {
      image: "/certificates/rust-school.jpg",
      name: "Certificate of Completion",
      title: "Rust School: Systems Programming, Web3, Networking",
      issuer: "H.E.R. DAO",
      date: "August 21, 2026",
    },
    {
      image: "/certificates/idea-to-deployment.jpg",
      name: "Certificate of Participation",
      title:
        "From Idea to Deployment: Industry Trends in Modern Application Development",
      issuer: "Assumption College of Davao",
      date: "March 5, 2026",
    },
    {
      image: "/certificates/sui-builders.jpg",
      name: "Certificate of Completion",
      title: "Sui Builders Program Davao: Web3, Move, and the Sui Blockchain",
      issuer: "YGG Pilipinas · DICT · iIDB · Sui",
      date: "",
    },
  ],
} as const;
