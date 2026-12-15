import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { SystemItem } from '../data/portfolio';
import { renderTechnicalText } from '../utils/formatText';
import { BrandIcon } from './BrandIcon';

interface ProjectBreakdownDrawerProps {
  system: SystemItem | null;
  onClose: () => void;
  onInspectScreenshot?: (system: SystemItem, index: number) => void;
}

const stageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 32,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring' as const,
      stiffness: 240,
      damping: 26,
      mass: 0.85,
      when: 'beforeChildren' as const,
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 20,
    filter: 'blur(6px)',
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ProjectBreakdownDrawer({
  system,
  onClose,
  onInspectScreenshot,
}: ProjectBreakdownDrawerProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFailedSrcs({});
  }, [system]);

  useEffect(() => {
    if (!system) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [system, onClose]);

  const screenshots = system?.screenshots ?? [];
  const hasScreenshots = screenshots.length > 0;

  return (
    <AnimatePresence>
      {system && system.deepDive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Deep cosmic blurred backdrop */}
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[#060a14]/82 backdrop-blur-lg"
          />

          {/* Immersive Blueprint Stage */}
          <motion.div
            ref={modalRef}
            variants={stageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-gradient-to-b from-[#16223e]/95 via-[#10192e]/98 to-[#0c1324] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)]"
          >
            {/* Animated horizon beam on open */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-[2px] w-full origin-left bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--accent)]">
                    {system.badge}
                  </span>
                  {system.period && (
                    <span className="text-xs font-medium text-[var(--text-slate)] tabular-nums">
                      {system.period}
                    </span>
                  )}
                </div>
                <h2
                  id="drawer-title"
                  className="text-xl font-bold tracking-tight text-[var(--text-ink)] sm:text-2xl"
                >
                  {system.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close technical breakdown"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white/[0.05] text-[var(--text-slate)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Staggered Blueprint Body */}
            <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              {system.deepDive.endpoints &&
                system.deepDive.endpoints.length > 0 && (
                  <motion.div
                    variants={sectionReveal}
                    className="mb-7 rounded-xl border border-[var(--border-hairline)] bg-[#0c1324]/80 p-4"
                  >
                    <div className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--text-slate)] uppercase">
                      Production Endpoints
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {system.deepDive.endpoints.map((endpoint) => (
                        <code
                          key={endpoint}
                          className="max-w-full break-all rounded-md border border-[var(--border-strong)] bg-white/[0.04] px-3 py-1 font-mono text-xs text-[var(--accent)]"
                        >
                          {endpoint}
                        </code>
                      ))}
                    </div>
                  </motion.div>
                )}

              <div className="space-y-8">
                <motion.section
                  variants={sectionReveal}
                  aria-labelledby="breakdown-problem"
                  className="rounded-xl border border-[var(--border-hairline)] bg-white/[0.02] p-5"
                >
                  <h3
                    id="breakdown-problem"
                    className="mb-2 text-xs font-bold tracking-wider text-[var(--accent)] uppercase"
                  >
                    01 · The Problem
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200 sm:text-[0.95rem]">
                    {renderTechnicalText(system.deepDive.problem)}
                  </p>
                </motion.section>

                <motion.section
                  variants={sectionReveal}
                  aria-labelledby="breakdown-architecture"
                  className="rounded-xl border border-[var(--border-hairline)] bg-white/[0.02] p-5"
                >
                  <h3
                    id="breakdown-architecture"
                    className="mb-3.5 text-xs font-bold tracking-wider text-[var(--accent)] uppercase"
                  >
                    02 · Architectural Decisions &amp; Invariants
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
                    {system.deepDive.architecturalDecisions.map(
                      (decision, idx) => (
                        <li key={idx} className="flex min-w-0 gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span className="min-w-0 flex-1">
                            {renderTechnicalText(decision)}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </motion.section>

                <motion.section
                  variants={sectionReveal}
                  aria-labelledby="breakdown-scale"
                  className="rounded-xl border border-[var(--border-hairline)] bg-white/[0.02] p-5"
                >
                  <h3
                    id="breakdown-scale"
                    className="mb-3.5 text-xs font-bold tracking-wider text-emerald-400 uppercase"
                  >
                    03 · Scale / Verification
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
                    {system.deepDive.scaleAndVerification.map((item, idx) => (
                      <li key={idx} className="flex min-w-0 gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        />
                        <span className="min-w-0 flex-1">
                          {renderTechnicalText(item)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {hasScreenshots && (
                  <motion.section
                    variants={sectionReveal}
                    aria-labelledby="breakdown-screenshots"
                  >
                    <h3
                      id="breakdown-screenshots"
                      className="mb-3.5 text-xs font-bold tracking-wider text-[var(--accent)] uppercase"
                    >
                      04 · Screenshots
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {screenshots.map((shot, idx) => {
                        if (failedSrcs[shot.src]) return null;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => onInspectScreenshot?.(system, idx)}
                            className="group overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#0c1324] text-left transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden">
                              <img
                                src={shot.src}
                                alt={shot.alt}
                                loading="lazy"
                                onError={() =>
                                  setFailedSrcs((prev) => ({
                                    ...prev,
                                    [shot.src]: true,
                                  }))
                                }
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[#0c1324]/85 px-2 py-0.5 text-[11px] font-medium text-slate-100">
                                <Maximize2
                                  className="h-3 w-3 text-[var(--accent)]"
                                  aria-hidden="true"
                                />
                                Zoom
                              </span>
                            </div>
                            <div className="border-t border-[var(--border-hairline)] px-3.5 py-2.5">
                              <div className="text-xs font-semibold text-[var(--text-ink)]">
                                {shot.label}
                              </div>
                              <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-slate)]">
                                {shot.caption}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>
                )}

                <motion.section
                  variants={sectionReveal}
                  aria-labelledby="breakdown-stack"
                >
                  <h3
                    id="breakdown-stack"
                    className="mb-3.5 text-xs font-bold tracking-wider text-[var(--accent)] uppercase"
                  >
                    {hasScreenshots ? '05 · Stack' : '04 · Stack'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {system.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[#0c1324] px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        <BrandIcon name={tech} className="h-3.5 w-3.5" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </motion.section>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[#0c1324]/95 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                {system.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <BrandIcon
                      name={link.kind === 'github' ? 'github' : 'live'}
                      className="h-3.5 w-3.5"
                    />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-[var(--text-slate)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-ink)]"
              >
                Close [Esc]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
