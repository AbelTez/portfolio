import { motion } from 'framer-motion';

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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 flex flex-col gap-2.5"
    >
      <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
        <span>{index}</span>
        <span aria-hidden="true" className="text-[var(--text-muted)]">
          —
        </span>
        <span className="text-[var(--text-slate)]">{label}</span>
      </div>
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] sm:text-3xl"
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
