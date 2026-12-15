import { useMemo, type CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

const ROW_COUNT = 3;
const ROW_DURATIONS = ['78s', '94s', '68s'];

/**
 * Three ribbons of the whole technical stack, rolling forever at slightly
 * different speeds and in alternating directions. Each row's content is
 * rendered twice so the -50% keyframe loops with no visible seam.
 */
export function SkillsMarquee() {
  const rows = useMemo(() => {
    const everySkill = portfolio.skills.flatMap((group) => group.items);
    const buckets: string[][] = Array.from({ length: ROW_COUNT }, () => []);
    everySkill.forEach((skill, idx) => {
      buckets[idx % ROW_COUNT].push(skill);
    });
    return buckets;
  }, []);

  return (
    <section
      aria-labelledby="stack-ribbon-heading"
      className="relative py-20 sm:py-24"
    >
      <h2 id="stack-ribbon-heading" className="sr-only">
        Technology stack ribbon
      </h2>

      <div className="mb-8 flex items-center justify-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-transparent to-[var(--accent-glow)] sm:w-20"
        />
        <span className="font-mono text-[11px] font-medium tracking-[0.32em] text-[var(--text-muted)] uppercase">
          Always Running
        </span>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-l from-transparent to-[var(--accent-glow)] sm:w-20"
        />
      </div>

      <div className="marquee-mask space-y-3.5" aria-hidden="true">
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="marquee-viewport relative overflow-hidden"
          >
            <div
              className="marquee-track gap-3.5"
              data-direction={rowIdx % 2 === 1 ? 'reverse' : undefined}
              style={
                {
                  '--marquee-duration': ROW_DURATIONS[rowIdx],
                } as CSSProperties
              }
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-3.5 pr-3.5">
                  {row.map((skill) => (
                    <span
                      key={`${copy}-${skill}`}
                      className="chip inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap text-slate-200"
                    >
                      <BrandIcon name={skill} className="h-4 w-4" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
