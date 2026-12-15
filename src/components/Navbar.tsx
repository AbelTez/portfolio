import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#0c1324]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-white/[0.06] text-xs font-bold tracking-tight text-[var(--accent)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)]">
            {portfolio.profile.monogram}
          </span>
          <span className="text-sm font-semibold tracking-tight">
            {portfolio.profile.name}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {portfolio.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--text-slate)] transition-colors hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={portfolio.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white/[0.06] px-3 text-xs font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-white/[0.05] text-[var(--text-slate)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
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

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[#10192e]/95 px-5 py-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {portfolio.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded px-2 py-2 text-sm font-medium text-[var(--text-slate)] transition-colors hover:bg-white/[0.05] hover:text-[var(--text-ink)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
