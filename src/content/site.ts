import type { SiteConfig } from "@/types";

const github = { name: "GitHub", href: "https://github.com/anaskhaann" };
const linkedin = { name: "LinkedIn", href: "https://www.linkedin.com/in/kanas/" };
const email = { name: "Email", href: "mailto:anaskhaann.work@gmail.com" };

export const heroSocials = [github, linkedin, email];

export const extras = [
  {
    name: "Glance",
    description: "Personal dashboard",
    href: "https://glance.anaskhan.tech",
  },
  {
    name: "Excalidraw",
    description: "Virtual whiteboard",
    href: "https://draw.anaskhan.tech",
  },
];

export const siteConfig: SiteConfig = {
  name: "Mohd Anas",
  role: [
    "AI/ML Engineer",
    "Data Scientist",
    "Software Engineer",
    "Full-Stack Engineer",
  ],
  url: "https://anas.is-a.dev",
  description:
    "Mohd Anas — AI/ML Engineer building intelligent, scalable software.",
  email: "anaskhaann.work@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/16DDCrdMmQA3U8AIzFOGsYKLTJu3fFprc/view?usp=sharing",
  navigation: [
    { name: "About", href: "/about" },
    { name: "Experience", href: "/experience" },
    { name: "Projects", href: "/projects" },
  ],
  socials: [
    linkedin,
    github,
    email,
    { name: "Instagram", href: "https://www.instagram.com/khan._.anas/" },
    { name: "Telegram", href: "https://t.me/anaskhaann" },
  ],
};
