import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

const HeroWebCanvas = lazy(() =>
  import('./HeroWebCanvas').then((m) => ({
    default: m.HeroWebCanvas,
  })),
);

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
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
      className="relative overflow-hidden border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      {/* Interactive moving 3D web-like structure in Hero */}
      <div className="pointer-events-none absolute inset-0 -mx-4 sm:mx-0">
        <Suspense fallback={null}>
          <HeroWebCanvas />
        </Suspense>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0c1324]/92 via-[#0c1324]/65 to-transparent"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="max-w-3xl space-y-5"
        >
          <p className="text-xs font-semibold tracking-wider text-[var(--text-slate)] uppercase">
            {portfolio.profile.location} · {portfolio.profile.timezone}
          </p>

          <div className="space-y-2.5">
            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-[var(--text-ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              {portfolio.profile.name}
            </h1>
            <p className="text-lg font-medium text-[var(--accent)] sm:text-xl">
              {portfolio.profile.title}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-slate)] sm:text-[1.0625rem]">
            {portfolio.profile.summary}
          </p>
        </motion.div>

        {/* Key Proof Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          aria-label="Engineering proof metrics"
          className="glass-card grid grid-cols-1 divide-y divide-[var(--border-hairline)] rounded-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {portfolio.profile.proofMetrics.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6">
              <div className="text-2xl font-bold tracking-tight text-[var(--text-ink)] tabular-nums sm:text-[1.75rem]">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-200">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-slate)]">
                {metric.detail}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Direct Social & Contact Links (No in-page navigation buttons) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.16}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={portfolio.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-white/[0.06] px-4 text-sm font-medium text-[var(--text-ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="github" className="h-4 w-4" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>

          <a
            href={portfolio.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-white/[0.06] px-4 text-sm font-medium text-[var(--text-ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="linkedin" className="h-4 w-4" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-white/[0.06] px-4 py-2 text-sm font-medium text-[var(--text-ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandIcon name="email" className="h-4 w-4" />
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
      </div>
    </section>
  );
}
