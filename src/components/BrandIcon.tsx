import type { CSSProperties, ComponentType } from 'react';
import {
  siAndroid,
  siCplusplus,
  siDart,
  siDocker,
  siExpress,
  siFastapi,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGmail,
  siGo,
  siJavascript,
  siJsonwebtokens,
  siKeycloak,
  siKotlin,
  siLinux,
  siMongodb,
  siMysql,
  siN8n,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenapiinitiative,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPrisma,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import {
  Activity,
  Bot,
  Boxes,
  CalendarCheck2,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  Lock,
  Mic,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Theater,
  Workflow,
} from 'lucide-react';

interface BrandEntry {
  icon?: SimpleIcon;
  color: string;
  customSvg?: 'linkedin';
  lucide?: ComponentType<{ className?: string; style?: CSSProperties }>;
}

const BRAND_MAP: Record<string, BrandEntry> = {
  // Social & Links
  github: { icon: siGithub, color: '#e2e8f0' },
  linkedin: { customSvg: 'linkedin', color: '#38bdf8' },
  email: { icon: siGmail, color: '#f87171' },
  gmail: { icon: siGmail, color: '#f87171' },
  resume: { lucide: FileText, color: '#93c5fd' },
  live: { lucide: Globe, color: '#38bdf8' },
  demo: { lucide: Activity, color: '#34d399' },

  // Languages
  python: { icon: siPython, color: '#60a5fa' },
  typescript: { icon: siTypescript, color: '#60a5fa' },
  javascript: { icon: siJavascript, color: '#facc15' },
  go: { icon: siGo, color: '#38bdf8' },
  dart: { icon: siDart, color: '#38bdf8' },
  sql: { icon: siPostgresql, color: '#93c5fd' },
  kotlin: { icon: siKotlin, color: '#a78bfa' },
  java: { icon: siOpenjdk, color: '#fb923c' },
  'c++': { icon: siCplusplus, color: '#60a5fa' },

  // Frontend & Mobile
  react: { icon: siReact, color: '#38bdf8' },
  'react 19': { icon: siReact, color: '#38bdf8' },
  'next.js': { icon: siNextdotjs, color: '#f1f5f9' },
  'next.js 15': { icon: siNextdotjs, color: '#f1f5f9' },
  vite: { icon: siVite, color: '#a78bfa' },
  'tailwind css': { icon: siTailwindcss, color: '#38bdf8' },
  flutter: { icon: siFlutter, color: '#60a5fa' },
  riverpod: { icon: siDart, color: '#38bdf8' },
  'riverpod 3': { icon: siDart, color: '#38bdf8' },
  go_router: { icon: siFlutter, color: '#93c5fd' },
  drift: { icon: siSqlite, color: '#60a5fa' },
  'drift / sqlite': { icon: siSqlite, color: '#60a5fa' },

  // Backend & APIs
  'node.js': { icon: siNodedotjs, color: '#4ade80' },
  'express.js': { icon: siExpress, color: '#e2e8f0' },
  express: { icon: siExpress, color: '#e2e8f0' },
  nestjs: { icon: siNestjs, color: '#f43f5e' },
  fastapi: { icon: siFastapi, color: '#2dd4bf' },
  'rest apis': { icon: siOpenapiinitiative, color: '#a3e635' },
  openapi: { icon: siOpenapiinitiative, color: '#a3e635' },
  sqlc: { icon: siGo, color: '#38bdf8' },
  prisma: { icon: siPrisma, color: '#93c5fd' },
  alembic: { lucide: Database, color: '#93c5fd' },
  arq: { icon: siRedis, color: '#f87171' },
  'redis / arq': { icon: siRedis, color: '#f87171' },
  playwright: { lucide: Theater, color: '#4ade80' },
  n8n: { icon: siN8n, color: '#fb7185' },
  'firebase cloud functions': { icon: siFirebase, color: '#fbbf24' },
  'firebase functions': { icon: siFirebase, color: '#fbbf24' },

  // AI & ML
  'applied ml': { lucide: Cpu, color: '#818cf8' },
  'predictive modeling': { lucide: Activity, color: '#60a5fa' },
  'calibration & evaluation': { lucide: Sparkles, color: '#c084fc' },
  rag: { lucide: Search, color: '#38bdf8' },
  'llm integration': { lucide: Bot, color: '#93c5fd' },
  ollama: { icon: siOllama, color: '#f1f5f9' },
  'speech ai': { lucide: Mic, color: '#60a5fa' },
  'self-hosted speech ai': { lucide: Mic, color: '#60a5fa' },
  'quantized llms': { lucide: Cpu, color: '#a78bfa' },
  nlp: { lucide: Sparkles, color: '#38bdf8' },
  'scikit-learn': { icon: siScikitlearn, color: '#fb923c' },
  lightgbm: { lucide: Layers, color: '#4ade80' },
  'logistic l2': { lucide: Activity, color: '#60a5fa' },
  pytorch: { icon: siPytorch, color: '#fb923c' },
  pandas: { icon: siPandas, color: '#a78bfa' },
  pgvector: { icon: siPostgresql, color: '#60a5fa' },
  'postgresql + pgvector': { icon: siPostgresql, color: '#60a5fa' },
  'deterministic policy': { lucide: ShieldCheck, color: '#34d399' },
  'leakage-free ml': { lucide: ShieldCheck, color: '#38bdf8' },

  // Databases
  postgresql: { icon: siPostgresql, color: '#60a5fa' },
  'postgresql rls': { icon: siPostgresql, color: '#60a5fa' },
  'postgresql (rls, triggers, window functions)': {
    icon: siPostgresql,
    color: '#60a5fa',
  },
  'sqlite (wal)': { icon: siSqlite, color: '#60a5fa' },
  'cloud firestore': { icon: siFirebase, color: '#fbbf24' },
  mysql: { icon: siMysql, color: '#60a5fa' },
  mongodb: { icon: siMongodb, color: '#4ade80' },
  supabase: { icon: siSupabase, color: '#34d399' },
  redis: { icon: siRedis, color: '#f87171' },

  // Infra & Security
  linux: { icon: siLinux, color: '#facc15' },
  docker: { icon: siDocker, color: '#38bdf8' },
  'self-hosting': { lucide: Server, color: '#93c5fd' },
  git: { icon: siGit, color: '#fb923c' },
  'github actions': { icon: siGithubactions, color: '#60a5fa' },
  'ci/cd': { lucide: Workflow, color: '#60a5fa' },
  keycloak: { icon: siKeycloak, color: '#60a5fa' },
  oidc: { lucide: Lock, color: '#93c5fd' },
  jwt: { icon: siJsonwebtokens, color: '#f472b6' },
  'automated testing': { lucide: TestTube2, color: '#34d399' },
  testcontainers: { icon: siDocker, color: '#38bdf8' },
  'firebase authentication': { icon: siFirebase, color: '#fbbf24' },
  'firebase security rules': { icon: siFirebase, color: '#fbbf24' },
  'firebase emulator suite': { icon: siFirebase, color: '#fbbf24' },
  'pnpm monorepo': { lucide: Boxes, color: '#fbbf24' },
  'system architecture': { lucide: Layers, color: '#93c5fd' },
  'backend apis': { lucide: Server, color: '#60a5fa' },
  'relational databases': { icon: siPostgresql, color: '#60a5fa' },
  'auth & rbac': { lucide: ShieldCheck, color: '#34d399' },
  deployments: { icon: siDocker, color: '#38bdf8' },
  'full-stack operations': { lucide: Layers, color: '#93c5fd' },
  'booking state transitions': { lucide: CalendarCheck2, color: '#60a5fa' },
  'payment review': { lucide: ShieldCheck, color: '#34d399' },
  'operational dashboards': { lucide: Activity, color: '#38bdf8' },
  'escrow messaging': { lucide: ShieldCheck, color: '#34d399' },
  '3-stream admin console': { lucide: Activity, color: '#60a5fa' },
  'i18n (en / አማ)': { lucide: Globe, color: '#93c5fd' },
  android: { icon: siAndroid, color: '#4ade80' },
};

interface BrandIconProps {
  name: string;
  className?: string;
}

export function BrandIcon({ name, className = 'h-3.5 w-3.5' }: BrandIconProps) {
  const key = name.trim().toLowerCase();
  const entry = BRAND_MAP[key];

  if (entry?.customSvg === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
        style={{ color: entry.color }}
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }

  if (entry?.icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
        style={{ color: entry.color }}
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  if (entry?.lucide) {
    const LucideComp = entry.lucide;
    return (
      <LucideComp
        className={`shrink-0 ${className}`}
        style={{ color: entry.color }}
      />
    );
  }

  return (
    <Globe
      className={`shrink-0 ${className}`}
      style={{ color: '#93c5fd' }}
      aria-hidden="true"
    />
  );
}
