import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Full-Stack Developer",
    company: "Flo Sleep Solutions Pvt. Ltd.",
    duration: "Dec 2025 - Present",
    description: `
    Building and maintaining FloBridge, Flo Sleep Solutions' internal CRM and operations platform used daily by ~2,000 people across support, finance, warehouse, and operations teams. It replaced spreadsheets, manual follow-ups, and disconnected tools with structured, permission-controlled workflows for orders, payments, refunds, shipments, and returns.

    Designed and shipped 10+ production modules end to end, including a ticketing system built from scratch with an SLA engine that flags at-risk and overdue cases early; finance workflows for refunds, payment verification, order modifications, and debit notes with approvals, bulk actions, and reconciliation; and logistics automation for returns and shipments (FedEx, IndiGo, Flipkart) with OTP verification, retries, and idempotency checks that prevent duplicate labels and stock errors. Also built email and WhatsApp notification systems with templates and delivery tracking, plus integrations with Shopify, Unicommerce, and GitHub.

    Owned each problem from discovery and design through deployment, monitoring, and maintenance, with ~1,000 commits across the full stack using React, TypeScript, Next.js, Express, MongoDB, BullMQ, and AWS.`,
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Express",
      "MongoDB",
      "BullMQ",
      "AWS",
    ],
  },
  {
    id: 2,
    title: "Front End Developer Intern",
    company: "Farsoft Infotech Pvt. Ltd.",
    duration: "Dec 2023 - March 2024",
    description:
      "Developed responsive websites using HTML, CSS, and JavaScript, boosting mobile engagement by 15%. Customized and launched 2+ sites while maintaining brand consistency and cross-browser compatibility. Collaborated with cross-functional teams to enhance performance and resolve technical issues.",
    technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
  },
  {
    id: 3,
    title: "Machine Learning & Data Science Intern",
    company: "PHN Technology Pvt. Ltd.",
    duration: "April 2023 - June 2023",
    description:
      "Gained hands-on experience in predictive modeling and data analysis through mentorship and project work. Contributed to building and validating a machine learning model using trading data. Created visualizations with Pandas and Matplotlib to support performance review and identify trading pattern improvements.",
    technologies: ["Python", "Numpy", "Pandas", "Matplotlib"],
  },
];
