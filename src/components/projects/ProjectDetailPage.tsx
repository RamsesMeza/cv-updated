import "../../styles/projects.css";
import type { TechName } from "../hero/types";
import { PROJECT_KIND_LABELS } from "./constants";
import ProjectMediaGallery from "./ProjectMediaGallery";
import { getProjectGalleryMedia } from "./utils";
import { Link } from "../../router/router";
import type { ProjectItem } from "./types";

interface ProjectDetailPageProps {
  project: ProjectItem;
  techLabels: Record<TechName, string>;
}

const ProjectDetailPage = ({
  project,
  techLabels,
}: ProjectDetailPageProps) => {
  const media = getProjectGalleryMedia(project);
  const mediaCountLabel = media.length === 1 ? "1 demo visual" : `${media.length} demos visuales`;

  const scrollToDemo = (): void => {
    document.getElementById("project-demo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="project-detail-page relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 lg:px-10">
      <div className="projects-orb projects-orb-left" aria-hidden="true" />
      <div className="projects-orb projects-orb-right" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8">
        <Link to="/#projects" className="project-detail-back">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11.5 4.5L6 10L11.5 15.5" />
            <path d="M6.5 10H15" />
          </svg>
          Volver a proyectos
        </Link>

        <div className="project-detail-hero">
          <div className="project-detail-copy">
            <div className="project-detail-meta">
              <span className="project-detail-kind">
                {PROJECT_KIND_LABELS[project.kind]}
              </span>
              <span className="project-detail-date">{project.date.label}</span>
            </div>

            <h1 className="project-detail-title">{project.name}</h1>
            <p className="project-detail-summary">{project.summary}</p>

            <div className="project-detail-actions">
              <button
                type="button"
                onClick={scrollToDemo}
                className="project-detail-primary-action"
              >
                Ver demo
              </button>
              <Link to="/#projects" className="project-detail-secondary-action">
                Ver más proyectos
              </Link>
            </div>
          </div>

          <div className="project-detail-stats">
            <div className="project-detail-stat-card">
              <span className="project-detail-stat-label">Stack</span>
              <strong className="project-detail-stat-value">
                {project.tech.length} tecnologías
              </strong>
            </div>
            <div className="project-detail-stat-card">
              <span className="project-detail-stat-label">Contenido</span>
              <strong className="project-detail-stat-value">{mediaCountLabel}</strong>
            </div>
            <div className="project-detail-stat-card">
              <span className="project-detail-stat-label">Ruta</span>
              <strong className="project-detail-stat-value">
                /projects/{project.id}
              </strong>
            </div>
          </div>
        </div>

        <div className="project-detail-layout">
          <section
            id="project-demo"
            className="project-detail-panel project-detail-panel-gallery"
          >
            <ProjectMediaGallery media={media} projectName={project.name} />
          </section>

          <aside className="project-detail-panel project-detail-panel-sidebar">
            <div className="project-detail-sidebar-block">
              <span className="project-detail-sidebar-eyebrow">Resumen</span>
              <p className="project-detail-sidebar-copy">{project.summary}</p>
            </div>

            <div className="project-detail-sidebar-block">
              <span className="project-detail-sidebar-eyebrow">Tecnologías</span>
              <div className="project-detail-tech-grid">
                {project.tech.map((techName) => (
                  <span
                    key={`${project.id}-${techName}`}
                    className="project-detail-tech-pill"
                  >
                    {techLabels[techName]}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-detail-sidebar-block">
              <span className="project-detail-sidebar-eyebrow">Enfoque</span>
              <p className="project-detail-sidebar-copy">
                Esta vista reemplaza el modal antiguo y deja el contenido del
                proyecto en una ruta dedicada, con navegación directa y espacio
                para seguir creciendo el caso de estudio.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetailPage;
