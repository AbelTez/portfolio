import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { education, leadership } = portfolio;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-24"
    >
      <SectionHeader
        index="04"
        label="Background"
        title="Education & Leadership"
        headingId="education-heading"
      />

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="panel panel-lift min-w-0 rounded-[28px] p-7 md:col-span-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--accent)] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </span>
            <span className="chip rounded-full px-3 py-1 text-xs font-medium text-slate-200">
              {education.status}
            </span>
          </div>

          <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--text-ink)]">
            {education.institution}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-slate-300">
            {education.degree}
          </p>

          <dl className="mt-6 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--text-slate)]">Academic Standing</dt>
              <dd className="font-mono font-semibold text-emerald-300 tabular-nums">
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
          initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="panel panel-lift min-w-0 rounded-[28px] p-7 md:col-span-3"
        >
          <h3 className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--accent)] uppercase">
            <Award className="h-4 w-4" aria-hidden="true" />
            Leadership &amp; Achievements
          </h3>

          <ul className="mt-5 space-y-5">
            {leadership.map((item, idx) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + idx * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex gap-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]"
                />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[var(--text-ink)]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-slate)]">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
