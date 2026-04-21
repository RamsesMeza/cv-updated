import "../../styles/certifications.css";
import { CERTIFICATIONS } from "./constants";

const CertificationSection = () => {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="certifications-section relative overflow-hidden px-4 pb-24 pt-4 sm:px-6 lg:px-10"
    >
      <div className="certifications-orb certifications-orb-left" aria-hidden="true" />
      <div className="certifications-orb certifications-orb-right" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300/75">
            Formación continua
          </span>
          <h2
            id="certifications-title"
            className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
          >
            Certificaciones y cursos terminados
          </h2>
          <p className="max-w-2xl text-base leading-8 text-slate-300/78">
            Credenciales y cursos con evidencia visual, metadatos rápidos y
            acceso directo al enlace correspondiente.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((certification) => (
            <a
              key={certification.id}
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              className="certification-card group"
            >
              <div className="certification-card-media">
                <img
                  src={certification.image.src}
                  alt={certification.image.alt}
                  className="certification-card-image"
                />
                <div className="certification-card-overlay">
                  <div className="certification-card-overlay-panel">
                    <span className="certification-card-status">
                      {certification.status}
                    </span>
                    <h3 className="certification-card-title">
                      {certification.title}
                    </h3>
                    <p className="certification-card-summary">
                      {certification.summary}
                    </p>
                    <div className="certification-card-meta">
                      <span>{certification.issuer}</span>
                      <span>{certification.completedAt}</span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
