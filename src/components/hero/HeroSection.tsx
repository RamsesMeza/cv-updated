import { useMemo, useRef } from "react";
import TechBackground from "./TechBackground";
import { TECH_STACK } from "./constants";
import { useMouseProximity } from "./hooks/useMouseProximity";
import { generateTechCloud } from "./utils";
import "../../styles/hero.css";
import type { HeroSectionProps } from "./types";

const HeroSection = ({ className }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cloudItems = useMemo(() => generateTechCloud(TECH_STACK), []);
  const { mousePosition, interactionEnabled } = useMouseProximity(sectionRef);

  return (
    <section
      aria-labelledby="hero-title"
      className={`bg-hero-radial relative flex min-h-[80vh] items-center justify-center overflow-hidden pb-10 pt-28 sm:pt-28 ${className ?? ""}`}
    >
      <div ref={sectionRef} className="absolute inset-0">
        <div className="hero-grid-overlay absolute inset-0 opacity-70" />
        <TechBackground
          items={cloudItems}
          mousePosition={mousePosition}
          interactionEnabled={interactionEnabled}
        />
      </div>
    </section>
  );
};

export default HeroSection;
