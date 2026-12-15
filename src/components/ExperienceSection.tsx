import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  portfolio,
  type ExperienceItem,
  type SystemScreenshot,
} from '../data/portfolio';
import { renderTechnicalText } from '../utils/formatText';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import { ScrollStage } from './ScrollStage';
import { SectionHeader } from './SectionHeader';

interface ExperienceCardProps {
  item: ExperienceItem;
  onInspectProof: (shot: SystemScreenshot, item: ExperienceItem) => void;
}

function ExperienceCard({ item, onInspectProof }: ExperienceCardProps) {
  return (
    <article className="panel panel-lift relative overflow-hidden rounded-[28px] p-7 sm:p-9">
      {/* Soft corner light — replaces the old hard card outline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[var(--accent)]/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-[var(--text-ink)] sm:text-[1.75rem]">
              {item.company}
            </h3>
            {item.companyUrl && item.companyLinkLabel && (
              <a
                href={item.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <BrandIcon name="live" className="h-3.5 w-3.5" />
                <span>{item.companyLinkLabel}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {item.employmentType && (
              <span className="chip rounded-full px-3 py-1 text-xs font-medium text-[var(--text-slate)]">
                {item.employmentType}
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-slate-200">{item.role}</p>
        </div>

        <div className="flex shrink-0 flex-col sm:items-end">
          <span className="font-mono text-xs font-medium whitespace-nowrap text-[var(--text-ink)] tabular-nums">
            {item.period}
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            {item.location}
          </span>
        </div>
      </div>

      <ul className="relative mt-6 space-y-3.5 text-sm leading-relaxed text-[var(--text-slate)] sm:text-[0.95rem]">
        {item.highlights.map((highlight, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.55,
              delay: 0.25 + idx * 0.07,
              ease: EASE_OUT_EXPO,
            }}
            className="flex min-w-0 gap-3"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]"
            />
            <span className="min-w-0 flex-1">
              {renderTechnicalText(highlight)}
            </span>
          </motion.li>
        ))}
      </ul>

      <div className="relative mt-7 flex flex-wrap items-center gap-2">
        {item.externalLink && (
          <a
            href={item.externalLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/25 hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
            className="chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Maximize2
              className="h-3.5 w-3.5 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>View Tax Invoice Screenshot</span>
          </button>
        )}

        {item.tags.map((tag) => (
          <span
            key={tag}
            className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-300"
          >
            <BrandIcon name={tag} className="h-3.5 w-3.5" />
            <span>{tag}</span>
          </span>
        ))}
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const [lightboxProof, setLightboxProof] = useState<{
    title: string;
    shots: SystemScreenshot[];
    linkUrl?: string;
    linkLabel?: string;
  } | null>(null);

  const total = portfolio.experience.length;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24"
    >
      <SectionHeader
        index="01"
        label="Experience"
        title="Professional Experience"
        subtitle="Each role arrives on its own — keep scrolling."
        headingId="experience-heading"
      />

      {portfolio.experience.map((item, idx) => (
        <ScrollStage
          key={item.id}
          seed={idx + 11}
          widthClass="w-full max-w-3xl"
          counter={`${String(idx + 1).padStart(2, '0')} / ${String(
            total,
          ).padStart(2, '0')}`}
        >
          <ExperienceCard
            item={item}
            onInspectProof={(shot, exp) =>
              setLightboxProof({
                title: `${exp.company} — ${shot.label}`,
                shots: [shot],
                linkUrl: exp.externalLink?.url,
                linkLabel: exp.externalLink?.label,
              })
            }
          />
        </ScrollStage>
      ))}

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
