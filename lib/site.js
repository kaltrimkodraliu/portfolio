const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/?$/, "/")
  : vercelHost
    ? `https://${vercelHost}/`
    : "http://localhost:3000/";

export const asset = (path) => path;

export const person = {
  name: "Kaltrim Kodraliu",
  role: "Frontend & Full-Stack Web Developer",
  location: "Podujevë, Kosovo",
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
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const marqueeItems = [
  "React",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Zustand",
  "React Query",
  "Firebase",
  "Next.js",
  "HTML",
  "CSS",
];

export const skills = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Bootstrap"],
  },
  {
    title: "State and data",
    items: ["Zustand", "React Query", "Firebase", "REST APIs"],
  },
  {
    title: "Backend and data",
    items: ["Python", "Django", "MySQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Jira"],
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
    title: "React Developer, part-time",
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
    index: "01",
    title: "Shija",
    urlLabel: "shija-ks.com",
    description:
      "An online bakery and ordering platform for a traditional Kosovar bakery. I designed and built the full product, including the menu, product pages, cart, registration, and ordering, with a bilingual Albanian and English interface.",
    tags: ["Next.js", "React", "Ant Design"],
    image: asset("/assets/img/shija.webp"),
    imageAlt: "Homepage preview of shija-ks.com",
    liveUrl: "https://shija-ks.com",
    codeUrl: "https://github.com/kaltrimkodraliu",
    codeNote: "GitHub profile",
  },
  {
    id: "webformik",
    index: "02",
    title: "Webformik",
    urlLabel: "webformik.com",
    description:
      "A no-code SaaS platform for building websites with drag and drop and Bootstrap customization. I worked on core product features, including reusable components, application state, and data fetching.",
    tags: ["React", "TypeScript", "Zustand", "Firebase", "React Query", "Bootstrap"],
    image: asset("/assets/img/webformik.webp"),
    imageAlt: "Homepage preview of webformik.com",
    liveUrl: "https://www.webformik.com/",
    codeUrl: "https://github.com/kaltrimkodraliu",
    codeNote: "GitHub profile",
  },
  {
    id: "portfolio",
    index: "03",
    title: "This portfolio",
    urlLabel: "portfolio",
    description:
      "A personal portfolio for selected work, experience, and contact options. It is built with Next.js, with light and dark themes and a responsive layout.",
    tags: ["Next.js", "React", "CSS"],
    image: asset("/assets/img/portfolio.webp"),
    imageAlt: "Homepage preview of this portfolio",
    liveUrl: siteUrl,
    codeUrl: "https://github.com/kaltrimkodraliu/portfolio",
    codeNote: "Portfolio repository",
  },
];
