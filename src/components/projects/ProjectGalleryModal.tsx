import type { ProjectImage } from "./types";

interface ProjectGalleryModalProps {
  currentIndex: number;
  images: ProjectImage[];
  projectName: string;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSelectIndex: (index: number) => void;
}

const ProjectGalleryModal = ({
  currentIndex,
  images,
  projectName,
  onClose,
  onNext,
  onPrevious,
  onSelectIndex,
}: ProjectGalleryModalProps) => {
  const currentImage = images[currentIndex];
  const hasMultipleImages = images.length > 1;

  return (
    <div
      className="project-gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria de imagenes de ${projectName}`}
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
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        <div className="project-gallery-stage">
          {hasMultipleImages ? (
            <button
              type="button"
              onClick={onPrevious}
              className="project-gallery-nav project-gallery-nav-left"
              aria-label="Imagen anterior"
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

          <div className="project-gallery-image-frame">
            <img
              alt={currentImage.alt}
              src={currentImage.src}
              className="project-gallery-image"
            />
          </div>

          {hasMultipleImages ? (
            <button
              type="button"
              onClick={onNext}
              className="project-gallery-nav project-gallery-nav-right"
              aria-label="Imagen siguiente"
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

        {hasMultipleImages ? (
          <div className="project-gallery-thumbs">
            {images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => onSelectIndex(index)}
                className={`project-gallery-thumb ${
                  index === currentIndex ? "project-gallery-thumb-active" : ""
                }`}
                aria-label={`Ver imagen ${index + 1}`}
              >
                <img
                  alt=""
                  src={image.src}
                  className="project-gallery-thumb-image"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ProjectGalleryModal;
