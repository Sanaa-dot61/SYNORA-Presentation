import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRESENTATION_SECTIONS, type RoleKey } from './data/synoraData';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { SectionRail } from './components/SectionRail';
import { HeroSection } from './sections/HeroSection';
import { ProblemSection } from './sections/ProblemSection';
import { EcosystemSection } from './sections/EcosystemSection';
import { RolesSection } from './sections/RolesSection';
import { CoreFeaturesSection } from './sections/CoreFeaturesSection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { TechStackSection } from './sections/TechStackSection';
import { DesignShowcaseSection } from './sections/DesignShowcaseSection';
import { ClosingSection } from './sections/ClosingSection';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedRole, setSelectedRole] = useState<RoleKey>('admin');

  // Synchronize CALM FLOW theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Smooth scroll helper
  const navigateTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const inspectRole = useCallback(
    (role: RoleKey) => {
      setSelectedRole(role);
      navigateTo('roles');
    },
    [navigateTo],
  );

  // Track active section and continuous scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      const probe = scrollTop + window.innerHeight * 0.36;
      for (let i = PRESENTATION_SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(PRESENTATION_SECTIONS[i].id);
        if (sec && sec.offsetTop <= probe) {
          setActiveSection(PRESENTATION_SECTIONS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Subtle GSAP ScrollTrigger parallax accent for presentation polish
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section h2').forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 18 },
          {
            y: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 0.6,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  // Presentation keyboard slide stepping (Alt + ArrowDown / ArrowUp)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!e.altKey) return;

      const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === activeSection);
      if (e.key === 'ArrowDown' && idx < PRESENTATION_SECTIONS.length - 1) {
        e.preventDefault();
        navigateTo(PRESENTATION_SECTIONS[idx + 1].id);
      } else if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault();
        navigateTo(PRESENTATION_SECTIONS[idx - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSection, navigateTo]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <CustomCursor />
        <AmbientBackdrop theme={theme} />

        <Navbar
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onNavigate={navigateTo}
        />

        <SectionRail activeSection={activeSection} onNavigate={navigateTo} />

        <main className="relative z-10">
          <HeroSection theme={theme} onNavigate={navigateTo} />
          <ProblemSection />
          <EcosystemSection theme={theme} onInspectRole={inspectRole} />
          <RolesSection activeRole={selectedRole} theme={theme} onSelectRole={setSelectedRole} />
          <CoreFeaturesSection />
          <ArchitectureSection />
          <TechStackSection />
          <DesignShowcaseSection
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          />
          <ClosingSection theme={theme} onNavigate={navigateTo} />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
