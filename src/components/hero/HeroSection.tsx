import { useMemo, useRef } from "react";
import TechBackground from "./TechBackground";
import { TECH_STACK } from "./constants";
import { useMouseProximity } from "./hooks/useMouseProximity";
import { generateTechCloud } from "./utils";
import heroPortrait from "../../assets/hero-portrait.jpeg";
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

      <div className="relative z-20 mx-auto flex w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="hero-content-grid grid w-full items-center gap-12 lg:grid-cols-[minmax(300px,360px)_minmax(0,1fr)] lg:gap-16">
          <div className="hero-portrait-wrap mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-[360px]">
            <div className="hero-portrait-orbit hero-portrait-orbit-one" aria-hidden="true" />
            <div className="hero-portrait-orbit hero-portrait-orbit-two" aria-hidden="true" />

            <div className="hero-portrait-frame">
              <div className="hero-portrait-inner">
                <img
                  src={heroPortrait}
                  alt="Retrato profesional."
                  className="hero-portrait-image"
                />
              </div>
            </div>
          </div>

          <div className="max-w-2xl justify-self-end text-left">
            <span className="inline-flex items-center rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-sky-100/80">
              Perfil profesional
            </span>
            <h1
              id="hero-title"
              className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl"
            >
              Construyo productos web con criterio visual y solidez técnica.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300/82 sm:text-lg">
              Combino interfaces claras, lógica robusta y una ejecución enfocada
              en rendimiento, mantenibilidad y experiencia de usuario.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
