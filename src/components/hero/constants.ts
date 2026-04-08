import type { TechItem } from "./types";

export const COUNTDOWN_TARGET_ISO = "2026-03-14T09:00:00+01:00";
export const COUNTDOWN_TARGET_DATE = new Date(COUNTDOWN_TARGET_ISO);

export const HERO_CONTENT = {
  badge: "POWERED BY",
  title: "JSCONF ESPAÑA 2026",
  subtitle: "14 DE MARZO, 2026 • MADRID • LA NAVE",
  waitlistCta: "¿Quieres entrada? Apúntate a la lista de espera",
} as const;

export const SOCIAL_RUN_CONTENT = {
  title: "Social Run 5K",
  location: "Parque del Retiro, Madrid",
  dateLabel: "13 marzo · 17:30H",
  description:
    "Calienta la conferencia con una carrera suave junto a la comunidad, speakers y asistentes antes de arrancar la jornada principal.",
  attendeesLabel: "154 personas ya apuntadas",
  buttonLabel: "¡Apúntate al Running!",
} as const;

export const TECH_STACK: readonly TechItem[] = [
  {
    name: "node",
    label: "Node.js",
    shortLabel: "Nd",
    src: "/icons/node.svg",
    alt: "Node.js logo",
  },
  {
    name: "nest",
    label: "Nest.js",
    shortLabel: "Ne",
    src: "/icons/nest.svg",
    alt: "Nest.js logo",
  },
  {
    name: "vscode",
    label: "VS Code",
    shortLabel: "VS",
    src: "/icons/vscode.svg",
    alt: "VS Code logo",
  },
  {
    name: "js",
    label: "JavaScript",
    shortLabel: "JS",
    src: "/icons/js.svg",
    alt: "JavaScript logo",
  },
  {
    name: "next",
    label: "Next.js",
    shortLabel: "Nx",
    src: "/icons/next.svg",
    alt: "Next.js logo",
  },
  {
    name: "npm",
    label: "npm",
    shortLabel: "np",
    src: "/icons/npm.svg",
    alt: "npm logo",
  },
  {
    name: "github",
    label: "GitHub",
    shortLabel: "GH",
    src: "/icons/github.svg",
    alt: "GitHub logo",
  },
  {
    name: "git",
    label: "Git",
    shortLabel: "Gt",
    src: "/icons/git.svg",
    alt: "Git logo",
  },
  {
    name: "react",
    label: "React",
    shortLabel: "Re",
    src: "/icons/react.svg",
    alt: "React logo",
  },
  {
    name: "redux",
    label: "Redux",
    shortLabel: "Rx",
    src: "/icons/redux.svg",
    alt: "Redux logo",
  },
  {
    name: "zustand",
    label: "Zustand",
    shortLabel: "Zu",
    src: "/icons/zustand.svg",
    alt: "Zustand logo",
  },
  {
    name: "ts",
    label: "TypeScript",
    shortLabel: "TS",
    src: "/icons/ts.svg",
    alt: "TypeScript logo",
  },
  {
    name: "angular",
    label: "Angular",
    shortLabel: "Ng",
    src: "/icons/angular.svg",
    alt: "Angular logo",
  },
  {
    name: "vite",
    label: "Vite",
    shortLabel: "Vi",
    src: "/icons/vite.svg",
    alt: "Vite logo",
  },
  {
    name: "java",
    label: "Java",
    shortLabel: "Jv",
    src: "/icons/java.svg",
    alt: "Java logo",
  },
  {
    name: "springboot",
    label: "Spring Boot",
    shortLabel: "SB",
    src: "/icons/springboot.svg",
    alt: "Spring Boot logo",
  },
  {
    name: "android",
    label: "Android",
    shortLabel: "An",
    src: "/icons/android.svg",
    alt: "Android logo",
  },
  {
    name: "python",
    label: "Python",
    shortLabel: "Py",
    src: "/icons/python.svg",
    alt: "Python logo",
  },
  {
    name: "aws",
    label: "AWS",
    shortLabel: "AW",
    src: "/icons/aws.svg",
    alt: "AWS logo",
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
