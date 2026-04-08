import type { CSSProperties } from "react";
import { MOUSE_PROXIMITY_RADIUS, TECH_CLOUD_SEQUENCE } from "./constants";
import type { IconCenter, MousePosition, TechCloudItem, TechItem } from "./types";

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const generateTechCloud = (
  items: readonly TechItem[],
): TechCloudItem[] => {
  const itemsByName = new Map(items.map((item) => [item.name, item] as const));

  return TECH_CLOUD_SEQUENCE.map((techName, index) => {
    const seed = index + 1;
    const item = itemsByName.get(techName) ?? items[index % items.length];

    return {
      ...item,
      id: `${item.name}-${seed}`,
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
