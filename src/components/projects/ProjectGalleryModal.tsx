import type { ProjectMedia } from "./types";

interface ProjectGalleryModalProps {
  currentIndex: number;
  media: ProjectMedia[];
  projectName: string;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSelectIndex: (index: number) => void;
}

const renderGalleryMedia = (
  media: ProjectMedia,
  className: string,
  options?: {
    autoPlay?: boolean;
    controls?: boolean;
    loop?: boolean;
    muted?: boolean;
  },
) => {
  if (media.kind === "video") {
    const {
      autoPlay = false,
      controls = false,
      loop = false,
      muted = false,
    } = options ?? {};

    return (
      <video
        aria-label={media.alt}
        src={media.src}
        poster={media.poster}
        className={className}
        autoPlay={autoPlay}
        controls={controls}
        loop={loop}
        muted={muted}
        playsInline
        preload="metadata"
      />
    );
  }

  return <img alt={media.alt} src={media.src} className={className} />;
};

const ProjectGalleryModal = ({
  currentIndex,
  media,
  projectName,
  onClose,
  onNext,
  onPrevious,
  onSelectIndex,
}: ProjectGalleryModalProps) => {
  const currentMedia = media[currentIndex];
  const hasMultipleMedia = media.length > 1;

  return (
    <div
      className="project-gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria multimedia de ${projectName}`}
      onClick={onClose}
    >
      <div
        className="project-gallery-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="project-gallery-close"
          aria-label="Cerrar galeria"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18" />
            <path d="M6 6L18 18" />
          </svg>
        </button>

        <div className="project-gallery-header">
          <div>
            <div className="project-gallery-eyebrow">Galeria</div>
            <h3 className="project-gallery-title">{projectName}</h3>
          </div>

          <div className="project-gallery-counter">
            {currentIndex + 1} / {media.length}
          </div>
        </div>

        <div className="project-gallery-stage">
          {hasMultipleMedia ? (
            <button
              type="button"
              onClick={onPrevious}
              className="project-gallery-nav project-gallery-nav-left"
              aria-label="Elemento anterior"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12.5 4.5L7 10L12.5 15.5" />
              </svg>
            </button>
          ) : null}

          <div className="project-gallery-media-frame">
            {renderGalleryMedia(currentMedia, "project-gallery-media", {
              autoPlay: true,
              controls: true,
              loop: true,
              muted: true,
            })}
          </div>

          {hasMultipleMedia ? (
            <button
              type="button"
              onClick={onNext}
              className="project-gallery-nav project-gallery-nav-right"
              aria-label="Elemento siguiente"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7.5 4.5L13 10L7.5 15.5" />
              </svg>
            </button>
          ) : null}
        </div>

        {hasMultipleMedia ? (
          <div className="project-gallery-thumbs">
            {media.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                onClick={() => onSelectIndex(index)}
                className={`project-gallery-thumb ${
                  index === currentIndex ? "project-gallery-thumb-active" : ""
                }`}
                aria-label={`Ver elemento ${index + 1}`}
              >
                {renderGalleryMedia(item, "project-gallery-thumb-media")}
                {item.kind === "video" ? (
                  <span className="project-gallery-thumb-badge">Video</span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ProjectGalleryModal;
