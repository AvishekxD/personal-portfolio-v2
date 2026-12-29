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
    "I build fast, practical web apps with React, Next.js, TypeScript, and Node.js, plus AI-powered Chrome extensions that remove everyday friction.",
  about:
    "With a Master of Computer Applications (MCA) behind me, I focus on clean full-stack architecture, thoughtful UI, and strong fundamentals in data structures and system design. I enjoy taking ideas from a rough sketch to fast, reliable software people actually enjoy using.",
  atAGlance: [
    { label: "Focus", value: "Full-stack & AI tools" },
    { label: "Strength", value: "React, TypeScript, DSA" },
    { label: "Based in", value: "India · IST" },
  ],
  now: "Building AI-powered Chrome extensions and refining frontend craft.",
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Amity University Rajasthan",
      period: "2024–2026",
      focus: "Full-stack engineering, DSA (C++), and system design",
    },
    {
      degree: "Bachelor of Commerce (B.Com)",
      institution: "University of Rajasthan",
      period: "2019–2022",
      focus: "Commerce, accounting, and business fundamentals",
    },
  ],
  socials: {
    github: "https://github.com/AvishekxD",
    linkedin: "https://linkedin.com/in/avishek-meena/",
    twitter: "https://x.com/Avishekk_",
    leetcode: "https://leetcode.com/AvishekxD",
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "leethelp-2",
    title: "LeetHelp 2.0",
    category: "Extensions",
    year: "2026",
    summary:
      "Published Chrome extension to understand, visualize, and master LeetCode faster with 35 language blends, an offline DSA whiteboard, JS debugger, and Socratic coach.",
    details: [
      "Shipped on the Chrome Web Store (Manifest V3) with BYOK Gemini support for zero-backend privacy.",
      "Includes offline DSA Whiteboard Pro, BFS/DFS visual steppers, Mermaid diagrams, and a built-in JS debugger.",
      "Built-in spaced repetition keeps tricky patterns fresh without leaving LeetCode.",
    ],
    tech: ["JavaScript", "Chrome Extension", "Gemini AI", "DSA"],
    liveUrl:
      "https://chromewebstore.google.com/detail/igeogcegkljecncmlihbpidiaddmjafo",
    repoUrl: "https://github.com/AvishekxD/LeetHelp-2.0",
  },
  {
    id: "variation",
    title: "Variation (Plygraph)",
    category: "Web Apps",
    year: "2026",
    summary:
      "Local-first solo chess mastery and decision-tree studio with animated Canvas2D variation trees, blindfold drills, and FSRS repertoire training.",
    details: [
      "Parses full PGNs with variations, NAGs, clocks, and board arrows directly in the browser.",
      "Supports batch PGN autopsy, 18 annotated GM classics, and telestrator analysis tools.",
      "Exports clean variation trees and positions to SVG, 4K PNG, and A4 PDF.",
    ],
    tech: ["TypeScript", "Canvas2D", "FSRS", "PGN"],
    repoUrl: "https://github.com/AvishekxD/Variation",
  },
  {
    id: "aether",
    title: "AETHER",
    category: "Web Apps",
    year: "2026",
    summary:
      "Real-time Three.js deep-space observatory simulating Kerr black holes, solar eclipses, pulsars, supernovae, galaxies, and Saturn.",
    details: [
      "Built interactive 3D astrophysics simulations tuned for smooth real-time browser rendering.",
      "Paired visual scenes with an integrated astrophysics study guide for hands-on exploration.",
      "Deployed as a fast static web experience on Vercel.",
    ],
    tech: ["JavaScript", "Three.js", "WebGL"],
    liveUrl: "https://aether-bice-nine.vercel.app",
    repoUrl: "https://github.com/AvishekxD/AETHER-Deep_Space_Observatory",
  },
  {
    id: "prepflow",
    title: "PrepFlow",
    category: "Web Apps",
    year: "2025",
    summary:
      "Intelligent mock interview platform that simulates real-time interviews with AI to assess skills, deliver instant feedback, and boost readiness.",
    details: [
      "Guides candidates through realistic end-to-end interview sessions tailored to their target role.",
      "Generates instant structured feedback highlighting strengths, gaps, and areas to improve.",
      "Built with TypeScript and deployed live on Vercel.",
    ],
    tech: ["TypeScript", "Next.js", "AI", "Tailwind CSS"],
    liveUrl: "https://prepflow-ai-mock-interview.vercel.app",
    repoUrl: "https://github.com/AvishekxD/prepflow_ai_mock_interview",
  },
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
    liveUrl: "https://join-flow.vercel.app",
    repoUrl: "https://github.com/AvishekxD/JoinFlow",
  },
  {
    id: "statlens-for-x",
    title: "StatLens for X",
    category: "Extensions",
    year: "2026",
    summary:
      "Published Chrome extension restoring hidden timeline view counts, feed bookmarks, follower pills, and local engagement telemetry on X.",
    details: [
      "Shipped on the Chrome Web Store with a 100% local architecture and zero external API calls.",
      "Restores useful missing signals directly in the X timeline without slowing down scrolling.",
      "Tracks local engagement telemetry privately in browser storage.",
    ],
    tech: ["JavaScript", "Chrome Extension", "Local-first"],
    liveUrl:
      "https://chromewebstore.google.com/detail/bjbpihmnialhdonlhimmioajmnecaien",
    repoUrl: "https://github.com/AvishekxD/statlens-for-x",
  },
];

export const SIDE_SKILLS: string[] = [
  "UI/UX Design",
  "LaTeX / Overleaf",
  "Interaction Design",
  "Performance Optimization",
  "Problem Solving (DSA)",
  "Prompt Engineering",
  "API Design",
  "Responsive Systems",
  "Technical Documentation",
];

export interface Achievement {
  title: string;
  detail: string;
  year?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "YouTube: 8,000 subscribers & 3M views",
    detail: "Grew a channel from absolute zero in 28 days.",
    year: "28 days",
  },
  {
    title: "X: 1,000 followers",
    detail: "Built an audience from absolute zero in 13 days.",
    year: "13 days",
  },
  {
    title: "Pinterest: 250K impressions",
    detail: "Scaled organically from absolute zero in 60 days.",
    year: "60 days",
  },
];

export const STACK: StackGroup[] = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Canvas2D",
    ],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express", "MongoDB", "REST APIs", "Clerk", "GetStream"],
  },
  {
    label: "Core & Tools",
    items: [
      "C++",
      "DSA",
      "Chrome Extension",
      "Gemini AI",
      "Git & GitHub",
      "Cloudflare",
    ],
  },
];
