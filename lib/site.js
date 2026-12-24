const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/?$/, "/")
  : vercelHost
    ? `https://${vercelHost}/`
    : "http://localhost:3000/";

export const asset = (path) => path;

export const person = {
  name: "Kaltrim Kodraliu",
  role: "Frontend and Full Stack Developer",
  location: "Prishtinë, Kosovo",
  email: "kodraliukaltrim@gmail.com",
  phoneDisplay: "+383 48 624785",
  phoneHref: "tel:+38348624785",
  linkedin: "https://www.linkedin.com/in/kaltrim-kodraliu-1838081aa/",
  github: "https://github.com/kaltrimkodraliu",
  cv: asset("/assets/documents/Kaltrim_Kodraliu_CV.pdf"),
  siteUrl,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const marqueeItems = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "MySQL",
  "Redux",
  "Zustand",
  "React Query",
  "Firebase",
  "REST APIs",
  "Claude",
];

export const skills = [
  {
    title: "Interfaces",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "HTML5", "CSS3", "LESS", "Bootstrap"],
  },
  {
    title: "State and data",
    items: ["Redux", "Zustand", "React Query", "REST APIs", "Firebase Authentication"],
  },
  {
    title: "Backend and databases",
    items: ["Node.js", "Python", "Django", "MySQL", "Middleware", "API development"],
  },
  {
    title: "AI",
    items: [
      "Claude",
      "AI assistants",
      "Prompt engineering",
      "AI-assisted development",
      "AI-assisted debugging",
    ],
  },
  {
    title: "Tools and workflow",
    items: ["Git", "GitHub", "Bitbucket", "Jira", "Code review", "Agile teamwork"],
  },
];

export const experience = [
  {
    period: "July 2025 — Present",
    title: "Frontend Developer",
    place: "Flex Business Solutions",
  },
  {
    period: "August 2024 — August 2025",
    title: "React Developer (part-time)",
    place: "Webformik",
  },
  {
    period: "May 2023 — November 2023",
    title: "React Developer",
    place: "Pabau Clinic Software",
  },
];

export const projects = [
  {
    id: "shija",
    title: "Shija",
    urlLabel: "shija-ks.com",
    role: "Full-stack product",
    description:
      "An online bakery and ordering platform. I designed and built the full product, from the interface to the backend, for a traditional Kosovar bakery, and I still maintain it.",
    highlights: [
      "Menu, product detail pages, cart, registration, and online ordering",
      "A bilingual Albanian and English experience, including opening hours and location",
      "Built with Next.js and SEO-friendly metadata, and still actively maintained",
    ],
    tags: ["Next.js", "React", "Full-stack"],
    image: asset("/assets/img/shija.webp"),
    imageAlt: "Homepage preview of shija-ks.com",
    liveUrl: "https://shija-ks.com",
    codeUrl: "https://github.com/kaltrimkodraliu",
    codeNote: "GitHub profile",
  },
  {
    id: "webformik",
    title: "Webformik",
    urlLabel: "webformik.com",
    role: "SaaS product",
    description:
      "A no-code SaaS product for building websites with drag-and-drop and Bootstrap customization. I developed core product features in React and TypeScript.",
    highlights: [
      "Zustand for predictable application state across components",
      "React Query for data fetching, caching, and query performance",
      "Firebase authentication, TypeScript types, and reusable components",
    ],
    tags: ["React", "TypeScript", "Zustand", "Firebase", "React Query", "Bootstrap"],
    image: asset("/assets/img/webformik.webp"),
    imageAlt: "Homepage preview of webformik.com",
    liveUrl: "https://www.webformik.com/",
    codeUrl: "https://github.com/kaltrimkodraliu",
    codeNote: "GitHub profile",
  },
];
