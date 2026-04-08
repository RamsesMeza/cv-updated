import { TECH_ICON_SVGS } from "../hero/iconSvgs";
import { PROJECT_KIND_LABELS } from "./constants";
import type { ProjectCardProps } from "./types";

const ProjectCard = ({
  project,
  techLabels,
  hasGallery = false,
  onOpenGallery,
}: ProjectCardProps) => {
  const variant = project.variant ?? "default";
  const isInteractive = hasGallery && onOpenGallery;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>): void => {
    if (!isInteractive) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenGallery(project);
    }
  };

  return (
    <article
      className={`project-card group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] text-left shadow-[0_28px_90px_-52px_rgba(0,0,0,0.9)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#f5d84b]/30 hover:bg-white/[0.065] ${
        isInteractive ? "project-card-interactive" : ""
      } ${
        variant === "showcase" ? "project-card-showcase" : "p-5 sm:p-6"
      }`}
      onClick={isInteractive ? () => onOpenGallery(project) : undefined}
      onKeyDown={handleKeyDown}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,216,75,0.14),transparent_36%)] opacity-80" />
      <div className="relative z-[1] flex h-full flex-col gap-5">
        {variant === "showcase" && project.image ? (
          <div className="project-card-media-wrapper px-4 pt-4 sm:px-5 sm:pt-5">
            <div className="project-card-media overflow-hidden rounded-[22px] border border-white/10 bg-[#08101d]">
              <img
                alt={project.image.alt}
                src={project.image.src}
                className="block h-52 w-full object-cover object-top"
              />
            </div>
          </div>
        ) : null}

        <div className={`flex h-full flex-col gap-5 ${variant === "showcase" ? "px-4 pb-4 sm:px-5 sm:pb-5" : ""}`}>
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex h-6 items-center rounded-full border border-[#f5d84b]/18 bg-[#f5d84b]/10 px-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5d84b]">
              {PROJECT_KIND_LABELS[project.kind]}
            </span>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {project.tech.map((techName) => (
                <span
                  key={`${project.id}-${techName}`}
                  title={techLabels[techName]}
                  aria-label={techLabels[techName]}
                  className="project-tech-icon inline-flex h-6 w-6 items-center justify-center text-white/88 transition duration-200 group-hover:text-white"
                >
                  <span
                    aria-hidden="true"
                    className="project-tech-icon-svg block h-full w-full"
                    dangerouslySetInnerHTML={{ __html: TECH_ICON_SVGS[techName] }}
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white">
              {project.name}
            </h3>
            <p className="max-w-[48ch] text-sm leading-7 text-slate-300/82">
              {project.summary}
            </p>
            {isInteractive ? (
              <div className="project-card-gallery-hint">
                Haz clic para abrir la galeria
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
