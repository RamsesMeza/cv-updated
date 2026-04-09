import { useEffect, useState } from "react";
import type { ProjectMedia } from "./types";

interface ProjectMediaGalleryProps {
  media: ProjectMedia[];
  projectName: string;
}

const renderGalleryMedia = (
  mediaItem: ProjectMedia,
  className: string,
  options?: {
    autoPlay?: boolean;
    controls?: boolean;
    loop?: boolean;
    muted?: boolean;
  },
) => {
  if (mediaItem.kind === "video") {
    const {
      autoPlay = false,
      controls = false,
      loop = false,
      muted = false,
    } = options ?? {};

    return (
      <video
        aria-label={mediaItem.alt}
        src={mediaItem.src}
        poster={mediaItem.poster}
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

  return <img alt={mediaItem.alt} src={mediaItem.src} className={className} />;
};

const ProjectMediaGallery = ({
  media,
  projectName,
}: ProjectMediaGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleMedia = media.length > 1;
  const currentMedia = media[currentIndex];

  useEffect(() => {
    setCurrentIndex(0);
  }, [media]);

  useEffect(() => {
    if (media.length <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "ArrowRight") {
        setCurrentIndex((current) => (current + 1) % media.length);
      }

      if (event.key === "ArrowLeft") {
        setCurrentIndex((current) => (current - 1 + media.length) % media.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [media.length]);

  if (!currentMedia) {
    return (
      <div className="project-detail-empty-media">
        No hay demo visual disponible para este proyecto.
      </div>
    );
  }

  return (
    <div className="project-detail-gallery-shell">
      <div className="project-gallery-header">
        <div>
          <div className="project-gallery-eyebrow">Demo</div>
          <h2 className="project-gallery-title">{projectName}</h2>
        </div>

        <div className="project-gallery-counter">
          {currentIndex + 1} / {media.length}
        </div>
      </div>

      <div className="project-gallery-stage">
        {hasMultipleMedia ? (
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((current) => (current - 1 + media.length) % media.length)
            }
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
            onClick={() => setCurrentIndex((current) => (current + 1) % media.length)}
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
              onClick={() => setCurrentIndex(index)}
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
  );
};

export default ProjectMediaGallery;
