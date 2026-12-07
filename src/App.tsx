import { useCallback, useEffect, useState } from "react";
import { portfolioData } from "./data/portfolio";
import { Navbar, type SectionId } from "./components/Navbar";
import { HomeSection } from "./components/HomeSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { ContactSection } from "./components/ContactSection";

const SECTION_IDS: SectionId[] = ["home", "experience", "portfolio", "contact"];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        name={portfolioData.profile.name}
        initials={portfolioData.profile.initials}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HomeSection profile={portfolioData.profile} onNavigate={handleNavigate} />

        <ExperienceSection experience={portfolioData.experience} />

        <PortfolioSection
          youtubeVideos={portfolioData.youtubeVideos}
          brandVideos={portfolioData.brandVideos}
          instagramVideo={portfolioData.instagramVideo}
        />

        <ContactSection contact={portfolioData.contact} social={portfolioData.social} />
      </main>

      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} {portfolioData.profile.name}
        </div>
      </footer>
    </>
  );
}

export default App;
