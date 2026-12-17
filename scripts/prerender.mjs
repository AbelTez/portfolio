/**
 * Bakes the portfolio content into dist/index.html as real HTML.
 *
 * Why: the app is a client-rendered SPA, so the shipped document was just
 * `<div id="root"></div>`. Google can execute JavaScript, but the AI crawlers
 * that matter for being *recommended* — GPTBot, ClaudeBot, PerplexityBot,
 * Google-Extended, Bingbot's AI fetchers — largely do not. They were seeing an
 * empty page.
 *
 * This renders the same data the React components render, into semantic
 * markup, and injects it into #root. React's createRoot replaces it on mount,
 * so there is exactly one source of truth and nothing to keep in sync by hand
 * (and nothing that could count as cloaking — the text is identical).
 */
import { build } from 'esbuild';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distHtml = join(root, 'dist', 'index.html');
const tempBundle = join(root, 'dist', '.portfolio-data.mjs');

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const list = (items) =>
  `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`;

const link = (href, label) =>
  `<a href="${escape(href)}">${escape(label)}</a>`;

function renderExperience(experience) {
  return experience
    .map((job) => {
      const parts = [
        `<h3>${escape(job.role)} — ${escape(job.company)}</h3>`,
        `<p>${escape(job.period)} · ${escape(job.location)}${
          job.employmentType ? ` · ${escape(job.employmentType)}` : ''
        }</p>`,
        list(job.highlights),
        `<p>Technologies: ${job.tags.map(escape).join(', ')}</p>`,
      ];
      if (job.companyUrl) {
        parts.push(`<p>${link(job.companyUrl, job.company)}</p>`);
      }
      if (job.externalLink) {
        parts.push(
          `<p>${link(job.externalLink.url, job.externalLink.label)}</p>`,
        );
      }
      return `<article>${parts.join('')}</article>`;
    })
    .join('');
}

function renderSystems(systems) {
  return systems
    .map((system) => {
      const parts = [
        `<h3>${escape(system.title)}</h3>`,
        `<p>${escape(system.badge)}${
          system.period ? ` · ${escape(system.period)}` : ''
        }</p>`,
        `<p>${escape(system.summary)}</p>`,
        `<p>Stack: ${system.stack.map(escape).join(', ')}</p>`,
      ];

      if (system.architectureNote) {
        parts.push(`<p>${escape(system.architectureNote)}</p>`);
      }

      if (system.deepDive) {
        parts.push(`<h4>Problem</h4><p>${escape(system.deepDive.problem)}</p>`);
        parts.push(
          `<h4>Architecture and invariants</h4>${list(
            system.deepDive.architecturalDecisions,
          )}`,
        );
        parts.push(
          `<h4>Scale and verification</h4>${list(
            system.deepDive.scaleAndVerification,
          )}`,
        );
        if (system.deepDive.endpoints?.length) {
          parts.push(
            `<h4>Endpoints</h4>${list(system.deepDive.endpoints)}`,
          );
        }
      }

      if (system.links.length) {
        parts.push(
          `<p>${system.links
            .map((l) => link(l.url, `${system.shortTitle} — ${l.label}`))
            .join(' · ')}</p>`,
        );
      }

      return `<article>${parts.join('')}</article>`;
    })
    .join('');
}

function renderStaticContent(portfolio) {
  const { profile, experience, systems, skills, education, leadership } =
    portfolio;

  return [
    '<main>',
    `<h1>${escape(profile.name)}</h1>`,
    `<p>${escape(profile.title)}</p>`,
    `<p>${escape(profile.location)} (${escape(profile.timezone)})</p>`,
    `<p>${escape(profile.summary)}</p>`,
    `<p>${escape(profile.availability)}</p>`,

    '<h2>Contact</h2>',
    '<ul>',
    `<li>${link(`mailto:${profile.email}`, profile.email)}</li>`,
    `<li>${escape(profile.phone)}</li>`,
    `<li>${link(profile.githubUrl, `GitHub: ${profile.githubHandle}`)}</li>`,
    `<li>${link(profile.linkedinUrl, 'LinkedIn')}</li>`,
    `<li>${link(profile.resumeUrl, 'Resume (PDF)')}</li>`,
    '</ul>',

    '<h2>Highlights</h2>',
    '<ul>',
    ...profile.proofMetrics.map(
      (metric) =>
        `<li>${escape(metric.value)} — ${escape(metric.label)}: ${escape(
          metric.detail,
        )}</li>`,
    ),
    '</ul>',

    '<h2>Professional Experience</h2>',
    renderExperience(experience),

    '<h2>Selected Systems and Open Source</h2>',
    renderSystems(systems),

    '<h2>Technical Skills</h2>',
    ...skills.map(
      (group) =>
        `<h3>${escape(group.domain)}</h3>${list(group.items)}`,
    ),

    '<h2>Education</h2>',
    `<p>${escape(education.degree)}, ${escape(education.institution)} — ${escape(
      education.status,
    )}, ${escape(education.location)}</p>`,

    '<h2>Leadership and Achievements</h2>',
    ...leadership.map(
      (item) =>
        `<h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>`,
    ),
    '</main>',
  ].join('');
}

async function loadPortfolio() {
  await build({
    entryPoints: [join(root, 'src', 'data', 'portfolio.ts')],
    outfile: tempBundle,
    bundle: true,
    format: 'esm',
    platform: 'node',
    logLevel: 'silent',
  });
  const module = await import(`${tempBundle}?t=${Date.now()}`);
  await rm(tempBundle, { force: true });
  return module.portfolio;
}

const portfolio = await loadPortfolio();
const html = await readFile(distHtml, 'utf8');

const marker = '<div id="root"></div>';
if (!html.includes(marker)) {
  throw new Error(
    `prerender: could not find ${marker} in dist/index.html — did the build output change?`,
  );
}

const content = renderStaticContent(portfolio);
const injected = html.replace(marker, `<div id="root">${content}</div>`);

await writeFile(distHtml, injected, 'utf8');

const added = injected.length - html.length;
console.log(
  `prerender: injected ${added.toLocaleString()} chars of crawlable content into dist/index.html`,
);
