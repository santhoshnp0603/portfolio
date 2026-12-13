import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ToolsSection } from './components/ToolsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { DesignGallerySection } from './components/DesignGallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CaseStudyPage } from './pages/CaseStudyPage';

interface HomeSectionsProps {
  onExploreWork: () => void;
  onContactClick: () => void;
  onOpenResume: () => void;
  onBackToTop: () => void;
}

const HomeSections = React.memo<HomeSectionsProps>(
  ({ onExploreWork, onContactClick, onOpenResume, onBackToTop }) => (
    <>
      {/* SECTION 01: HOME / HERO */}
      <HeroSection onExploreWork={onExploreWork} onContactClick={onContactClick} />

      {/* SECTION 02: ABOUT ME */}
      <AboutSection />

      {/* SECTION 03: SELECTED PROJECTS */}
      <ProjectsSection />

      {/* SECTION 04: TOOLS I KNOW */}
      <ToolsSection />

      {/* SECTION 05: EXPERIENCE */}
      <ExperienceSection />

      {/* DESIGN GALLERY SHOWCASE */}
      <DesignGallerySection />

      {/* SECTION 06: CONTACT */}
      <ContactSection onOpenResume={onOpenResume} />

      {/* FOOTER */}
      <Footer onBackToTop={onBackToTop} />
    </>
  )
);

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();

  // Initialize Lenis smooth scroll engine with natural responsiveness
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smooth reset to top on page route changes
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Zero-reflow IntersectionObserver ScrollSpy
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = ['hero', 'about', 'projects', 'tools', 'experience', 'design-gallery', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection((prev) => (prev === id ? prev : id));
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname, isLoading]);

  // Smooth scroll animated section navigation
  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -70, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Smooth back to top animation
  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleExploreWork = useCallback(() => scrollToSection('projects'), [scrollToSection]);
  const handleContactClick = useCallback(() => scrollToSection('contact'), [scrollToSection]);
  const handleOpenResume = useCallback(() => setIsResumeOpen(true), []);

  return (
    <div className="relative min-h-screen bg-[#EDF1F5] text-[#171B24] selection:bg-[#0145F2] selection:text-white">
      {/* Custom Fluid Magnetic Cursor */}
      <CustomCursor />

      {/* Cinematic Awwwards Preloader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Main Portfolio Experience */}
      <div className={`transition-opacity duration-700 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* Sticky Editorial Navigation */}
                <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

                <HomeSections
                  onExploreWork={handleExploreWork}
                  onContactClick={handleContactClick}
                  onOpenResume={handleOpenResume}
                  onBackToTop={handleBackToTop}
                />
              </>
            }
          />
          {/* Individual case study pages */}
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
        </Routes>

        {/* Interactive Resume CV Modal */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </div>
  );
}

export default App;
