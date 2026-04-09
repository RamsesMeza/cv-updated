import { useMemo, useRef } from "react";
import TechBackground from "./TechBackground";
import { TECH_STACK } from "./constants";
import { TECH_ICON_SVGS } from "./iconSvgs";
import { useMouseProximity } from "./hooks/useMouseProximity";
import { generateTechCloud } from "./utils";
import heroPortrait from "../../assets/hero-portrait.jpeg";
import "../../styles/hero.css";
import type { HeroSectionProps } from "./types";

const RESUME_FILE_URL = `${import.meta.env.BASE_URL}ramses-meza-cv.pdf`;
const GITHUB_PROFILE_URL = "https://github.com/RamsesMeza";

const HeroSection = ({ className }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cloudItems = useMemo(() => generateTechCloud(TECH_STACK), []);
  const { mousePosition, interactionEnabled } = useMouseProximity(sectionRef);

  return (
    <section
      id="inicio"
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

            <div className="hero-actions mt-8">
              <a
                href={RESUME_FILE_URL}
                download="Ramses-Meza-CV.pdf"
                className="hero-action-button hero-action-button-primary"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="hero-action-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3V15" />
                  <path d="M7 10L12 15L17 10" />
                  <path d="M5 19H19" />
                </svg>
                Descargar CV
              </a>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="hero-action-button hero-action-button-secondary"
              >
                <span
                  aria-hidden="true"
                  className="hero-action-icon hero-action-icon-brand"
                  dangerouslySetInnerHTML={{ __html: TECH_ICON_SVGS.github }}
                />
                Ir a GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
