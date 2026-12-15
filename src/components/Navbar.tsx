import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 bg-[#080d1a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span className="chip inline-flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold tracking-tight text-[var(--accent)]">
            {portfolio.profile.monogram}
          </span>
          <span className="text-sm font-bold tracking-tight">
            {portfolio.profile.name}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {portfolio.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--text-slate)] uppercase transition-colors hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={portfolio.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="resume" className="h-3.5 w-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="chip inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-slate)] transition-colors hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Reading progress — a hairline of light instead of a hard border */}
      <div
        aria-hidden="true"
        className="relative h-px w-full bg-gradient-to-r from-transparent via-[rgba(186,204,235,0.14)] to-transparent"
      >
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-0 origin-left bg-gradient-to-r from-sky-400 via-[var(--accent)] to-indigo-400"
        />
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="overflow-hidden bg-[#0b1324]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-3">
              {portfolio.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-3 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--text-slate)] uppercase transition-colors hover:bg-white/[0.06] hover:text-[var(--text-ink)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
