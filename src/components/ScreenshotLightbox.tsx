import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ExternalLink, SystemScreenshot } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

interface ScreenshotLightboxProps {
  title: string | null;
  badge?: string;
  screenshots: SystemScreenshot[];
  initialIndex: number;
  links?: ExternalLink[];
  onClose: () => void;
}

export function ScreenshotLightbox({
  title,
  badge,
  screenshots,
  initialIndex,
  links = [],
  onClose,
}: ScreenshotLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imgError, setImgError] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setImgError(false);
  }, [title, initialIndex]);

  useEffect(() => {
    if (!title || screenshots.length === 0) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => closeRef.current?.focus(), 15);
    const total = screenshots.length;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        e.preventDefault();
        setImgError(false);
        setCurrentIndex((i) => (i + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        e.preventDefault();
        setImgError(false);
        setCurrentIndex((i) => (i - 1 + total) % total);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [title, screenshots.length, onClose]);

  const activeShot = screenshots[currentIndex] ?? screenshots[0];

  return (
    <AnimatePresence>
      {title && activeShot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[#060a14]/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#10192e] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {badge && (
                    <span className="text-xs font-semibold text-[var(--accent)]">
                      {badge}
                    </span>
                  )}
                  {screenshots.length > 1 && (
                    <span className="text-xs text-[var(--text-muted)]">
                      {currentIndex + 1} / {screenshots.length}
                    </span>
                  )}
                </div>
                <h3
                  id="lightbox-title"
                  className="truncate text-base font-semibold text-[var(--text-ink)] sm:text-lg"
                >
                  {title}
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close full-size screenshot view"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-white/[0.05] text-[var(--text-slate)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0a101f] p-4 sm:p-6">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    setCurrentIndex(
                      (i) => (i - 1 + screenshots.length) % screenshots.length,
                    );
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#10192e]/90 text-[var(--text-ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              {imgError ? (
                <div className="flex h-64 items-center justify-center text-xs text-[var(--text-slate)]">
                  Unable to load {activeShot.src}
                </div>
              ) : (
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  onError={() => setImgError(true)}
                  className="max-h-[60vh] w-auto rounded-md border border-[var(--border-hairline)] object-contain shadow-xl"
                />
              )}

              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    setCurrentIndex((i) => (i + 1) % screenshots.length);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#10192e]/90 text-[var(--text-ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Caption & Thumbnail Strip */}
            <div className="space-y-3 border-t border-[var(--border-hairline)] bg-[#0c1324] px-4 py-4 sm:px-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-200">
                  <span className="mr-2 font-semibold text-[var(--accent)]">
                    [{activeShot.label}]
                  </span>
                  {activeShot.caption}
                </p>

                {links.length > 0 && (
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <BrandIcon
                          name={link.kind === 'github' ? 'github' : 'live'}
                          className="h-3.5 w-3.5"
                        />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {screenshots.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setCurrentIndex(idx);
                      }}
                      className={`shrink-0 overflow-hidden rounded border transition-all ${
                        idx === currentIndex
                          ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                          : 'border-[var(--border-hairline)] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.label}
                        loading="lazy"
                        className="h-12 w-20 object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
