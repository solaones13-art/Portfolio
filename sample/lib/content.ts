export const profile = {
  name: "ONRUBIA JOHN PATRICK",
  nameDisplay: "Onrubia John Patrick",
  role: "Information Technology — UMAK",
  internship: "Intern @ Inspire Holdings Incorporated",
  email: "solaones13@gmail.com",
  tagline: "Information Technology Student & IT Intern",
  about: `Hi—I'm ONRUBIA JOHN PATRICK, an Information Technology student at the University of Makati with a focus on building functional, high-performance digital solutions. I specialize in Web Development and UI/UX Design, where I bridge the gap between complex back-end logic and intuitive user interfaces.

Currently, as an IT Intern at Inspire Holdings Incorporated, I am honing my skills in real-world environments—learning how technology drives business efficiency. I am passionate about clean code, responsive design, and the continuous challenge of mastering new frameworks to build impactful web applications.`,
  cvSummary:
    "Information Technology student with experience in web development, UI/UX, and practical exposure through internships at Inspire Holdings.",
};

export const skills = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "SQL",
  "Nest.js",
  "JavaScript",
  "PHP",
  "HTML",
];

export const education = [
  {
    school: "University of Makati",
    level: "Bachelor of Science in Information Technology",
  },
  {
    school: "Athens Academy Inc.",
    level: "Senior High",
  },
  {
    school: "Signal Village National High School",
    level: "Junior High",
  },
  {
    school: "EMS' Signal Village Elementary School",
    level: "Elementary",
  },
];

export const experience = [
  {
    role: "IT Intern",
    company: "Inspire Holdings Incorporated",
  },
];

export const projects = [
  {
    id: "hidamari",
    title: "Hidamari Restaurant Website",
    category: "front-end",
    categoryLabel: "Front-End",
    image: "/projects/hidamari.png",
    imageAlt: "Hidamari restaurant website homepage",
    description:
      "Built a warm, responsive restaurant landing page with menu navigation, language controls, and a polished dining-focused hero experience.",
    tags: ["Next.js", "Tailwind CSS", "UI/UX"],
    layout: "half" as const,
  },
  {
    id: "inspire-cinema",
    title: "Inspire Cinema Ticketing",
    category: "front-end",
    categoryLabel: "Front-End",
    image: "/projects/inspire-cinema.png",
    imageAlt: "Inspire Cinema ticketing website homepage",
    description:
      "Created a cinema booking interface featuring movie promotion, ticket actions, navigation, and a bold visual campaign layout.",
    tags: ["React", "JavaScript", "UI/UX"],
    layout: "half" as const,
  },
  {
    id: "jclb-buy-back",
    title: "JCLB Buy Back Shop",
    category: "front-end",
    categoryLabel: "Front-End",
    image: "/projects/jclb-buy-back.png",
    imageAlt: "JCLB Buy Back Shop homepage",
    description:
      "Designed and implemented a trust-focused business website with service messaging, navigation, contact flows, and responsive sections.",
    tags: ["Next.js", "Tailwind CSS", "Responsive"],
    layout: "half" as const,
  },
  {
    id: "centric",
    title: "Centric Web Builder Landing Page",
    category: "front-end",
    categoryLabel: "Front-End",
    image: "/projects/centric.png",
    imageAlt: "Centric web builder landing page",
    description:
      "Developed a modern SaaS-style landing page with interactive product positioning, strong hero typography, and dark interface styling.",
    tags: ["React", "CSS", "UI/UX"],
    layout: "half" as const,
  },
  {
    id: "pares-88",
    title: "Pares 88 — POS System",
    category: "data-admin",
    categoryLabel: "Data Admin",
    image: "/PARES88.jpg",
    imageAlt: "Pares 88 logo",
    description:
      "We developed a Point-of-Sale system; I handled database administration, data integrity, and reporting.",
    tags: ["SQL", "PHP"],
    layout: "wide" as const,
  },
  {
    id: "prfs",
    title: "PRFS — Ticketing System",
    category: "front-end",
    categoryLabel: "Front-End",
    image: "/PRFS.png",
    imageAlt: "PRFS logo",
    description:
      "We built a ticketing system; I implemented the front-end interfaces and user flows.",
    tags: ["React", "JavaScript", "HTML"],
    layout: "half" as const,
  },
  {
    id: "surgicom",
    title: "Surgicom Trading Corporation",
    category: "full-stack",
    categoryLabel: "Full-Stack",
    image: "/SURGICOM.jpg",
    imageAlt: "Surgicom logo",
    description:
      "Developed end-to-end solutions handling both front-end interfaces and back-end logic for the trading platform.",
    tags: ["React", "PHP", "SQL"],
    layout: "half" as const,
  },
];

export const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "data-admin", label: "Data Admin" },
  { id: "front-end", label: "Front-End" },
  { id: "full-stack", label: "Full-Stack" },
];

export const certificates = [
  {
    title: "Cisco NetAcad - Network Defense",
    description: "Cybersecurity",
  },
  {
    title: "Cisco NetAcad - Cyber Threat Management",
    description: "Cybersecurity",
  },
  {
    title: "Cisco NetAcad - Introduction to Cybersecurity",
    description: "Cybersecurity",
  },
  {
    title: "Cisco NetAcad - Digital Safety and Security Awareness",
    description: "Cybersecurity",
  },
  {
    title: "AWS – Cloud Deployment Fundamentals",
    description: "Cloud Computing",
  },
  {
    title: "CCIS Research Forum",
    description: "Certificate of Participation",
  },
  {
    title: "Grandstream – Networking Solution",
    description: "Networking",
  },
  {
    title: "Python Seminar",
    description: "InfotechOlympics 2024 Tech Trailblazers",
  },
  {
    title: "Safeguarding Creativity and Innovation",
    description: "Introduction to Intellectual Property Rights",
  },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://twitter.com" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
