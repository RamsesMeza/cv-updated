import { TECH_STACK } from "../hero/constants";
import type { TechName } from "../hero/types";
import type { ProjectItem, ProjectKind } from "./types";
import tecnoimportsImage from "../../assets/projects/tecnoimports.png";
import tecnoimportsSecondaryImage from "../../assets/projects/tecnoimports-2.png";
import causaNaturaMediaImage from "../../assets/projects/causanatura-media.png";
import causaNaturaMediaSecondaryImage from "../../assets/projects/causanatura-media-secondary.png";
import causaNaturaMediaThirdImage from "../../assets/projects/causanatura-media-third.png";
import inseelImage from "../../assets/projects/inseel.jpeg";
import inseelSecondaryImage from "../../assets/projects/inseel-secondary.png";
import inseelThirdImage from "../../assets/projects/inseel-third.png";
import notarySystemImage from "../../assets/projects/notary-system.jpeg";
import notarySystemSecondaryImage from "../../assets/projects/notary-system-2.jpeg";
import javaCourseImage from "../../assets/projects/java-course.jpg";
import gitGithubCourseImage from "../../assets/projects/git-github-course.jpg";

const PROJECT_VIDEO_DEMO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  "back-end": "Back end",
  "front-end": "Front end",
  fullstack: "Fullstack",
  courses: "Cursos",
};

export const TECH_LABELS = Object.fromEntries(
  TECH_STACK.map(({ name, label }) => [name, label]),
) as Record<TechName, string>;

