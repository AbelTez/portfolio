import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '../utils/stageMotion';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  headingId: string;
}

export function SectionHeader({
  index,
  label,
  title,
  subtitle,
  headingId,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
      className="mb-6 flex flex-col gap-3"
    >
      <div className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.28em] text-[var(--accent)] uppercase">
        <span>{index}</span>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="h-px w-10 origin-left bg-gradient-to-r from-[var(--accent-glow)] to-transparent"
        />
        <span className="text-[var(--text-slate)]">{label}</span>
      </div>
      <h2
        id={headingId}
        className="text-3xl font-extrabold tracking-tight text-[var(--text-ink)] sm:text-[2.5rem] sm:leading-[1.08]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-slate)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
