import { useDeferredValue, useState } from "react";
import "../../styles/projects.css";
import {
  PROJECT_KIND_LABELS,
  PROJECT_TECH_FILTERS,
  PROJECTS,
  TECH_LABELS,
} from "./constants";
import ProjectCard from "./ProjectCard";
import type { ProjectKind } from "./types";
import type { TechName } from "../hero/types";

type ProjectKindFilter = "all" | ProjectKind;
type TechFilter = "all" | TechName;

const normalizeSearch = (value: string): string =>
  value
    .trim()
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const ProjectSection = () => {
  const [searchValue, setSearchValue] = useState("");
  const [activeKind, setActiveKind] = useState<ProjectKindFilter>("all");
  const [activeTech, setActiveTech] = useState<TechFilter>("all");
  const deferredSearchValue = useDeferredValue(searchValue);
  const normalizedSearch = normalizeSearch(deferredSearchValue);

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesKind = activeKind === "all" || project.kind === activeKind;
    const matchesTech = activeTech === "all" || project.tech.includes(activeTech);
    const haystack = normalizeSearch(`${project.name} ${project.summary} ${project.tech.join(" ")}`);
    const matchesSearch = normalizedSearch.length === 0 || haystack.includes(normalizedSearch);

    return matchesKind && matchesTech && matchesSearch;
  });

  return (
    <section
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
            Una grilla filtrable con trabajo de front end y back end, reutilizando el mismo
            lenguaje visual y los mismos iconos del hero.
          </p>
        </div>

        <div className="projects-panel rounded-[30px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="project-search flex min-h-14 w-full items-center gap-3 rounded-[20px] border border-white/10 bg-[#07101f]/88 px-4 text-sm text-slate-200 lg:max-w-md">
                <span className="text-base text-[#f5d84b]">⌕</span>
                <input
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Busca por nombre, descripción o tecnología"
                  className="w-full border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  type="search"
                />
              </label>

              <div className="text-sm text-slate-300/76">
                {filteredProjects.length} proyecto{filteredProjects.length === 1 ? "" : "s"}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveKind("all")}
                  className={`project-filter-chip ${activeKind === "all" ? "project-filter-chip-active" : ""}`}
                >
                  Todos
                </button>
                {Object.entries(PROJECT_KIND_LABELS).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setActiveKind(value as ProjectKind)}
                    className={`project-filter-chip ${
                      activeKind === value ? "project-filter-chip-active" : ""
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTech("all")}
                  className={`project-filter-chip ${activeTech === "all" ? "project-filter-chip-active" : ""}`}
                >
                  Todas las tecnologías
                </button>
                {PROJECT_TECH_FILTERS.map((techName) => (
                  <button
                    key={techName}
                    type="button"
                    onClick={() => setActiveTech(techName)}
                    className={`project-filter-chip ${
                      activeTech === techName ? "project-filter-chip-active" : ""
                    }`}
                  >
                    {TECH_LABELS[techName]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} techLabels={TECH_LABELS} />
            ))}
          </div>
        ) : (
          <div className="project-empty rounded-[28px] border border-dashed border-white/12 bg-white/[0.03] px-6 py-12 text-center text-slate-300/74">
            No hay proyectos que coincidan con esa combinación de búsqueda y filtros.
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectSection;
