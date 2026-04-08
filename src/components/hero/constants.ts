import type { TechItem } from "./types";

export const TECH_STACK: readonly TechItem[] = [
  {
    name: "dotnet",
    label: ".NET",
  },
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
    name: "html",
    label: "HTML",
  },
  {
    name: "css",
    label: "CSS",
  },
  {
    name: "php",
    label: "PHP",
  },
  {
    name: "jwt",
    label: "JWT",
  },
  {
    name: "mysql",
    label: "MySQL",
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
    name: "express",
    label: "Express",
  },
  {
    name: "docker",
    label: "Docker",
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
    name: "antdesign",
    label: "Ant Design",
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
  {
    name: "strapi",
    label: "Strapi",
  },
  {
    name: "postgresql",
    label: "PostgreSQL",
  },
  {
    name: "wordpress",
    label: "WordPress",
  },
  {
    name: "woocommerce",
    label: "WooCommerce",
  },
] as const;

const TECH_CLOUD_SEQUENCE_BASE = [
  "dotnet",
  "node",
  "nest",
  "vscode",
  "js",
  "html",
  "css",
  "php",
  "jwt",
  "mysql",
  "next",
  "npm",
  "github",
  "git",
  "express",
  "docker",
  "react",
  "redux",
  "antdesign",
  "zustand",
  "ts",
  "angular",
  "vite",
  "java",
  "springboot",
  "android",
  "python",
  "aws",
  "strapi",
  "postgresql",
  "wordpress",
  "woocommerce",
  "react",
  "ts",
  "dotnet",
  "node",
  "next",
  "git",
  "redux",
  "python",
  "aws",
  "vscode",
  "github",
  "express",
  "docker",
  "npm",
  "java",
  "vite",
  "js",
  "springboot",
  "angular",
  "android",
  "html",
  "css",
  "php",
  "jwt",
  "mysql",
  "zustand",
  "antdesign",
  "strapi",
  "postgresql",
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
