import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { SystemItem } from '../data/portfolio';
import { renderTechnicalText } from '../utils/formatText';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';

/** The on-screen box of the card that was clicked, in viewport coordinates. */
export interface BreakdownOriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export type BreakdownOrigin = BreakdownOriginRect | null;

interface ProjectBreakdownDrawerProps {
  system: SystemItem | null;
  origin?: BreakdownOrigin;
  onClose: () => void;
  onInspectScreenshot?: (system: SystemItem, index: number) => void;
}

/**
 * Transform values that place the dossier exactly over the card that opened it,
 * so it can then unfold to fill the screen. Scaling a single shell is far
 * smoother than animating width/height, and the body stays hidden until the
 * shell has landed so the non-uniform scale is never visible on text.
 */
function getUnfoldTransform(origin: BreakdownOrigin) {
  if (!origin || typeof window === 'undefined') {
    return { x: 0, y: 0, scaleX: 0.9, scaleY: 0.9 };
  }

  const wide = window.matchMedia('(min-width: 640px)').matches;
  const pad = wide ? 24 : 0;
  const targetWidth = Math.max(window.innerWidth - pad * 2, 1);
  const targetHeight = Math.max(window.innerHeight - pad * 2, 1);

  return {
    x: origin.left - pad,
    y: origin.top - pad,
    scaleX: Math.min(Math.max(origin.width / targetWidth, 0.1), 1),
    scaleY: Math.min(Math.max(origin.height / targetHeight, 0.1), 1),
  };
}

interface DossierSectionProps {
  id: string;
  step: string;
  title: string;
  accent?: 'blue' | 'emerald';
  children: ReactNode;
  registerRef: (id: string, el: HTMLElement | null) => void;
}

function DossierSection({
  id,
  step,
  title,
  accent = 'blue',
  children,
  registerRef,
}: DossierSectionProps) {
  return (
    <motion.section
      ref={(el) => registerRef(id, el)}
      id={id}
      aria-labelledby={`${id}-heading`}
      variants={{
        hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      }}
      className="scroll-mt-6 pt-9 first:pt-0"
    >
      <div className="mb-4 flex items-baseline gap-3.5">
        <span
          aria-hidden="true"
          className={`font-mono text-[2.5rem] leading-none font-medium tabular-nums sm:text-5xl ${
            accent === 'emerald'
              ? 'text-emerald-400/25'
              : 'text-[var(--accent)]/25'
          }`}
        >
          {step}
        </span>
        <h3
          id={`${id}-heading`}
          className={`text-xs font-bold tracking-[0.18em] uppercase ${
            accent === 'emerald' ? 'text-emerald-400' : 'text-[var(--accent)]'
          }`}
        >
          {title}
        </h3>
      </div>
      {children}
    </motion.section>
  );
}

