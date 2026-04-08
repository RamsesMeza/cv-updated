import type { TechItem } from "./types";

export const TECH_STACK: readonly TechItem[] = [
  {
    name: "node",
    label: "Node.js",
  },
  {
    name: "nest",
    label: "Nest.js",
  },
  {
    name: "vscode",
    label: "VS Code",
  },
  {
    name: "js",
    label: "JavaScript",
  },
  {
    name: "next",
    label: "Next.js",
  },
  {
    name: "npm",
    label: "npm",
  },
  {
    name: "github",
    label: "GitHub",
  },
  {
    name: "git",
    label: "Git",
  },
  {
    name: "react",
    label: "React",
  },
  {
    name: "redux",
    label: "Redux",
  },
  {
    name: "zustand",
    label: "Zustand",
  },
  {
    name: "ts",
    label: "TypeScript",
  },
  {
    name: "angular",
    label: "Angular",
  },
  {
    name: "vite",
    label: "Vite",
  },
  {
    name: "java",
    label: "Java",
  },
  {
    name: "springboot",
    label: "Spring Boot",
  },
  {
    name: "android",
    label: "Android",
  },
  {
    name: "python",
    label: "Python",
  },
  {
    name: "aws",
    label: "AWS",
  },
] as const;

const TECH_CLOUD_SEQUENCE_BASE = [
  "node",
  "nest",
  "vscode",
  "js",
  "next",
  "npm",
  "github",
  "git",
  "react",
  "redux",
  "zustand",
  "ts",
  "angular",
  "vite",
  "java",
  "springboot",
  "android",
  "python",
  "aws",
  "react",
  "ts",
  "node",
  "next",
  "git",
  "redux",
  "python",
  "aws",
  "vscode",
  "github",
  "npm",
  "java",
  "vite",
  "js",
  "springboot",
  "angular",
  "android",
  "zustand",
  "nest",
  "node",
  "react",
] as const;

export const TECH_CLOUD_SEQUENCE = [
  ...TECH_CLOUD_SEQUENCE_BASE,
  ...TECH_CLOUD_SEQUENCE_BASE,
  ...TECH_CLOUD_SEQUENCE_BASE,
  ...TECH_CLOUD_SEQUENCE_BASE.slice(0, 28),
] as const;

export const TECH_CLOUD_TOTAL = TECH_CLOUD_SEQUENCE.length;
export const MOUSE_PROXIMITY_RADIUS = 320;
