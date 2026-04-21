import javaCourseImage from "../../assets/projects/java-course.jpg";
import gitGithubCourseImage from "../../assets/projects/git-github-course.jpg";
import type { CertificationItem } from "./types";

const DEVTALLES_URL = "https://devtalles.com/";

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "curso-java-devtalles",
    title: "Curso de Java",
    issuer: "DevTalles",
    completedAt: "Junio 2025",
    status: "Curso finalizado",
    summary:
      "Formación enfocada en sintaxis, POO, colecciones y bases sólidas para construir software mantenible con Java.",
    href: DEVTALLES_URL,
    image: {
      alt: "Portada del curso de Java en DevTalles.",
      src: javaCourseImage,
    },
  },
  {
    id: "curso-git-github-devtalles",
    title: "Curso de Git y GitHub",
    issuer: "DevTalles",
    completedAt: "Septiembre 2025",
    status: "Curso finalizado",
    summary:
      "Recorrido práctico sobre versionado, ramas, colaboración y flujos de trabajo reales para equipos de desarrollo.",
    href: DEVTALLES_URL,
    image: {
      alt: "Portada del curso de Git y GitHub en DevTalles.",
      src: gitGithubCourseImage,
    },
  },
];
