import { ArrowUpRight, ServerCog } from 'lucide-react';
import { PortfolioImage } from './PortfolioImage';
import { PROJECT_CASES } from '../services/portfolioData';
import { cn } from '../lib/utils';
import type { ProjectCase } from '../types/portfolio';

const SECONDARY_SPANS = [
  'md:col-span-3 lg:col-span-2',
  'md:col-span-3 lg:col-span-3',
  'md:col-span-6 lg:col-span-3',
] as const;

const FALLBACK_SPAN = 'md:col-span-6 lg:col-span-3';

const EXTERNAL_LINK = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

function TechTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologias do projeto">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-[var(--bg-pill)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function CaseLink({ project, variant }: { project: ProjectCase; variant: 'solid' | 'outline' }) {
  if (!project.href || !project.ctaLabel) {
    return null;
  }

  return (
    <a
      href={project.href}
      {...EXTERNAL_LINK}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200',
        variant === 'solid'
          ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)]'
          : 'border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-pill)]'
      )}
    >
      {project.ctaLabel}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function FeaturedCase({ project }: { project: ProjectCase }) {
  return (
    <article className="interactive-surface flex flex-col gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] md:col-span-6 md:p-7 lg:col-span-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-brand)]">
          {project.badge}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Case 01
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold leading-tight text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {project.architecture}
          </p>
          <TechTags tags={project.tags} />
          <CaseLink project={project} variant="solid" />
        </div>

        {project.assetKey ? (
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <PortfolioImage assetKey={project.assetKey} />
          </div>
        ) : null}
      </div>
    </article>
  );
}

function CaseCard({
  project,
  index,
  spanClass,
}: {
  project: ProjectCase;
  index: number;
  spanClass: string;
}) {
  return (
    <article
      className={cn(
        'interactive-surface flex flex-col gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] md:p-6',
        spanClass
      )}
    >
      {project.assetKey ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <PortfolioImage assetKey={project.assetKey} />
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-brand)]">
            <ServerCog className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="font-mono text-xs text-[var(--text-muted)]">infra-dba-core · open source</p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
          {project.badge}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Case {String(index + 2).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-xl font-semibold leading-tight text-[var(--text-primary)]">
        {project.title}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
      <TechTags tags={project.tags} />

      <div className="mt-auto pt-1">
        <CaseLink project={project} variant="outline" />
      </div>
    </article>
  );
}

export function ProjectsBentoSection() {
  const featuredCase = PROJECT_CASES.find((project) => project.featured) ?? PROJECT_CASES[0];
  const secondaryCases = PROJECT_CASES.filter((project) => project !== featuredCase);

  return (
    <section id="projetos" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <header className="max-w-2xl space-y-3">
        <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          Projetos
        </span>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">
          Produtos reais, do banco de dados à interface.
        </h2>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">
          Sistemas em produção que unem arquitetura multi-tenant, integrações de pagamento e
          automação de infraestrutura.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
        <FeaturedCase project={featuredCase} />
        {secondaryCases.map((project, index) => (
          <CaseCard
            key={project.id}
            project={project}
            index={index}
            spanClass={SECONDARY_SPANS[index] ?? FALLBACK_SPAN}
          />
        ))}
      </div>
    </section>
  );
}
