import { TECH_STACK } from "../hero/constants";
import type { TechName } from "../hero/types";
import type { ProjectItem, ProjectKind } from "./types";
import devPulseDashboardImage from "../../assets/projects/devpulse-dashboard.svg";
import devPulseDashboardAnalyticsImage from "../../assets/projects/devpulse-dashboard-analytics.svg";
import devPulseDashboardMobileImage from "../../assets/projects/devpulse-dashboard-mobile.svg";
import bookingsCoreApiImage from "../../assets/projects/bookings-core-api.svg";
import commerceControlImage from "../../assets/projects/commerce-control.svg";
import identityGatewayImage from "../../assets/projects/identity-gateway.svg";
import metricsStudioImage from "../../assets/projects/metrics-studio.svg";
import automationLabImage from "../../assets/projects/automation-lab.svg";

export const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  "back-end": "Back end",
  "front-end": "Front end",
};

export const TECH_LABELS = Object.fromEntries(
  TECH_STACK.map(({ name, label }) => [name, label]),
) as Record<TechName, string>;

export const PROJECTS: ProjectItem[] = [
  {
    id: "devpulse-dashboard",
    name: "DevPulse Dashboard",
    kind: "front-end",
    summary:
      "Panel analítico para seguir releases, métricas de producto y actividad de usuarios en tiempo real.",
    tech: ["react", "ts", "vite", "zustand"],
    variant: "showcase",
    image: {
      alt: "Vista principal del dashboard DevPulse con métricas y tarjetas de seguimiento.",
      src: devPulseDashboardImage,
    },
    gallery: [
      {
        alt: "Vista principal del dashboard DevPulse con métricas y tarjetas de seguimiento.",
        src: devPulseDashboardImage,
      },
      {
        alt: "Vista de analítica avanzada de DevPulse con gráficos comparativos.",
        src: devPulseDashboardAnalyticsImage,
      },
      {
        alt: "Vista responsive de DevPulse con panel móvil y resumen ejecutivo.",
        src: devPulseDashboardMobileImage,
      },
    ],
  },
  {
    id: "bookings-core-api",
    name: "Bookings Core API",
    kind: "back-end",
    summary:
      "Servicio para reservas, disponibilidad y confirmaciones con reglas de negocio y despliegue en cloud.",
    tech: ["java", "springboot", "aws", "github"],
    variant: "showcase",
    image: {
      alt: "Vista de Bookings Core API con estado de reservas, jobs y métricas operativas.",
      src: bookingsCoreApiImage,
    },
  },
  {
    id: "commerce-control",
    name: "Commerce Control",
    kind: "front-end",
    summary:
      "Aplicación interna para operaciones e inventario con workflows rápidos para soporte y logística.",
    tech: ["next", "react", "ts", "redux"],
    variant: "showcase",
    image: {
      alt: "Vista de Commerce Control con navegación lateral, estado de pedidos y tareas.",
      src: commerceControlImage,
    },
  },
  {
    id: "identity-gateway",
    name: "Identity Gateway",
    kind: "back-end",
    summary:
      "Gateway de autenticación y permisos para consolidar login, emisión de tokens y auditoría.",
    tech: ["node", "nest", "aws", "git"],
    variant: "showcase",
    image: {
      alt: "Vista de Identity Gateway con panel de seguridad, permisos y auditoría.",
      src: identityGatewayImage,
    },
  },
  {
    id: "metrics-studio",
    name: "Metrics Studio",
    kind: "front-end",
    summary:
      "Workspace visual para explorar funnels, cohortes y rendimiento comercial con foco en claridad de datos.",
    tech: ["angular", "ts", "vite", "npm"],
    variant: "showcase",
    image: {
      alt: "Vista de Metrics Studio con panel de KPIs y gráficos comparativos.",
      src: metricsStudioImage,
    },
  },
  {
    id: "automation-lab",
    name: "Automation Lab",
    kind: "back-end",
    summary:
      "Backend orientado a jobs programados, integraciones y automatización operativa entre servicios.",
    tech: ["python", "aws", "node", "github"],
    variant: "showcase",
    image: {
      alt: "Vista de Automation Lab con pipelines, workers y estados de ejecución.",
      src: automationLabImage,
    },
  },
];

const projectTechNames = new Set<TechName>();

for (const project of PROJECTS) {
  for (const techName of project.tech) {
    projectTechNames.add(techName);
  }
}

export const PROJECT_TECH_FILTERS = Array.from(projectTechNames).sort((left, right) =>
  TECH_LABELS[left].localeCompare(TECH_LABELS[right]),
);