export function ProjectBreakdownDrawer({
  system,
  origin = null,
  onClose,
  onInspectScreenshot,
}: ProjectBreakdownDrawerProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [activeStep, setActiveStep] = useState(0);

  const registerRef = useCallback((id: string, el: HTMLElement | null) => {
    sectionRefs.current[id] = el;
  }, []);

  useEffect(() => {
    // Note: the section ref map is deliberately NOT cleared here. Child ref
    // callbacks run during commit, before this effect, so wiping it would
    // discard the refs that were just registered and freeze the progress rail.
    setFailedSrcs({});
    setActiveStep(0);
  }, [system]);

  useEffect(() => {
    if (!system) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 420);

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

  const steps = useMemo(() => {
    const list = [
      { id: 'dossier-problem', label: 'The Problem' },
      { id: 'dossier-architecture', label: 'Architecture' },
      { id: 'dossier-scale', label: 'Scale & Proof' },
    ];
    if (hasScreenshots) list.push({ id: 'dossier-shots', label: 'Screens' });
    list.push({ id: 'dossier-stack', label: 'Stack' });
    return list;
  }, [hasScreenshots]);

  /** Highlight whichever dossier section currently sits nearest the top. */
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const threshold = container.getBoundingClientRect().top + 140;

    let next = 0;
    steps.forEach((step, idx) => {
      const el = sectionRefs.current[step.id];
      if (el && el.getBoundingClientRect().top <= threshold) {
        next = idx;
      }
    });
    setActiveStep(next);
  }, [steps]);

  // The origin rect is a snapshot taken at click time, so it only needs to be
  // resolved when a new system opens — not on every re-render.
  const unfold = useMemo(
    () => (system ? getUnfoldTransform(origin) : null),
    [system, origin],
  );

  return (
    <AnimatePresence>
      {system && system.deepDive && unfold && (
        <div
          key={system.id}
          className="fixed inset-0 z-50 p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          {/* Deep-space backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-[#04070f]/88 backdrop-blur-xl"
          />

          {/* The shell unfolds out of the card that was clicked */}
          <motion.div
            ref={modalRef}
            initial={{ ...unfold, opacity: 0.5 }}
            animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
            exit={{ ...unfold, opacity: 0 }}
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: 'top left' }}
            className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-none bg-gradient-to-b from-[#16233f] via-[#0d1628] to-[#070c18] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:rounded-[28px]"
          >
            {/* Blueprint field + one-shot scan beam */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.3 }}
              className="blueprint-grid pointer-events-none absolute inset-0"
            />
            <motion.div
              aria-hidden="true"
              initial={{ y: '-20%', opacity: 0 }}
              animate={{ y: '120%', opacity: [0, 0.9, 0] }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-[var(--accent)]/18 to-transparent"
            />
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400"
            />

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="relative mx-auto flex w-full max-w-5xl items-start justify-between gap-4 px-6 pt-6 pb-5 sm:px-10 sm:pt-8"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
                    {system.badge}
                  </span>
                  {system.period && (
                    <span className="font-mono text-xs font-medium text-[var(--text-slate)] tabular-nums">
                      {system.period}
                    </span>
                  )}
                </div>
                <h2
                  id="dossier-title"
                  className="max-w-3xl text-2xl font-bold tracking-tight text-[var(--text-ink)] sm:text-[2rem] sm:leading-tight"
                >
                  {system.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close technical breakdown"
                className="chip inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--text-slate)] transition-colors hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </motion.div>

            <div className="relative mx-auto flex w-full max-w-5xl min-h-0 flex-1 gap-8 px-6 pb-6 sm:px-10 sm:pb-8">
              {/* Soft fade so body text dissolves under the title instead of
                  being sliced off by the scroll container's edge. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#101a30] to-transparent"
              />
              {/* Progress rail — reflects reading position, not a nav control */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT_EXPO }}
                className="hidden w-40 shrink-0 flex-col gap-4 pt-10 lg:flex"
              >
                {steps.map((step, idx) => (
                  <div key={step.id} className="flex items-center gap-3">
                    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                      <span
                        className={`h-2 w-2 rounded-full transition-all duration-500 ${
                          idx === activeStep
                            ? 'bg-[var(--accent)] shadow-[0_0_14px_var(--accent-glow)]'
                            : 'bg-white/20'
                        }`}
                      />
                    </span>
                    <span
                      className={`font-mono text-[11px] tracking-wider transition-colors duration-500 ${
                        idx === activeStep
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} {step.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* Staggered dossier body */}
              <motion.div
                ref={scrollRef}
                onScroll={handleScroll}
                variants={{
                  hidden: {},
                  visible: {
                    transition: { delayChildren: 0.42, staggerChildren: 0.11 },
                  },
                }}
                initial="hidden"
                animate="visible"
                className="drawer-scroll min-w-0 flex-1 overflow-y-auto pr-1"
              >
                {system.deepDive.endpoints &&
                  system.deepDive.endpoints.length > 0 && (
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
                        },
                      }}
                      className="mb-9 flex flex-wrap gap-2"
                    >
                      {system.deepDive.endpoints.map((endpoint) => (
                        <code
                          key={endpoint}
                          className="chip max-w-full rounded-full px-3.5 py-1.5 font-mono text-xs break-all text-[var(--accent)]"
                        >
                          {endpoint}
                        </code>
                      ))}
                    </motion.div>
                  )}

                <DossierSection
                  id="dossier-problem"
                  step="01"
                  title="The Problem"
                  registerRef={registerRef}
                >
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    {renderTechnicalText(system.deepDive.problem)}
                  </p>
                </DossierSection>

                <DossierSection
                  id="dossier-architecture"
                  step="02"
                  title="Architecture & Invariants"
                  registerRef={registerRef}
                >
                  <ul className="max-w-3xl space-y-3.5 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
                    {system.deepDive.architecturalDecisions.map(
                      (decision, idx) => (
                        <li key={idx} className="flex min-w-0 gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]"
                          />
                          <span className="min-w-0 flex-1">
                            {renderTechnicalText(decision)}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </DossierSection>

                <DossierSection
                  id="dossier-scale"
                  step="03"
                  title="Scale & Verification"
                  accent="emerald"
                  registerRef={registerRef}
                >
                  <ul className="max-w-3xl space-y-3.5 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
                    {system.deepDive.scaleAndVerification.map((item, idx) => (
                      <li key={idx} className="flex min-w-0 gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                        />
                        <span className="min-w-0 flex-1">
                          {renderTechnicalText(item)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </DossierSection>

                {hasScreenshots && (
                  <DossierSection
                    id="dossier-shots"
                    step="04"
                    title="Screens"
                    registerRef={registerRef}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {screenshots.map((shot, idx) => {
                        if (failedSrcs[shot.src]) return null;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => onInspectScreenshot?.(system, idx)}
                            className="panel-quiet group overflow-hidden rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                              />
                              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#070c17]/85 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                                <Maximize2
                                  className="h-3 w-3 text-[var(--accent)]"
                                  aria-hidden="true"
                                />
                                Zoom
                              </span>
                            </div>
                            <div className="px-4 py-3">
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
                  </DossierSection>
                )}

                <DossierSection
                  id="dossier-stack"
                  step={hasScreenshots ? '05' : '04'}
                  title="Stack"
                  registerRef={registerRef}
                >
                  <div className="flex flex-wrap gap-2">
                    {system.stack.map((tech) => (
                      <span
                        key={tech}
                        className="chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200"
                      >
                        <BrandIcon name={tech} className="h-4 w-4" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </DossierSection>

                <div className="h-10" />
              </motion.div>
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: EASE_OUT_EXPO }}
              className="relative bg-[#060b15]/80 backdrop-blur-md"
            >
              <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-10">
              <div className="flex flex-wrap items-center gap-3">
                {system.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-ink)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <BrandIcon
                      name={link.kind === 'github' ? 'github' : 'live'}
                      className="h-4 w-4"
                    />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

                <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)]">
                  ESC to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
