export type TechName =
  | "dotnet"
  | "node"
  | "nest"
  | "vscode"
  | "js"
  | "html"
  | "css"
  | "php"
  | "jwt"
  | "mysql"
  | "next"
  | "npm"
  | "github"
  | "git"
  | "express"
  | "docker"
  | "react"
  | "redux"
  | "antdesign"
  | "zustand"
  | "ts"
  | "angular"
  | "vite"
  | "java"
  | "springboot"
  | "android"
  | "python"
  | "aws"
  | "strapi"
  | "postgresql"
  | "wordpress"
  | "woocommerce";

export interface TechItem {
  name: TechName;
  label: string;
}

export interface TechCloudItem extends TechItem {
  id: string;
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
