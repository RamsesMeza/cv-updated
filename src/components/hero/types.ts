export type TechName =
  | "node"
  | "nest"
  | "vscode"
  | "js"
  | "next"
  | "npm"
  | "github"
  | "git"
  | "react"
  | "redux"
  | "zustand"
  | "ts"
  | "angular"
  | "vite"
  | "java"
  | "springboot"
  | "android"
  | "python"
  | "aws";

export interface TechItem {
  name: TechName;
  label: string;
  shortLabel: string;
  src: string;
  alt: string;
}

export interface TechCloudItem extends TechItem {
  id: string;
  floatDistance: number;
  floatDuration: number;
  floatDelay: number;
}

export interface MousePosition {
  x: number;
  y: number;
  active: boolean;
}

export interface IconCenter {
  x: number;
  y: number;
}

export interface ContainerBounds {
  width: number;
  height: number;
}

export interface CountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isComplete: boolean;
}

export interface HeroSectionProps {
  className?: string;
}

export interface TechBackgroundProps {
  items: readonly TechCloudItem[];
  mousePosition: MousePosition;
  interactionEnabled: boolean;
}

export interface TechIconProps {
  item: TechCloudItem;
  mousePosition: MousePosition;
  interactionEnabled: boolean;
}

export interface CountdownProps {
  time: CountdownTime;
}

export interface PoweredByBadgeProps {
  text: string;
}

export interface WaitlistButtonProps {
  label: string;
}

export interface SocialRunCardProps {
  title: string;
  location: string;
  dateLabel: string;
  description: string;
  attendeesLabel: string;
  buttonLabel: string;
}
