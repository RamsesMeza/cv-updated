import { PROJECTS } from "./constants";
import type { ProjectItem, ProjectMedia } from "./types";

export const normalizeSearch = (value: string): string =>
  value
    .trim()
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const getProjectDateValue = (value: string): number => {
  const [year, month] = value.split("-").map(Number);

  return Date.UTC(year, (month ?? 1) - 1, 1);
};

const compareProjectsByDateDesc = (left: ProjectItem, right: ProjectItem): number => {
  const dateDifference =
    getProjectDateValue(right.date.value) - getProjectDateValue(left.date.value);

  if (dateDifference !== 0) {
    return dateDifference;
  }

  return left.name.localeCompare(right.name);
};

const compareAnchorProjects = (left: ProjectItem, right: ProjectItem): number => {
  const rankDifference =
    (left.anchorRank ?? Number.MAX_SAFE_INTEGER) -
    (right.anchorRank ?? Number.MAX_SAFE_INTEGER);

  if (rankDifference !== 0) {
    return rankDifference;
  }

  return compareProjectsByDateDesc(left, right);
};

export const compareDisplayedProjects = (left: ProjectItem, right: ProjectItem): number => {
  const leftIsAnchor = left.anchorRank !== undefined;
  const rightIsAnchor = right.anchorRank !== undefined;

  if (leftIsAnchor && rightIsAnchor) {
    return compareAnchorProjects(left, right);
  }

  if (leftIsAnchor) {
    return -1;
  }

  if (rightIsAnchor) {
    return 1;
  }

  return compareProjectsByDateDesc(left, right);
};

export const getProjectGalleryMedia = (project: ProjectItem): ProjectMedia[] => {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }

  return project.image ? [project.image] : [];
};

export const getProjectPath = (projectSlug: string): string => `/projects/${projectSlug}`;

export const matchProjectPath = (pathname: string): string | null => {
  const matchedPath = pathname.match(/^\/projects\/([^/]+)$/);

  return matchedPath ? decodeURIComponent(matchedPath[1]) : null;
};

export const getProjectBySlug = (projectSlug: string): ProjectItem | undefined =>
  PROJECTS.find((project) => project.id === projectSlug);
