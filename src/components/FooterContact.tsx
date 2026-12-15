import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../utils/stageMotion';
import { BrandIcon } from './BrandIcon';
import { SectionHeader } from './SectionHeader';

export function FooterContact() {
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
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <SectionHeader
        index="05"
        label="Contact"
        title="Availability & Direct Channels"
        headingId="contact-heading"
      />

      <motion.div
        initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="panel panel-lift relative mt-10 overflow-hidden rounded-[28px] p-7 sm:p-9"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl"
        />

        <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.22em] text-emerald-400 uppercase">
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.25, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              />
              Available for Engineering Roles
            </p>
            <p className="text-base leading-relaxed text-[var(--text-ink)]">
              {portfolio.profile.availability}
            </p>
            <p className="font-mono text-xs text-[var(--text-slate)]">
              {portfolio.profile.email} · {portfolio.profile.phone}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent-soft)] px-5 py-2 text-sm font-semibold text-[var(--accent-hover)] transition-colors hover:bg-[var(--accent)]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="email" className="h-4.5 w-4.5" />
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <span>Copy Email</span>
                  <Copy className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </>
              )}
            </button>

            <a
              href={`mailto:${portfolio.profile.email}`}
              className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="gmail" className="h-4.5 w-4.5" />
              <span>Email</span>
            </a>

            <a
              href={portfolio.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="github" className="h-4.5 w-4.5" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>

            <a
              href={portfolio.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="linkedin" className="h-4.5 w-4.5" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>

            <a
              href={portfolio.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="resume" className="h-4.5 w-4.5" />
              <span>Resume PDF</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${portfolio.profile.email} to clipboard.` : ''}
        </span>
      </motion.div>

      <div className="mt-10 flex flex-col justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {portfolio.profile.name} ·{' '}
          {portfolio.profile.location}
        </p>
        <p>Static TypeScript &amp; React build · Master CV verified</p>
      </div>
    </footer>
  );
}
