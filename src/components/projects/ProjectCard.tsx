import { useEffect, useRef, useState } from "react";
import { TECH_ICON_SVGS } from "../hero/iconSvgs";
import { PROJECT_KIND_LABELS } from "./constants";
import type { ProjectCardProps, ProjectMedia } from "./types";

const PROJECT_CARD_RADIUS = 28;
const PROJECT_CARD_TRACE_INSET = 1.1;

const renderProjectCardMedia = (media: ProjectMedia) => {
  if (media.kind === "video") {
    return (
      <video
        aria-label={media.alt}
        src={media.src}
        poster={media.poster}
        className="project-card-media-element block h-52 w-full object-cover object-top"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
    );
  }

  return (
    <img
      alt={media.alt}
      src={media.src}
      className="project-card-media-element block h-52 w-full object-cover object-top"
    />
  );
};

const ProjectCard = ({
  project,
  techLabels,
  hasGallery = false,
  onOpenGallery,
}: ProjectCardProps) => {
  const variant = project.variant ?? "default";
  const isAnchor = typeof project.anchorRank === "number";
  const isInteractive = hasGallery && onOpenGallery;
  const previewMedia = project.image ?? project.gallery?.[0];
  const cardRef = useRef<HTMLElement | null>(null);
  const [traceSize, setTraceSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!isAnchor || !cardRef.current) {
      return;
    }

    const element = cardRef.current;
    const updateTraceSize = (): void => {
      const nextWidth = Math.round(element.clientWidth);
      const nextHeight = Math.round(element.clientHeight);

      setTraceSize((current) => {
        if (current?.width === nextWidth && current?.height === nextHeight) {
          return current;
        }

        return {
          width: nextWidth,
          height: nextHeight,
        };
      });
    };

    updateTraceSize();

    const observer = new ResizeObserver(() => {
      updateTraceSize();
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isAnchor]);

  const traceWidth = traceSize?.width ?? 0;
  const traceHeight = traceSize?.height ?? 0;
  const traceRadius = Math.max(PROJECT_CARD_RADIUS - PROJECT_CARD_TRACE_INSET, 0);
  const traceRectWidth = Math.max(traceWidth - PROJECT_CARD_TRACE_INSET * 2, 0);
  const traceRectHeight = Math.max(traceHeight - PROJECT_CARD_TRACE_INSET * 2, 0);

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
      ref={cardRef}
      className={`project-card group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] text-left shadow-[0_28px_90px_-52px_rgba(0,0,0,0.9)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#f5d84b]/30 hover:bg-white/[0.065] ${
        isInteractive ? "project-card-interactive" : ""
      } ${
        isAnchor ? "project-card-anchor" : ""
      } ${
        variant === "showcase" ? "project-card-showcase" : "p-5 sm:p-6"
      }`}
      onClick={isInteractive ? () => onOpenGallery(project) : undefined}
      onKeyDown={handleKeyDown}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,216,75,0.14),transparent_36%)] opacity-80" />
      {isAnchor && traceWidth > 0 && traceHeight > 0 ? (
        <span aria-hidden="true" className="project-card-anchor-trace">
          <svg
            viewBox={`0 0 ${traceWidth} ${traceHeight}`}
            className="project-card-anchor-svg"
          >
            <rect
              x={PROJECT_CARD_TRACE_INSET}
              y={PROJECT_CARD_TRACE_INSET}
              width={traceRectWidth}
              height={traceRectHeight}
              rx={traceRadius}
              pathLength="100"
              className="project-card-anchor-path-glow"
            />
            <rect
              x={PROJECT_CARD_TRACE_INSET}
              y={PROJECT_CARD_TRACE_INSET}
              width={traceRectWidth}
              height={traceRectHeight}
              rx={traceRadius}
              pathLength="100"
              className="project-card-anchor-path"
            />
          </svg>
        </span>
      ) : null}
      <div className="relative z-[1] flex h-full flex-col gap-5">
        {variant === "showcase" && previewMedia ? (
          <div className="project-card-media-wrapper px-4 pt-4 sm:px-5 sm:pt-5">
            <div className="project-card-media overflow-hidden rounded-[22px] border border-white/10 bg-[#08101d]">
              {renderProjectCardMedia(previewMedia)}
            </div>
          </div>
        ) : null}

        <div className={`flex h-full flex-col gap-5 ${variant === "showcase" ? "px-4 pb-4 sm:px-5 sm:pb-5" : ""}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="project-card-meta">
              <span className="inline-flex h-6 items-center rounded-full border border-[#f5d84b]/18 bg-[#f5d84b]/10 px-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5d84b]">
                {PROJECT_KIND_LABELS[project.kind]}
              </span>
              <span className="project-card-date">{project.date.label}</span>
            </div>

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
