import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FooterContact } from './components/FooterContact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SkillsMarquee } from './components/SkillsMarquee';
import { SkillsSection } from './components/SkillsSection';
import { SystemsSection } from './components/SystemsSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const AmbientField3D = lazy(() =>
  import('./components/AmbientField3D').then((m) => ({
    default: m.AmbientField3D,
  })),
);

export function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-deep)] text-[var(--text-ink)]">
        <Suspense fallback={null}>
          <AmbientField3D />
        </Suspense>

        {/* Holds the whole page at the hero's darkness, so the starfield
            never brightens up behind the lower sections. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-[#080d1a]/52"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <div className="relative z-10">
          <Navbar />

          <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">
            <Hero />
            <ExperienceSection />
            <SystemsSection />
            <SkillsMarquee />
            <SkillsSection />
            <EducationSection />
            <FooterContact />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
