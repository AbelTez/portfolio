import { useMemo, type CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';
import { SectionHeader } from './SectionHeader';

const ROW_COUNT = 3;
const ROW_DURATIONS = ['78s', '94s', '68s'];

/**
 * The technical skills section: three ribbons of the whole stack, rolling
 * forever at slightly different speeds and in alternating directions. Each
 * row's content is rendered twice so the -50% keyframe loops with no seam.
 *
 * The ribbons are aria-hidden because they repeat every skill twice; the
 * sr-only list below carries the same skills once, grouped by domain, so
 * assistive tech gets a clean reading.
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
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24"
    >
      <SectionHeader
        index="03"
        label="Technical Matrix"
        title="Technical Skills"
        subtitle="Core languages, frameworks, data stores and operational tooling used across production APIs, mobile clients and ML pipelines."
        headingId="skills-heading"
      />

      <ul className="sr-only">
        {portfolio.skills.map((group) => (
          <li key={group.domain}>
            {group.domain}: {group.items.join(', ')}
          </li>
        ))}
      </ul>

      <div className="marquee-mask mt-12 space-y-4" aria-hidden="true">
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="marquee-viewport relative overflow-hidden"
          >
            <div
              className="marquee-track gap-4"
              data-direction={rowIdx % 2 === 1 ? 'reverse' : undefined}
              style={
                {
                  '--marquee-duration': ROW_DURATIONS[rowIdx],
                } as CSSProperties
              }
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-4 pr-4">
                  {row.map((skill) => (
                    <span
                      key={`${copy}-${skill}`}
                      className="chip inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium whitespace-nowrap text-slate-100"
                    >
                      <BrandIcon name={skill} className="h-5 w-5" />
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
