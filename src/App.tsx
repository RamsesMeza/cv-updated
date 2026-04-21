import Navbar from "./components/navbar/Navbar";
import CertificationSection from "./components/certifications/CertificationSection";
import HeroSection from "./components/hero/HeroSection";
import ProjectDetailPage from "./components/projects/ProjectDetailPage";
import ProjectSection from "./components/projects/ProjectSection";
import { TECH_LABELS } from "./components/projects/constants";
import { getProjectBySlug, matchProjectPath } from "./components/projects/utils";
import { Link, RouterProvider, useRouter } from "./router/router";

const NotFoundPage = () => (
  <section className="flex min-h-screen items-center justify-center px-4 py-24 sm:px-6 lg:px-10">
    <div className="w-full max-w-xl rounded-[30px] border border-white/10 bg-white/[0.04] p-8 text-center shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300/75">
        Ruta no encontrada
      </span>
      <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white">
        Esta página no existe
      </h1>
      <p className="mt-4 text-base leading-8 text-slate-300/78">
        La ruta solicitada no coincide con el portfolio ni con un proyecto
        registrado.
      </p>
      <div className="mt-8 flex justify-center">
        <Link
          to="/#projects"
          className="inline-flex min-h-[3rem] items-center rounded-full border border-[#f5d84b]/18 bg-[#f5d84b]/10 px-5 text-sm font-semibold text-[#fff4ab] no-underline transition duration-200 hover:border-[#f5d84b]/28 hover:bg-[#f5d84b]/16"
        >
          Volver a proyectos
        </Link>
      </div>
    </div>
  </section>
);

const AppContent = () => {
  const { location } = useRouter();
  const projectSlug = matchProjectPath(location.pathname);

  let content = <NotFoundPage />;

  if (location.pathname === "/") {
    content = (
      <>
        <HeroSection />
        <ProjectSection />
        <CertificationSection />
      </>
    );
  } else if (projectSlug) {
    const project = getProjectBySlug(projectSlug);

    content = project ? (
      <ProjectDetailPage project={project} techLabels={TECH_LABELS} />
    ) : (
      <NotFoundPage />
    );
  }

  return (
    <main className="min-h-screen bg-[#040814] text-slate-100">
      <Navbar />
      {content}
    </main>
  );
};

function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}

export default App;