export const PROJECTS: ProjectItem[] = [
  {
    id: "demo-card-con-video",
    name: "Demo de tarjeta con video",
    date: {
      label: "2026",
      value: "2026-04",
    },
    kind: "front-end",
    summary:
      "Ejemplo visual para validar tarjetas showcase con video autoplay, poster y galeria mixta entre imagenes y video.",
    tech: ["react", "ts", "vite", "css"],
    variant: "showcase",
    image: {
      kind: "video",
      alt: "Video de ejemplo para la tarjeta showcase con soporte multimedia.",
      src: PROJECT_VIDEO_DEMO_URL,
      poster: causaNaturaMediaImage,
    },
    gallery: [
      {
        kind: "video",
        alt: "Video de ejemplo para la tarjeta showcase con soporte multimedia.",
        src: PROJECT_VIDEO_DEMO_URL,
        poster: causaNaturaMediaImage,
      },
      {
        alt: "Poster usado como respaldo visual para la demo de video.",
        src: causaNaturaMediaImage,
      },
      {
        alt: "Vista secundaria para probar una galeria combinada de imagen y video.",
        src: causaNaturaMediaSecondaryImage,
      },
    ],
  },
  {
    id: "tienda-corporativa-inseel",
    name: "Tienda Corporativa Inseel",
    date: {
      label: "2023",
      value: "2023-10",
    },
    kind: "front-end",
    summary:
      "Diseno y lanzamiento de inseel.com con WooCommerce, pagos e inventario; definio el sistema de marca y acelero iteraciones usando Elementor.",
    tech: ["wordpress", "woocommerce", "html", "css"],
    anchorRank: 3,
    variant: "showcase",
    image: {
      alt: "Vista principal de Inseel con slider de alarmas, categorias destacadas y formas de pago.",
      src: inseelImage,
    },
    gallery: [
      {
        alt: "Vista principal de Inseel con slider de alarmas, categorias destacadas y formas de pago.",
        src: inseelImage,
      },
      {
        alt: "Vista secundaria de Inseel con listado de productos, filtros laterales y buscador de tienda.",
        src: inseelSecondaryImage,
      },
      {
        alt: "Vista adicional de Inseel con seccion institucional, clientes y bloques de credibilidad comercial.",
        src: inseelThirdImage,
      },
    ],
  },
  {
    id: "e-commerce-tecnoimports",
    name: "E-commerce Tecnoimports",
    date: {
      label: "2023",
      value: "2023-04",
    },
    kind: "front-end",
    summary:
      "Tienda WordPress/WooCommerce personalizada replicando la identidad de marca y ofreciendo una UX consistente en desktop y movil.",
    tech: ["wordpress", "woocommerce", "php", "html", "css"],
    variant: "showcase",
    image: {
      alt: "Vista principal del e-commerce Tecnoimports con promocion de equipos nuevos y stock disponible.",
      src: tecnoimportsSecondaryImage,
    },
    gallery: [
      {
        alt: "Vista principal del e-commerce Tecnoimports con promocion de equipos nuevos y stock disponible.",
        src: tecnoimportsSecondaryImage,
      },
      {
        alt: "Vista alternativa de Tecnoimports con slider promocional y productos destacados.",
        src: tecnoimportsImage,
      },
    ],
  },
  {
    id: "rediseno-causanatura-media",
    name: "Rediseño Causanatura Media",
    date: {
      label: "2024",
      value: "2024-11",
    },
    kind: "fullstack",
    summary:
      "Migracion de WordPress a un stack moderno con Next.js, Strapi y hosting en AWS; entrego mejor rendimiento, soporte multilingue y flujos de contenido mantenibles.",
    tech: ["next", "strapi", "postgresql", "aws"],
    anchorRank: 1,
    variant: "showcase",
    image: {
      alt: "Vista principal de Causa Natura Media con portada editorial, menu superior y modulos destacados.",
      src: causaNaturaMediaImage,
    },
    gallery: [
      {
        alt: "Vista principal de Causa Natura Media con portada editorial, menu superior y modulos destacados.",
        src: causaNaturaMediaImage,
      },
      {
        alt: "Vista secundaria de Causa Natura Media con tarjetas editoriales, categorias y paginacion.",
        src: causaNaturaMediaSecondaryImage,
      },
      {
        alt: "Vista adicional de Causa Natura Media con encabezado editorial y listado de publicaciones de actualidad.",
        src: causaNaturaMediaThirdImage,
      },
    ],
  },
  {
    id: "sistema-de-adeudos-notariales",
    name: "Sistema de adeudos notariales",
    date: {
      label: "2024",
      value: "2024-05",
    },
    kind: "fullstack",
    summary:
      "Plataforma de autoservicio para validar adeudos de agua en minutos; las constancias PDF automatizadas redujeron 80% el procesamiento manual.",
    tech: ["springboot", "jwt", "mysql", "react", "antdesign"],
    anchorRank: 2,
    variant: "showcase",
    image: {
      alt: "Vista principal del sistema notarial con inicio de sesion para consulta de adeudos.",
      src: notarySystemImage,
    },
    gallery: [
      {
        alt: "Vista principal del sistema notarial con inicio de sesion para consulta de adeudos.",
        src: notarySystemImage,
      },
      {
        alt: "Vista operativa del sistema notarial con tabla de consultas, saldos y propietarios.",
        src: notarySystemSecondaryImage,
      },
    ],
  },
  {
    id: "curso-de-java-devtalles",
    name: "Curso de Java en DevTalles",
    date: {
      label: "2025",
      value: "2025-06",
    },
    kind: "courses",
    summary:
      "Curso publicado en DevTalles.com para cubrir sintaxis, POO, colecciones y bases solidas de Java con ejercicios guiados, ejemplos claros y enfoque practico para acelerar el aprendizaje.",
    tech: ["java"],
    variant: "showcase",
    image: {
      alt: "Portada del curso de Java en DevTalles.",
      src: javaCourseImage,
    },
  },
  {
    id: "curso-de-git-y-github-devtalles",
    name: "Curso de Git y GitHub en DevTalles",
    date: {
      label: "2025",
      value: "2025-09",
    },
    kind: "courses",
    summary:
      "Curso enfocado en control de versiones, ramas, colaboracion y flujos de trabajo reales con Git y GitHub, orientado a acelerar equipos y mejorar la calidad de entrega.",
    tech: ["git", "github"],
    variant: "showcase",
    image: {
      alt: "Portada del curso de Git y GitHub en DevTalles.",
      src: gitGithubCourseImage,
    },
  },
  {
    id: "plataforma-de-gestion-de-cursos",
    name: "Plataforma de Gestión de Cursos",
    date: {
      label: "2021",
      value: "2021-03",
    },
    kind: "back-end",
    summary:
      "Modulos MVC en .NET para orquestar flujos de estudiantes, instructores y documentos; habilito CRUD completo con validaciones robustas y almacenamiento en S3.",
    tech: ["dotnet", "aws"],
  },
  {
    id: "plataforma-de-certificacion-286",
    name: "Plataforma de Certificación 286",
    date: {
      label: "2022",
      value: "2022-08",
    },
    kind: "fullstack",
    summary:
      "APIs modulares en Node.js y Express con SPA en React/Redux y CI/CD sobre AWS; automatizo despliegues con Docker y GitHub Actions para acortar releases.",
    tech: ["node", "express", "react", "redux", "aws", "docker", "github"],
  },
];

const projectTechNames = new Set<TechName>();
const projectKinds = new Set<ProjectKind>();

for (const project of PROJECTS) {
  projectKinds.add(project.kind);

  for (const techName of project.tech) {
    projectTechNames.add(techName);
  }
}

export const PROJECT_KIND_FILTERS = Array.from(projectKinds).sort((left, right) =>
  PROJECT_KIND_LABELS[left].localeCompare(PROJECT_KIND_LABELS[right]),
);

export const PROJECT_TECH_FILTERS = Array.from(projectTechNames).sort((left, right) =>
  TECH_LABELS[left].localeCompare(TECH_LABELS[right]),
);
