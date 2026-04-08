import type { TechName } from "../hero/types";

export type ProjectKind = "front-end" | "back-end";
export type ProjectCardVariant = "default" | "showcase";

export interface ProjectImage {
  alt: string;
  src: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  kind: ProjectKind;
  summary: string;
  tech: TechName[];
  variant?: ProjectCardVariant;
  image?: ProjectImage;
  gallery?: ProjectImage[];
}

export interface ProjectCardProps {
  project: ProjectItem;
  techLabels: Record<TechName, string>;
  hasGallery?: boolean;
  onOpenGallery?: (project: ProjectItem) => void;
}
