import type { TechName } from "../hero/types";

export type ProjectKind = "front-end" | "back-end" | "fullstack" | "courses";
export type ProjectCardVariant = "default" | "showcase";

export interface ProjectDate {
  label: string;
  value: string;
}

export interface ProjectImage {
  kind?: "image";
  alt: string;
  src: string;
}

export interface ProjectVideo {
  kind: "video";
  alt: string;
  src: string;
  poster?: string;
}

export type ProjectMedia = ProjectImage | ProjectVideo;

export interface ProjectItem {
  id: string;
  name: string;
  date: ProjectDate;
  kind: ProjectKind;
  summary: string;
  tech: TechName[];
  anchorRank?: number;
  variant?: ProjectCardVariant;
  image?: ProjectMedia;
  gallery?: ProjectMedia[];
}

export interface ProjectCardProps {
  project: ProjectItem;
  techLabels: Record<TechName, string>;
  hasGallery?: boolean;
  onOpenGallery?: (project: ProjectItem) => void;
}
