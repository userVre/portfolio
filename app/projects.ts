export type ProjectTheme = "paper" | "violet" | "lime";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  text: string;
  year: string;
  theme: ProjectTheme;
  tags: string[];
  url?: string;
  image?: string;
  preview: string;
  overview: string;
  highlights: string[];
};

// EDIT PROJECTS HERE: copy one complete object to add a new project.
export const projects: Project[] = [
  {
    slug: "housora",
    name: "Housora",
    kind: "AI product",
    text: "Redesign a room from a single photo.",
    year: "2026",
    theme: "paper",
    tags: ["AI product", "Before / after", "Next.js"],
    url: "https://housora.pages.dev/",
    preview: "/project-previews/housora.webp",
    overview:
      "Housora turns one photo of a room into a new interior direction. Upload, choose a style, compare before and after — the whole flow built to feel effortless on the first try.",
    highlights: [
      "Upload a room photo",
      "Pick room, style and direction",
      "Generate and compare concepts",
    ],
  },
  {
    slug: "bunyan",
    name: "Bunyan",
    kind: "AI app builder",
    text: "Describe an idea, get a real app.",
    year: "2026",
    theme: "violet",
    tags: ["AI builder", "Arabic + English", "Dashboard"],
    url: "https://bunyan-roan.vercel.app/en",
    preview: "/project-previews/bunyan.webp",
    overview:
      "An AI app builder for Arabic and English speakers. Describe what you want in plain language and Bunyan turns it into a working product — templates, credits and a live editing flow included.",
    highlights: [
      "Bilingual Arabic and English interface",
      "Prompt-first project creation",
      "Templates, credits and saved projects",
    ],
  },
  {
    slug: "qimma",
    name: "Qimma",
    kind: "Brand website",
    text: "Arabic-first presence for Gulf businesses.",
    year: "2026",
    theme: "lime",
    tags: ["Brand site", "Arabic-first", "Conversion"],
    url: "https://qimma-five.vercel.app/en/",
    preview: "/project-previews/qimma.webp",
    overview:
      "A studio site for Gulf businesses: Arabic-first, mobile-first and built to turn a message on WhatsApp into a booked project. Reels, plans and clear offers in one confident place.",
    highlights: [
      "Arabic-first, mobile-first layout",
      "Offer, reels and pricing in one flow",
      "WhatsApp enquiries as the main action",
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);