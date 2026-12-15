import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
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
      className="py-24 sm:py-28"
    >
      <SectionHeader
        index="05"
        label="Contact"
        title="Availability & Direct Channels"
        headingId="contact-heading"
      />

      <div className="glass-card rounded-xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-2.5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for Engineering Roles
            </p>
            <p className="text-base leading-relaxed text-[var(--text-ink)]">
              {portfolio.profile.availability}
            </p>
            <p className="text-sm text-[var(--text-slate)]">
              {portfolio.profile.email} · {portfolio.profile.phone}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--accent)]/60 bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
                  <Copy className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </>
              )}
            </button>

            <a
              href={`mailto:${portfolio.profile.email}`}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-white/[0.05] px-4 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="gmail" className="h-4 w-4" />
              <span>Email</span>
            </a>

            <a
              href={portfolio.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-white/[0.04] px-4 text-sm font-medium text-slate-200 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>

            <a
              href={portfolio.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-white/[0.04] px-4 text-sm font-medium text-slate-200 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="linkedin" className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>

            <a
              href={portfolio.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-white/[0.04] px-4 text-sm font-medium text-slate-200 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <BrandIcon name="resume" className="h-4 w-4" />
              <span>Resume PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${portfolio.profile.email} to clipboard.` : ''}
        </span>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {portfolio.profile.name} ·{' '}
          {portfolio.profile.location}
        </p>
        <p>Static TypeScript &amp; React build · Master CV verified</p>
      </div>
    </footer>
  );
}
