/**
 * ─────────────────────────────────────────────────────────────
 *  All portfolio content lives here — edit this file to update
 *  the site; the components rarely need touching.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Assaad Shreim",
  firstName: "Assaad",
  initials: "AS",
  role: "Full-Stack Software Developer",
  tagline:
    "Computer Science student and full-stack developer building web, mobile, and desktop applications — from polished interfaces to backend architecture and databases.",
  email: "assaadshreim365@gmail.com",
  phone: "+961 71 022 355",
  location: "Beirut, Lebanon",
  availability: "Open to junior software roles",
  resumeUrl: "/resume.pdf", // drop your CV PDF at public/resume.pdf
  socials: {
    github: "https://github.com/assaadshreim",
    linkedin: "https://linkedin.com/in/your-username", // TODO: add your real LinkedIn URL
    website: "https://assaadshreim.netlify.app",
  },
};

export const stats = [
  { value: "8+", label: "Projects built & shipped" },
  { value: "3+", label: "Years hands-on in tech" },
  { value: "20+", label: "Technologies used" },
];

export const about = {
  paragraphs: [
    "I'm a Computer Science student at Le CNAM Liban and a full-stack developer with hands-on experience delivering web, mobile, and desktop applications across the entire development cycle — from UI design to backend architecture and database management.",
    "I've built internal web solutions for MTC Touch, Lebanon's leading mobile telecom operator, administered a school's complete IT infrastructure, and currently handle high-volume financial transactions at OMT — work that demands precision, accountability, and clear communication under pressure.",
    "My projects span Java & Spring Boot, C#/.NET, JavaScript/TypeScript with React, Next.js and React Native, PHP, and Python — including an AI-powered trading bot that cross-references multiple LLMs against live market data. I'm looking for a junior software development role where reliable, well-structured code and fast learning create immediate value.",
  ],
  facts: [
    { label: "Based in", value: "Beirut, Lebanon" },
    { label: "Education", value: "BSc Computer Science" },
    { label: "Focus", value: "Web · Mobile · Desktop" },
    { label: "Status", value: "Open to junior roles" },
  ],
};

export type SkillGroup = {
  title: string;
  emoji: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    emoji: "🎨",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    skills: ["Node.js", "Spring Boot", "PHP", "C# / .NET", "Python", "RESTful APIs"],
  },
  {
    title: "Mobile & Desktop",
    emoji: "📱",
    skills: ["React Native", "Expo", "Java (Swing)", "C# / .NET", "JWT Authentication"],
  },
  {
    title: "Databases & Tools",
    emoji: "🗄️",
    skills: ["MySQL", "Microsoft SQL Server", "phpMyAdmin", "Git & GitHub"],
  },
];

export const marqueeTech = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Java",
  "Spring Boot",
  "C# / .NET",
  "PHP",
  "Python",
  "React Native",
  "MySQL",
  "Tailwind CSS",
  "Git",
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
  accent: string; // gradient start color for the card art
};

export const projects: Project[] = [
  {
    title: "The GOAT — Restaurant Ordering Platform",
    description:
      "Full-stack restaurant ordering platform: a fast React front end with Tailwind CSS, a PHP Slim REST API on MySQL, secure JWT authentication, and a complete ordering workflow from menu browsing and cart to kitchen.",
    tags: ["React", "Vite", "Tailwind CSS", "PHP (Slim)", "MySQL", "JWT"],
    featured: true,
    repoUrl: "https://github.com/assaadshreim/The-GOAT",
    accent: "#8b5cf6",
  },
  {
    title: "AI Trading Bot",
    description:
      "Autonomous trading assistant in Python that integrates multiple LLM providers to analyze live market data, financial news, and chart patterns in real time — cross-referencing models through a decision layer that weighs sentiment, technical signals, and risk.",
    tags: ["Python", "LLM APIs", "Market Data APIs"],
    featured: true,
    accent: "#22d3ee",
  },
  {
    title: "Live Location Tracking System",
    description:
      "Cross-platform mobile app built with React Native and Expo, backed by Node.js, providing real-time employee location tracking for field operations — designed to be transparent, simple, and battery-efficient.",
    tags: ["React Native", "Expo", "Node.js"],
    featured: false,
    accent: "#34d399",
  },
  {
    title: "Library Management System",
    description:
      "Spring Boot platform exposing clean RESTful APIs for book catalog management, user registration, and borrowing operations — structured in layered architecture to keep every resource testable and easy to extend.",
    tags: ["Java", "Spring Boot", "RESTful APIs", "MySQL"],
    featured: false,
    accent: "#fbbf24",
  },
  {
    title: "Multimedia Library Manager (MLMS)",
    description:
      "Desktop multimedia library manager in Java Swing applying OOP design patterns for full CRUD over media collections, persisted via CSV and XML. Re-engineered as v2 with refined architecture and expanded features.",
    tags: ["Java (Swing)", "OOP Patterns", "CSV/XML"],
    featured: false,
    repoUrl: "https://github.com/assaadshreim/MLMS",
    accent: "#f472b6",
  },
  {
    title: "Manufacturer Management System — Omega",
    description:
      "Complete manufacturer management system in Java — owned both the UI design and backend logic. Streamlines production planning, material tracking, and day-to-day resource coordination in a single tool.",
    tags: ["Java", "UI Design", "Backend"],
    featured: false,
    accent: "#60a5fa",
  },
  {
    title: "Leaves Management System",
    description:
      "C#/.NET application that digitizes the entire employee leave request-and-approval workflow, centralizing balances and history — less paperwork, and an always-current view of team availability for HR.",
    tags: ["C#", ".NET"],
    featured: false,
    accent: "#fb7185",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "This very site — a fully responsive portfolio built with Next.js and Tailwind CSS, animated with Motion, and deployed with a polished, performance-focused UI.",
    tags: ["Next.js", "Tailwind CSS", "Motion", "TypeScript"],
    featured: false,
    liveUrl: "https://assaadshreim.netlify.app",
    repoUrl: "https://github.com/assaadshreim/assaad_shreim_portfolio",
    accent: "#a78bfa",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Operator",
    company: "OMT",
    period: "Jan 2025 — Present",
    description:
      "Managing high-volume operational and financial transactions in a fast-paced service environment.",
    highlights: [
      "Handle time-sensitive customer requests with accuracy under time pressure",
      "Developed strong attention to detail, accountability, and client-facing communication that complement a technical background",
    ],
    tags: ["Operations", "Financial Transactions", "Customer Service"],
  },
  {
    role: "Web Developer (Internship)",
    company: "MTC Touch",
    period: "Jun 2024 — Aug 2024",
    description:
      "Built and improved internal web solutions for Lebanon's leading mobile telecom operator.",
    highlights: [
      "Enhanced usability and streamlined internal processes used by the IT team",
      "Collaborated on real production workflows, translating business requirements into functional, maintainable web features",
    ],
    tags: ["Web Development", "Internal Tools", "IT Collaboration"],
  },
  {
    role: "IT Administrator",
    company: "Ibn Sina High School",
    period: "2022 — 2024",
    description:
      "Maintained and administered the school's complete IT infrastructure — workstations, networking, and software systems used by staff and students.",
    highlights: [
      "Resolved day-to-day technical issues and supported digital operations across departments",
      "Ensured reliable uptime of critical systems throughout the academic year",
    ],
    tags: ["IT Infrastructure", "Networking", "Support"],
  },
];

export const education = [
  {
    degree: "BSc in Computer Science",
    school: "Le CNAM Liban — Beirut, Lebanon",
    period: "2022 — Present",
    description:
      "Software engineering, algorithms and data structures, databases, object-oriented programming, and web technologies — with strong emphasis on applied project work.",
  },
];

export const languages = [
  { name: "Arabic", level: "Native speaker" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Fluent — DELF B2, Centre Culturel Français" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
