import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';

const HeroWebCanvas = lazy(() =>
  import('./HeroWebCanvas').then((m) => ({
    default: m.HeroWebCanvas,
  })),
);

const fadeUp = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export function Hero() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${portfolio.profile.email}`;
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Moving 3D web of nodes and threads behind the introduction */}
      <div className="pointer-events-none absolute inset-0 -mx-4 sm:mx-0">
        <Suspense fallback={null}>
          <HeroWebCanvas />
        </Suspense>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080d1a]/92 via-[#080d1a]/55 to-transparent"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="max-w-3xl space-y-6"
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-[var(--text-slate)] uppercase">
            {portfolio.profile.location} · {portfolio.profile.timezone}
          </p>

          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="text-[2.75rem] leading-[0.95] font-extrabold text-[var(--text-ink)] sm:text-6xl lg:text-7xl"
            >
              {portfolio.profile.name}
            </h1>
            <p className="text-lg font-semibold text-[var(--accent)] sm:text-xl">
              {portfolio.profile.title}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-slate)] sm:text-[1.0625rem]">
            {portfolio.profile.summary}
          </p>
        </motion.div>

        {/* Open proof metrics — no box, no dividers */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.14}
          aria-label="Engineering proof metrics"
          className="grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {portfolio.profile.proofMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              animate={{ y: [0, -5, 0, 4, 0] }}
              transition={{
                duration: 9 + idx * 1.4,
                delay: idx * 0.9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-ink)] tabular-nums sm:text-[2.75rem]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-100">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-slate)]">
                {metric.detail}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Direct social & contact links — icons, not plain text */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.24}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={portfolio.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="github" className="h-4.5 w-4.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>

          <a
            href={portfolio.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="linkedin" className="h-4.5 w-4.5" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="chip inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="email" className="h-4.5 w-4.5" />
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <span>Copy Email</span>
                <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </>
            )}
          </button>

          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${portfolio.profile.email} to clipboard.` : ''}
          </span>
        </motion.div>

        {/* Decorative scroll cue — the page reveals itself as you move */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex items-center gap-3"
        >
          <motion.span
            animate={{ y: [0, 9, 0], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-8 w-px bg-gradient-to-b from-[var(--accent)] to-transparent"
          />
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--text-muted)] uppercase">
            Scroll to reveal
          </span>
        </motion.div>
      </div>
    </section>
  );
}
