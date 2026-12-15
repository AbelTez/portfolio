import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  portfolio,
  type SystemCategory,
  type SystemItem,
} from '../data/portfolio';
import { BrandIcon } from './BrandIcon';
import { ProjectBreakdownDrawer } from './ProjectBreakdownDrawer';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import { SectionHeader } from './SectionHeader';

function getTabId(category: SystemCategory): string {
  return `tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

interface WaveSystemCardProps {
  system: SystemItem;
  index: number;
  activeSlideIndex: number;
  failedSrcs: Record<string, boolean>;
  onMarkFailed: (src: string) => void;
  onSelectSlide: (slideIndex: number) => void;
  onOpenLightbox: (shotIndex: number) => void;
  onOpenBreakdown: () => void;
}

function WaveSystemCard({
  system,
  index,
  activeSlideIndex,
  failedSrcs,
  onMarkFailed,
  onSelectSlide,
  onOpenLightbox,
  onOpenBreakdown,
}: WaveSystemCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Alternating scroll-driven vertical glide between left & right columns
  const columnOffset = index % 2 === 0 ? 18 : -18;
  const scrollDrift = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [columnOffset, -columnOffset],
  );

  const hasDeepDive = Boolean(system.isFlagship && system.deepDive);
  const shots = (system.screenshots ?? []).filter((s) => !failedSrcs[s.src]);
  const clampedIndex = Math.min(activeSlideIndex, Math.max(shots.length - 1, 0));
  const activeShot = shots[clampedIndex];

  // Staggered phase for smooth wave motion across cards
  const waveDelay = (index % 2) * 0.8 + Math.floor(index / 2) * 0.45;

  return (
    <motion.div
      ref={cardRef}
      style={{ y: scrollDrift }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0"
    >
      <motion.article
        animate={
          prefersReducedMotion || hovered
            ? { y: hovered ? -6 : 0 }
            : { y: [0, -8, 0, 6, 0] }
        }
        transition={
          prefersReducedMotion || hovered
            ? { duration: 0.28, ease: 'easeOut' }
            : {
                duration: 6.5,
                delay: waveDelay,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={(event) => {
          if (!hasDeepDive) return;
          const target = event.target as HTMLElement;
          if (target.closest('a, button')) return;
          onOpenBreakdown();
        }}
        className={`glass-card flex h-full min-w-0 flex-col justify-between rounded-xl p-6 transition-colors duration-200 ${
          hasDeepDive
            ? 'cursor-pointer hover:border-[var(--accent)]/60 hover:bg-[#192746]/80'
            : 'hover:border-[var(--border-strong)]'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-[var(--border-hairline)] bg-white/[0.05] px-3 py-0.5 text-xs font-semibold text-[var(--accent)]">
              {system.badge}
            </span>
            {system.period && (
              <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
                {system.period}
              </span>
            )}
          </div>

          {activeShot && (
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenLightbox(clampedIndex)}
                aria-label={`Inspect ${system.shortTitle} screenshot: ${activeShot.label}`}
                className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#0b1120] text-left transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {system.aspectHint === 'mobile' ? (
                  <div className="flex aspect-[16/10] w-full items-center justify-center gap-3.5 bg-[#0d1527] px-4 py-3">
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      loading="lazy"
                      onError={() => onMarkFailed(activeShot.src)}
                      className="h-full w-auto rounded-md border border-[var(--border-strong)] object-cover object-top shadow-xl transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {shots.length > 1 && (
                      <img
                        src={shots[(clampedIndex + 1) % shots.length].src}
                        alt={shots[(clampedIndex + 1) % shots.length].alt}
                        loading="lazy"
                        className="hidden h-[88%] w-auto rounded-md border border-[var(--border-hairline)] object-cover object-top opacity-75 sm:block"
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
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[#0c1324]/85 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                  <Maximize2
                    className="h-3 w-3 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>Inspect</span>
                </span>
              </button>

              {shots.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {shots.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => onSelectSlide(sIdx)}
                      className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                        sIdx === clampedIndex
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-white/[0.03] text-[var(--text-slate)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <h3 className="mt-5 text-lg font-semibold tracking-tight text-[var(--text-ink)]">
            {hasDeepDive ? (
              <button
                type="button"
                onClick={onOpenBreakdown}
                className="text-left transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {system.title}
              </button>
            ) : (
              system.title
            )}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-slate)]">
            {system.summary}
          </p>

          {!activeShot && system.architectureNote && (
            <p className="mt-4 border-l-2 border-[var(--accent)]/70 pl-3.5 text-xs font-medium leading-relaxed text-slate-300">
              {system.architectureNote}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {system.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[#0c1324]/75 px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                <BrandIcon name={tech} className="h-3.5 w-3.5" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <div className="flex flex-wrap items-center gap-3">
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
                  className="h-3.5 w-3.5"
                />
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>
            ))}
            {system.links.length === 0 && (
              <span className="text-xs text-[var(--text-muted)]">
                {activeShot ? 'Click preview to inspect screens' : 'Private Monorepo'}
              </span>
            )}
          </div>

          {hasDeepDive && (
            <button
              type="button"
              onClick={onOpenBreakdown}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Technical Breakdown</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}

export function SystemsSection() {
  const [activeFilter, setActiveFilter] = useState<SystemCategory>('All');
  const [selectedSystem, setSelectedSystem] = useState<SystemItem | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    system: SystemItem;
    index: number;
  } | null>(null);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const counts = useMemo(() => {
    const map: Record<SystemCategory, number> = {
      All: portfolio.systems.length,
      'Backend & Fintech': 0,
      'Applied AI / ML': 0,
      'Full-Stack & Mobile': 0,
    };
    for (const system of portfolio.systems) {
      for (const category of system.categories) {
        map[category] += 1;
      }
    }
    return map;
  }, []);

  const filteredSystems = useMemo(() => {
    if (activeFilter === 'All') {
      return portfolio.systems;
    }
    return portfolio.systems.filter((system) =>
      system.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = portfolio.systemFilters.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextFilter = portfolio.systemFilters[nextIndex];
      setActiveFilter(nextFilter);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="border-b border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <SectionHeader
        index="02"
        label="Systems"
        title="Selected Systems & Open Source"
        subtitle="Production platforms, financial ledgers, and applied ML pipelines. Click screenshots to zoom, or open a flagship system for an interactive architectural dossier."
        headingId="systems-heading"
      />

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter systems by engineering domain"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {portfolio.systemFilters.map((category, index) => {
          const isSelected = activeFilter === category;
          return (
            <button
              key={category}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={getTabId(category)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="systems-grid-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveFilter(category)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] bg-white/[0.03] text-[var(--text-slate)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]'
              }`}
            >
              <span>{category}</span>
              <span className="opacity-75 tabular-nums">{counts[category]}</span>
            </button>
          );
        })}
      </div>

      {/* Spacious Wave-Moving Grid */}
      <div
        id="systems-grid-panel"
        role="tabpanel"
        aria-labelledby={getTabId(activeFilter)}
        className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9"
      >
        {filteredSystems.map((system, idx) => (
          <WaveSystemCard
            key={system.id}
            system={system}
            index={idx}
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
            onOpenBreakdown={() => setSelectedSystem(system)}
          />
        ))}
      </div>

      <ProjectBreakdownDrawer
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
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
