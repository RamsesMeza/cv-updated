import type { CSSProperties } from "react";
import { MOUSE_PROXIMITY_RADIUS, TECH_CLOUD_SEQUENCE } from "./constants";
import type {
  CountdownTime,
  IconCenter,
  MousePosition,
  TechCloudItem,
  TechItem,
} from "./types";

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const seededValue = (seed: number): number => {
  const raw = Math.sin(seed * 999.91) * 43758.5453;
  return raw - Math.floor(raw);
};

const padUnit = (value: number): string => value.toString().padStart(2, "0");

export const getCountdownTime = (targetDate: Date, now = new Date()): CountdownTime => {
  const remainingMs = Math.max(targetDate.getTime() - now.getTime(), 0);
  const totalSeconds = Math.floor(remainingMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: padUnit(days),
    hours: padUnit(hours),
    minutes: padUnit(minutes),
    seconds: padUnit(seconds),
    isComplete: remainingMs === 0,
  };
};

export const generateTechCloud = (
  items: readonly TechItem[],
): TechCloudItem[] => {
  const itemsByName = new Map(items.map((item) => [item.name, item] as const));

  return TECH_CLOUD_SEQUENCE.map((techName, index) => {
    const seed = index + 1;
    const item = itemsByName.get(techName) ?? items[index % items.length];

    return {
      ...item,
      id: `${item.name}-${index}`,
      floatDistance: 3 + seededValue(seed * 8.17) * 4,
      floatDuration: 12 + seededValue(seed * 9.41) * 12,
      floatDelay: seededValue(seed * 10.37) * -10,
    };
  });
};

export const getTechIconStyle = (
  center: IconCenter,
  mousePosition: MousePosition,
  interactionEnabled: boolean,
): CSSProperties => {
  const baseOpacity = 0.08;
  const baseStyle: CSSProperties = {
    opacity: baseOpacity,
    filter: "grayscale(100%) saturate(0.82) brightness(0.9)",
    transform: "scale(1)",
    zIndex: "auto",
  };

  if (!interactionEnabled || !mousePosition.active || (center.x === 0 && center.y === 0)) {
    return baseStyle;
  }

  const distance = Math.hypot(mousePosition.x - center.x, mousePosition.y - center.y);
  const linearProximity = clamp(1 - distance / MOUSE_PROXIMITY_RADIUS, 0, 1);
  const proximity = linearProximity * linearProximity;
  const opacity = baseOpacity + linearProximity * 0.68;
  const grayscale = 100 - linearProximity * 100;
  const saturate = 0.82 + linearProximity * 0.98;
  const brightness = 0.9 + linearProximity * 0.3;
  const dropShadowAlpha = linearProximity * 0.52;
  const dropShadowBlur = 4 + linearProximity * 20;
  const scale = 1 + proximity * 0.24;

  return {
    ...baseStyle,
    opacity,
    transform: `scale(${scale})`,
    filter: `grayscale(${grayscale}%) saturate(${saturate}) brightness(${brightness}) drop-shadow(0 0 ${dropShadowBlur}px rgba(247, 223, 30, ${dropShadowAlpha}))`,
    zIndex: proximity > 0.001 ? 30 : "auto",
  };
};
