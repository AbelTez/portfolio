import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { education, leadership } = portfolio;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <SectionHeader
        index="04"
        label="Background"
        title="Education & Leadership"
        headingId="education-heading"
      />

      <div className="grid grid-cols-1 gap-7 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card min-w-0 rounded-xl p-6 md:col-span-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </span>
            <span className="rounded-full border border-[var(--border-hairline)] bg-white/[0.05] px-2.5 py-0.5 text-xs font-medium text-slate-200">
              {education.status}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-ink)]">
            {education.institution}
          </h3>
          <p className="mt-1 text-sm font-medium text-slate-300">
            {education.degree}
          </p>

          <dl className="mt-5 space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--text-slate)]">Academic Standing</dt>
              <dd className="font-semibold text-emerald-300 tabular-nums">
                {education.gpa}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--text-slate)]">Location</dt>
              <dd className="text-slate-200">{education.location}</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card min-w-0 rounded-xl p-6 md:col-span-3"
        >
          <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            <Award className="h-4 w-4" aria-hidden="true" />
            Leadership &amp; Achievements
          </h3>

          <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
            {leadership.map((item) => (
              <li key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                <div className="text-sm font-semibold text-[var(--text-ink)]">
                  {item.title}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-slate)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
