import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Sparkles } from 'lucide-react';
import { portfolio, type SystemItem } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';
import {
  ProjectBreakdownDrawer,
  type BreakdownOrigin,
} from './ProjectBreakdownDrawer';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import { ScrollStage } from './ScrollStage';
import { SectionHeader } from './SectionHeader';

interface SystemCardProps {
  system: SystemItem;
  activeSlideIndex: number;
  failedSrcs: Record<string, boolean>;
  onMarkFailed: (src: string) => void;
  onSelectSlide: (slideIndex: number) => void;
  onOpenLightbox: (shotIndex: number) => void;
  onOpenBreakdown: (origin: BreakdownOrigin) => void;
}

function SystemCard({
  system,
  activeSlideIndex,
  failedSrcs,
  onMarkFailed,
  onSelectSlide,
  onOpenLightbox,
  onOpenBreakdown,
}: SystemCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const hasDeepDive = Boolean(system.isFlagship && system.deepDive);
  const shots = (system.screenshots ?? []).filter((s) => !failedSrcs[s.src]);
  const clampedIndex = Math.min(activeSlideIndex, Math.max(shots.length - 1, 0));
  const activeShot = shots[clampedIndex];

  /** Hand the card's exact on-screen box to the drawer so it can grow from it. */
  const openBreakdown = useCallback(() => {
    const rect = cardRef.current?.getBoundingClientRect();
    onOpenBreakdown(
      rect
        ? {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }
        : null,
    );
  }, [onOpenBreakdown]);

  return (
    <article
      ref={cardRef}
      onClick={(event) => {
        if (!hasDeepDive) return;
        const target = event.target as HTMLElement;
        if (target.closest('a, button')) return;
        openBreakdown();
      }}
      className={`panel panel-lift relative overflow-hidden rounded-[28px] p-7 sm:p-9 ${
        hasDeepDive ? 'cursor-pointer' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-60 w-60 rounded-full bg-indigo-400/10 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {system.badge}
        </span>
        {system.period && (
          <span className="font-mono text-xs font-medium text-[var(--text-muted)] tabular-nums">
            {system.period}
          </span>
        )}
      </div>

      {activeShot && (
        <div className="relative mt-6 space-y-3">
          <button
            type="button"
            onClick={() => onOpenLightbox(clampedIndex)}
            aria-label={`Inspect ${system.shortTitle} screenshot: ${activeShot.label}`}
            className="group relative block w-full overflow-hidden rounded-2xl bg-[#070c17] text-left shadow-[0_24px_60px_-30px_rgba(2,6,18,0.95)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {system.aspectHint === 'mobile' ? (
              <div className="flex aspect-[16/10] w-full items-center justify-center gap-4 bg-[#0a1120] px-5 py-4">
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  loading="lazy"
                  onError={() => onMarkFailed(activeShot.src)}
                  className="h-full w-auto rounded-xl object-cover object-top shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {shots.length > 1 && (
                  <img
                    src={shots[(clampedIndex + 1) % shots.length].src}
                    alt={shots[(clampedIndex + 1) % shots.length].alt}
                    loading="lazy"
                    className="hidden h-[86%] w-auto rounded-xl object-cover object-top opacity-60 sm:block"
                  />
                )}
              </div>
            ) : (
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  loading="lazy"
                  onError={() => onMarkFailed(activeShot.src)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            )}

            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#070c17]/85 px-3 py-1.5 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
              <Maximize2
                className="h-3 w-3 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>Inspect</span>
            </span>
          </button>

          {shots.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {shots.map((shot, sIdx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onSelectSlide(sIdx)}
                  aria-pressed={sIdx === clampedIndex}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    sIdx === clampedIndex
                      ? 'bg-[var(--accent)]/25 text-[var(--accent-hover)]'
                      : 'chip text-[var(--text-slate)]'
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <h3 className="relative mt-6 text-xl font-bold tracking-tight text-[var(--text-ink)] sm:text-2xl">
        {hasDeepDive ? (
          <button
            type="button"
            onClick={openBreakdown}
            className="text-left transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {system.title}
          </button>
        ) : (
          system.title
        )}
      </h3>

      <p className="relative mt-3 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
        {system.summary}
      </p>

      {!activeShot && system.architectureNote && (
        <p className="relative mt-5 pl-4 text-xs leading-relaxed font-medium text-slate-300 before:absolute before:top-1 before:bottom-1 before:left-0 before:w-0.5 before:rounded-full before:bg-[var(--accent)]/70 before:content-['']">
          {system.architectureNote}
        </p>
      )}

      <div className="relative mt-6 flex flex-wrap gap-2">
        {system.stack.map((tech) => (
          <span
            key={tech}
            className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-200"
          >
            <BrandIcon name={tech} className="h-3.5 w-3.5" />
            <span>{tech}</span>
          </span>
        ))}
      </div>

      <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          {system.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon
                name={link.kind === 'github' ? 'github' : 'live'}
                className="h-4 w-4"
              />
              <span>{link.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>
          ))}
          {system.links.length === 0 && (
            <span className="text-xs text-[var(--text-muted)]">
              {activeShot ? 'Click preview to inspect screens' : 'Private Monorepo'}
            </span>
          )}
        </div>

        {hasDeepDive && (
          <motion.button
            type="button"
            onClick={openBreakdown}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/25 hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>Technical Breakdown</span>
            <motion.span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-current"
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.button>
        )}
      </div>
    </article>
  );
}

export function SystemsSection() {
  const [breakdown, setBreakdown] = useState<{
    system: SystemItem;
    origin: BreakdownOrigin;
  } | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    system: SystemItem;
    index: number;
  } | null>(null);

  const total = portfolio.systems.length;

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="py-20 sm:py-24"
    >
      <SectionHeader
        index="02"
        label="Systems"
        title="Selected Systems & Open Source"
        subtitle="Production platforms, financial ledgers and applied ML pipelines — revealed one at a time. Open a flagship system for its immersive architectural dossier."
        headingId="systems-heading"
      />

      {portfolio.systems.map((system, idx) => (
        <ScrollStage
          key={system.id}
          seed={idx + 101}
          widthClass="w-full max-w-3xl"
          counter={`${String(idx + 1).padStart(2, '0')} / ${String(
            total,
          ).padStart(2, '0')}`}
        >
          <SystemCard
            system={system}
            activeSlideIndex={slideMap[system.id] ?? 0}
            failedSrcs={failedSrcs}
            onMarkFailed={(src) =>
              setFailedSrcs((prev) => ({ ...prev, [src]: true }))
            }
            onSelectSlide={(sIdx) =>
              setSlideMap((prev) => ({ ...prev, [system.id]: sIdx }))
            }
            onOpenLightbox={(shotIdx) =>
              setLightboxState({ system, index: shotIdx })
            }
            onOpenBreakdown={(origin) => setBreakdown({ system, origin })}
          />
        </ScrollStage>
      ))}

      <ProjectBreakdownDrawer
        system={breakdown?.system ?? null}
        origin={breakdown?.origin ?? null}
        onClose={() => setBreakdown(null)}
        onInspectScreenshot={(sys, idx) => {
          setLightboxState({ system: sys, index: idx });
        }}
      />

      <ScreenshotLightbox
        title={lightboxState?.system.title ?? null}
        badge={lightboxState?.system.badge}
        screenshots={lightboxState?.system.screenshots ?? []}
        initialIndex={lightboxState?.index ?? 0}
        links={lightboxState?.system.links ?? []}
        onClose={() => setLightboxState(null)}
      />
    </section>
  );
}
