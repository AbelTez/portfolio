import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <SectionHeader
        index="03"
        label="Technical Matrix"
        title="Technical Skills"
        subtitle="Core languages, frameworks, data stores, and operational tooling used across production APIs, mobile clients, and ML pipelines."
        headingId="skills-heading"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group, idx) => (
          <motion.div
            key={group.domain}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass-card min-w-0 rounded-xl p-6 transition-colors hover:border-[var(--border-strong)]"
          >
            <h3 className="text-sm font-semibold tracking-wide text-[var(--accent)] uppercase">
              {group.domain}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[#0c1324]/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--border-strong)]"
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
