import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24"
    >
      <SectionHeader
        index="03"
        label="Technical Matrix"
        title="Technical Skills"
        subtitle="Core languages, frameworks, data stores and operational tooling used across production APIs, mobile clients and ML pipelines."
        headingId="skills-heading"
      />

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group, idx) => (
          <motion.div
            key={group.domain}
            initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              delay: (idx % 3) * 0.1,
              ease: EASE_OUT_EXPO,
            }}
            className="min-w-0"
          >
            <h3 className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-[var(--accent)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]"
              />
              {group.domain}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  <BrandIcon name={skill} className="h-3.5 w-3.5" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
