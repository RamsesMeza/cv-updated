import { useEffect, useState } from "react";
import "../../styles/navbar.css";

const NAV_LINKS = [
  {
    href: "#inicio",
    id: "inicio",
    label: "Inicio",
  },
  {
    href: "#projects",
    id: "projects",
    label: "Proyectos",
  },
] as const;

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<(typeof NAV_LINKS)[number]["id"]>("inicio");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id as (typeof NAV_LINKS)[number]["id"]);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.55],
      },
    );

    NAV_LINKS.forEach(({ id }) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleResize = (): void => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  const handleLinkClick = (): void => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar-root">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div
          className={`navbar-shell ${isScrolled ? "navbar-shell-scrolled" : ""}`}
        >
          <a href="#inicio" className="navbar-brand" onClick={handleLinkClick}>
            <span className="navbar-brand-mark" aria-hidden="true">
              CV
            </span>
            <span className="navbar-brand-copy">
              <span className="navbar-brand-label">Portfolio</span>
              <span className="navbar-brand-subtitle">Front end y fullstack</span>
            </span>
          </a>

          <nav className="navbar-links" aria-label="Navegacion principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`navbar-link ${isActive ? "navbar-link-active" : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <a href="#projects" className="navbar-cta">
              Ver proyectos
            </a>
          </div>

          <button
            type="button"
            className={`navbar-menu-button ${isMenuOpen ? "navbar-menu-button-open" : ""}`}
            aria-expanded={isMenuOpen}
            aria-controls="navbar-mobile-panel"
            aria-label={isMenuOpen ? "Cerrar menu de navegacion" : "Abrir menu de navegacion"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          id="navbar-mobile-panel"
          className={`navbar-mobile-panel ${isMenuOpen ? "navbar-mobile-panel-open" : ""}`}
        >
          <nav className="navbar-mobile-links" aria-label="Navegacion movil">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`navbar-mobile-link ${
                    isActive ? "navbar-mobile-link-active" : ""
                  }`}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              );
            })}
            <a href="#projects" className="navbar-mobile-cta" onClick={handleLinkClick}>
              Ver proyectos
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
