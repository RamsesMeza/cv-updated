import Navbar from "./components/navbar/Navbar";
import HeroSection from "./components/hero/HeroSection";
import ProjectSection from "./components/projects/ProjectSection";

function App() {
  return (
    <main className="min-h-screen bg-[#040814] text-slate-100">
      <Navbar />
      <HeroSection />
      <ProjectSection />
    </main>
  );
}

export default App;
