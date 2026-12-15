import { Fragment, type ReactNode } from 'react';

const INLINE_TECH_PATTERN =
  /(POST \/v1\/[a-z/]+|heuristic_fallback|ROW_NUMBER\(\)|BEFORE UPDATE OR DELETE OR TRUNCATE|int64\/BIGINT|24\/24|25\/25)/g;

/**
 * Renders technical identifiers (API paths, SQL clauses, fallback flags)
 * inside subtle monospace spans without requiring raw HTML in data files.
 */
export function renderTechnicalText(text: string): ReactNode {
  const parts = text.split(INLINE_TECH_PATTERN);
  if (parts.length === 1) {
    return text;
  }

  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <code
          key={`${part}-${index}`}
          className="break-words rounded border border-[var(--border-hairline)] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.84em] text-[var(--accent)]"
        >
          {part}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
