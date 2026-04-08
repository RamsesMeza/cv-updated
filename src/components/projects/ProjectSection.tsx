import { useDeferredValue, useEffect, useRef, useState } from "react";
import "../../styles/projects.css";
import {
  PROJECT_KIND_LABELS,
  PROJECT_TECH_FILTERS,
  PROJECTS,
  TECH_LABELS,
} from "./constants";
import ProjectCard from "./ProjectCard";
import ProjectGalleryModal from "./ProjectGalleryModal";
import type { ProjectImage, ProjectItem, ProjectKind } from "./types";
import type { TechName } from "../hero/types";

type ProjectKindFilter = "all" | ProjectKind;

const normalizeSearch = (value: string): string =>
  value
    .trim()
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const getProjectGalleryImages = (project: ProjectItem): ProjectImage[] => {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }

  return project.image ? [project.image] : [];
};

const ProjectSection = () => {
  const [searchValue, setSearchValue] = useState("");
  const [activeKind, setActiveKind] = useState<ProjectKindFilter>("all");
  const [isKindFilterOpen, setIsKindFilterOpen] = useState(false);
  const [activeTechFilters, setActiveTechFilters] = useState<TechName[]>([]);
  const [isTechFilterOpen, setIsTechFilterOpen] = useState(false);
  const [activeGalleryProject, setActiveGalleryProject] = useState<ProjectItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const kindFilterRef = useRef<HTMLDivElement | null>(null);
  const techFilterRef = useRef<HTMLDivElement | null>(null);
  const deferredSearchValue = useDeferredValue(searchValue);
  const normalizedSearch = normalizeSearch(deferredSearchValue);
  const activeGalleryImages = activeGalleryProject
    ? getProjectGalleryImages(activeGalleryProject)
    : [];

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent): void => {
      if (!kindFilterRef.current?.contains(event.target as Node)) {
        setIsKindFilterOpen(false);
      }

      if (!techFilterRef.current?.contains(event.target as Node)) {
        setIsTechFilterOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsKindFilterOpen(false);
        setIsTechFilterOpen(false);
        setActiveGalleryProject(null);
      }

      if (!activeGalleryProject || activeGalleryImages.length <= 1) {
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveGalleryIndex((current) => (current + 1) % activeGalleryImages.length);
      }

      if (event.key === "ArrowLeft") {
        setActiveGalleryIndex((current) =>
          (current - 1 + activeGalleryImages.length) % activeGalleryImages.length,
        );
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeGalleryImages.length, activeGalleryProject]);

  useEffect(() => {
    if (!activeGalleryProject) {
      return;
    }

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [activeGalleryProject]);

  const toggleTechFilter = (techName: TechName): void => {
    setActiveTechFilters((current) =>
      current.includes(techName)
        ? current.filter((item) => item !== techName)
        : [...current, techName],
    );
  };

  const techFilterLabel =
    activeTechFilters.length === 0
      ? "Todas las tecnologías"
      : activeTechFilters.length === 1
        ? TECH_LABELS[activeTechFilters[0]]
        : `${activeTechFilters.length} tecnologías seleccionadas`;
  const kindFilterLabel =
    activeKind === "all" ? "Todo" : PROJECT_KIND_LABELS[activeKind];

  const openProjectGallery = (project: ProjectItem): void => {
    const images = getProjectGalleryImages(project);

    if (images.length === 0) {
      return;
    }

    setActiveGalleryProject(project);
    setActiveGalleryIndex(0);
  };

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesKind = activeKind === "all" || project.kind === activeKind;
    const matchesTech = activeTechFilters.every((techName) =>
      project.tech.includes(techName),
    );
    const haystack = normalizeSearch(
      `${project.name} ${project.summary} ${project.tech.join(" ")}`,
    );
    const matchesSearch =
      normalizedSearch.length === 0 || haystack.includes(normalizedSearch);

    return matchesKind && matchesTech && matchesSearch;
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="projects-section relative overflow-hidden px-4 pb-24 pt-12 sm:px-6 lg:px-10"
    >
      <div className="projects-orb projects-orb-left" aria-hidden="true" />
      <div className="projects-orb projects-orb-right" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300/75">
            Portfolio seleccionado
          </span>
          <h2
            id="projects-title"
            className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
          >
            Proyectos y aplicaciones
          </h2>
          <p className="max-w-2xl text-base leading-8 text-slate-300/78">
            Una grilla filtrable con trabajo de front end y back end,
            reutilizando el mismo lenguaje visual y los mismos iconos del hero.
          </p>
        </div>

        <div className="projects-panel rounded-[30px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
              <div className="grid gap-4 md:grid-cols-2 xl:flex xl:flex-1">
                <label className="project-filter-field project-search xl:min-w-[24rem] xl:flex-[1.35]">
                  <span className="project-filter-label">Buscar</span>
                  <div className="project-search-input-wrap">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="project-search-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="M16 16L21 21" />
                    </svg>
                    <input
                      value={searchValue}
                      onChange={(event) => setSearchValue(event.target.value)}
                      placeholder="Busca por nombre, descripción o tecnología"
                      className="project-search-input"
                      type="search"
                    />
                  </div>
                </label>

                <label className="project-filter-field xl:min-w-[11.5rem]">
                  <span className="project-filter-label">Tipo</span>
                  <div
                    ref={kindFilterRef}
                    className="project-multiselect-wrap"
                  >
                    <button
                      type="button"
                      onClick={() => setIsKindFilterOpen((current) => !current)}
                      className="project-multiselect-trigger"
                      aria-expanded={isKindFilterOpen}
                      aria-haspopup="true"
                    >
                      <span className="project-multiselect-value">
                        {kindFilterLabel}
                      </span>
                      <span
                        className={`project-select-chevron ${
                          isKindFilterOpen ? "project-select-chevron-open" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 7.5L10 12.5L15 7.5" />
                        </svg>
                      </span>
                    </button>

                    {isKindFilterOpen ? (
                      <div className="project-multiselect-panel">
                        <div className="project-multiselect-options">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveKind("all");
                              setIsKindFilterOpen(false);
                            }}
                            className={`project-dropdown-option ${
                              activeKind === "all"
                                ? "project-dropdown-option-active"
                                : ""
                            }`}
                          >
                            Todo
                          </button>
                          {Object.entries(PROJECT_KIND_LABELS).map(
                            ([value, label]) => (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  setActiveKind(value as ProjectKindFilter);
                                  setIsKindFilterOpen(false);
                                }}
                                className={`project-dropdown-option ${
                                  activeKind === value
                                    ? "project-dropdown-option-active"
                                    : ""
                                }`}
                              >
                                {label}
                              </button>
                            ),
                          )}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </label>

                <label className="project-filter-field xl:min-w-[12.5rem]">
                  <span className="project-filter-label">Tecnología</span>
                  <div
                    ref={techFilterRef}
                    className="project-multiselect-wrap"
                  >
                    <button
                      type="button"
                      onClick={() => setIsTechFilterOpen((current) => !current)}
                      className="project-multiselect-trigger"
                      aria-expanded={isTechFilterOpen}
                      aria-haspopup="true"
                    >
                      <span className="project-multiselect-value">
                        {techFilterLabel}
                      </span>
                      <span
                        className={`project-select-chevron ${
                          isTechFilterOpen ? "project-select-chevron-open" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 7.5L10 12.5L15 7.5" />
                        </svg>
                      </span>
                    </button>

                    {isTechFilterOpen ? (
                      <div className="project-multiselect-panel">
                        <div className="project-multiselect-header">
                          <span>Selecciona una o varias tecnologías</span>
                          <button
                            type="button"
                            onClick={() => setActiveTechFilters([])}
                            className="project-multiselect-clear"
                          >
                            Limpiar
                          </button>
                        </div>

                        <div className="project-multiselect-options">
                          {PROJECT_TECH_FILTERS.map((techName) => (
                            <label
                              key={techName}
                              className="project-multiselect-option"
                            >
                              <input
                                type="checkbox"
                                checked={activeTechFilters.includes(techName)}
                                onChange={() => toggleTechFilter(techName)}
                                className="project-multiselect-checkbox"
                              />
                              <span>{TECH_LABELS[techName]}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </label>
              </div>

              <div className="project-results-count text-sm text-slate-300/76">
                {filteredProjects.length} proyecto
                {filteredProjects.length === 1 ? "" : "s"}
              </div>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                hasGallery={getProjectGalleryImages(project).length > 0}
                onOpenGallery={openProjectGallery}
                project={project}
                techLabels={TECH_LABELS}
              />
            ))}
          </div>
        ) : (
          <div className="project-empty rounded-[28px] border border-dashed border-white/12 bg-white/[0.03] px-6 py-12 text-center text-slate-300/74">
            No hay proyectos que coincidan con esa combinación de búsqueda y
            filtros.
          </div>
        )}

        {activeGalleryProject && activeGalleryImages.length > 0 ? (
          <ProjectGalleryModal
            currentIndex={activeGalleryIndex}
            images={activeGalleryImages}
            projectName={activeGalleryProject.name}
            onClose={() => setActiveGalleryProject(null)}
            onNext={() =>
              setActiveGalleryIndex(
                (current) => (current + 1) % activeGalleryImages.length,
              )
            }
            onPrevious={() =>
              setActiveGalleryIndex(
                (current) =>
                  (current - 1 + activeGalleryImages.length) %
                  activeGalleryImages.length,
              )
            }
            onSelectIndex={setActiveGalleryIndex}
          />
        ) : null}
      </div>
    </section>
  );
};

export default ProjectSection;
