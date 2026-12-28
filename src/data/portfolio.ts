export type ProjectCategory = "All" | "Web Apps" | "Extensions";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  summary: string;
  details: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const SITE = {
  name: "Abhishek Meena",
  handle: "avishekxd",
  role: "Full-stack developer · MCA",
  availability: "Open to opportunities",
  email: "abmeena0000@gmail.com",
  resumePdf: "/Abhishek_Meena_Resume.pdf",
  resumeOnline:
    "https://docs.google.com/document/d/1fWbd5MTpH4Nq9hP2WOv-b9X2FToqGGm_dqoQ32iH6Nk/edit?usp=sharing",
  portfolioV1Url: "https://avishekxd.vercel.app/",
  intro:
    "I build fast, practical web apps with React, Next.js, TypeScript, and Node.js — plus AI-powered Chrome extensions that remove everyday friction.",
  about:
    "With a Master of Computer Applications (MCA) behind me, I focus on clean full-stack architecture, thoughtful UI, and strong fundamentals in data structures and system design. I enjoy taking ideas from a rough sketch to fast, reliable software people actually enjoy using.",
  atAGlance: [
    { label: "Focus", value: "Full-stack & AI tools" },
    { label: "Strength", value: "React, TypeScript, DSA" },
    { label: "Based in", value: "India · IST" },
  ],
  now: "Building AI-powered Chrome extensions and refining frontend craft.",
  education: {
    degree: "Master of Computer Applications (MCA)",
    institution: "Amity University Rajasthan",
    period: "2024–2026",
    focus: "Full-stack engineering, DSA (C++), and system design",
  },
  socials: {
    github: "https://github.com/AvishekxD",
    linkedin: "https://linkedin.com/in/avishek-meena/",
    twitter: "https://twitter.com/AvishekxD",
    leetcode: "https://leetcode.com/AvishekxD",
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "joinflow",
    title: "JoinFlow",
    category: "Web Apps",
    year: "2025",
    summary:
      "Video conferencing platform for scheduling meetings, recording sessions, real-time chat, and managing participants.",
    details: [
      "Built end-to-end with Next.js, TypeScript, and Tailwind CSS for responsive meeting rooms across desktop and mobile.",
      "Integrated Clerk for authentication and GetStream.io for low-latency video, chat, and session recordings.",
      "Focused on clean scheduling workflows and quick room switching without UI clutter.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Clerk", "GetStream"],
    liveUrl: "https://join-flow.vercel.app/sign-in",
  },
  {
    id: "fablenest",
    title: "FableNest",
    category: "Web Apps",
    year: "2025",
    summary:
      "Full-featured MERN blogging platform with authenticated publishing, editing, and a clean reading experience.",
    details: [
      "Supports complete CRUD workflows for blog posts backed by Node.js, Express, and MongoDB.",
      "Handled authentication and user sessions via Clerk with a responsive React frontend.",
      "Designed for fast authoring and distraction-free reading with subtle motion transitions.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Clerk", "Tailwind CSS"],
    liveUrl: "https://fablenest-olive.vercel.app/",
  },
  {
    id: "ai-simplify",
    title: "AI-Simplify",
    category: "Extensions",
    year: "2025",
    summary:
      "Chrome extension powered by Gemini that condenses research papers, articles, and news into clear summaries.",
    details: [
      "Extracts readable page content directly in the browser for quick one-click summarization.",
      "Uses Google Gemini to turn dense long-form text into structured, easy-to-scan takeaways.",
      "Lightweight JavaScript + Tailwind CSS popup built for fast startup inside Chrome.",
    ],
    tech: ["JavaScript", "Chrome Extension", "Gemini AI", "Tailwind CSS"],
    repoUrl: "https://github.com/AvishekxD/AI-Simplify-chrome_extension",
  },
  {
    id: "leethelp",
    title: "LeetHelp",
    category: "Extensions",
    year: "2025",
    summary:
      "Chrome extension that translates LeetCode problems into blended multi-language explanations for faster comprehension.",
    details: [
      "Sits right next to problem statements so learners don't have to keep switching tabs while practicing DSA.",
      "Uses Gemini to produce approachable blended-language phrasing while keeping technical terms intact.",
      "Minimal, distraction-free UI tuned for daily problem-solving workflows.",
    ],
    tech: ["JavaScript", "Chrome Extension", "Gemini AI", "LeetCode"],
    repoUrl: "https://github.com/AvishekxD/LeetHelp",
  },
];

export const SIDE_SKILLS: string[] = [
  "UI & Interaction Design",
  "Performance Optimization",
  "Problem Solving (DSA)",
  "Prompt Engineering",
  "API Design",
  "Responsive Systems",
  "Technical Documentation",
];

export const STACK: StackGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express", "MongoDB", "REST APIs", "Clerk", "GetStream"],
  },
  {
    label: "Core & Tools",
    items: ["C++", "DSA", "Chrome Extensions", "Gemini AI", "Git & GitHub", "Cloudflare"],
  },
];
