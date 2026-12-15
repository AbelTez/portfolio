import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  portfolio,
  type ExperienceItem,
  type SystemScreenshot,
} from '../data/portfolio';
import { renderTechnicalText } from '../utils/formatText';
import { BrandIcon } from './BrandIcon';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import { SectionHeader } from './SectionHeader';

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
  onInspectProof: (shot: SystemScreenshot, item: ExperienceItem) => void;
}

function ExperienceCard({
  item,
  index,
  onInspectProof,
}: ExperienceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const xParallax = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [index % 2 === 0 ? -18 : 18, 0, index % 2 === 0 ? 10 : -10],
  );
  const yParallax = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -18],
  );

  return (
    <motion.article
      ref={cardRef}
      style={{ x: xParallax, y: yParallax }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Timeline marker */}
      <span
        aria-hidden="true"
        className="absolute -left-[29.5px] top-6 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[#0c1324] shadow-[0_0_12px_rgba(96,165,250,0.65)] sm:-left-[41.5px]"
      />

      <div className="glass-card rounded-xl p-6 transition-colors hover:border-[var(--border-strong)] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 className="text-xl font-semibold tracking-tight text-[var(--text-ink)]">
                {item.company}
              </h3>
              {item.companyUrl && item.companyLinkLabel && (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-hover)]"
                >
                  <BrandIcon name="live" className="h-3 w-3" />
                  <span>{item.companyLinkLabel}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              {item.employmentType && (
                <span className="rounded-full border border-[var(--border-hairline)] bg-white/[0.05] px-2.5 py-0.5 text-xs font-medium text-[var(--text-slate)]">
                  {item.employmentType}
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-200">{item.role}</p>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="text-xs font-semibold text-[var(--text-ink)] tabular-nums">
              {item.period}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              {item.location}
            </span>
          </div>
        </div>

        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
          {item.highlights.map((highlight, idx) => (
            <li key={idx} className="flex min-w-0 gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/80"
              />
              <span className="min-w-0 flex-1">
                {renderTechnicalText(highlight)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
          {item.externalLink && (
            <a
              href={item.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              <BrandIcon
                name={item.externalLink.kind ?? 'demo'}
                className="h-3.5 w-3.5"
              />
              <span>{item.externalLink.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {item.proofScreenshot && (
            <button
              type="button"
              onClick={() => onInspectProof(item.proofScreenshot!, item)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>View Tax Invoice Screenshot</span>
            </button>
          )}

          {item.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[#0c1324]/70 px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              <BrandIcon name={tag} className="h-3.5 w-3.5" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const [lightboxProof, setLightboxProof] = useState<{
    title: string;
    shots: SystemScreenshot[];
    linkUrl?: string;
    linkLabel?: string;
  } | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <SectionHeader
        index="01"
        label="Experience"
        title="Professional Experience"
        headingId="experience-heading"
      />

      <div className="relative ml-2 border-l border-[var(--border-hairline)] pl-6 sm:ml-4 sm:pl-9">
        <div className="space-y-12">
          {portfolio.experience.map((item, idx) => (
            <ExperienceCard
              key={item.id}
              item={item}
              index={idx}
              onInspectProof={(shot, exp) =>
                setLightboxProof({
                  title: `${exp.company} — ${shot.label}`,
                  shots: [shot],
                  linkUrl: exp.externalLink?.url,
                  linkLabel: exp.externalLink?.label,
                })
              }
            />
          ))}
        </div>
      </div>

      <ScreenshotLightbox
        title={lightboxProof?.title ?? null}
        screenshots={lightboxProof?.shots ?? []}
        initialIndex={0}
        links={
          lightboxProof?.linkUrl && lightboxProof?.linkLabel
            ? [
                {
                  label: lightboxProof.linkLabel,
                  url: lightboxProof.linkUrl,
                  kind: 'demo',
                },
              ]
            : []
        }
        onClose={() => setLightboxProof(null)}
      />
    </section>
  );
}
