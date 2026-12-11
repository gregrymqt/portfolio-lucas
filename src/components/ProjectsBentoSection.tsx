import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowUpRight, Pause, Play, ServerCog } from 'lucide-react';
import { PortfolioImage } from './PortfolioImage';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PROJECT_CASES } from '../services/portfolioData';
import { cn } from '../lib/utils';
import type { ProjectCase } from '../types/portfolio';

const SECONDARY_SPANS = [
  'md:col-span-3 lg:col-span-2',
  'md:col-span-3 lg:col-span-3',
  'md:col-span-6 lg:col-span-3',
] as const;

const FALLBACK_SPAN = 'md:col-span-6 lg:col-span-3';

const REVEAL_STAGGER_MS = 70;
const PREVIEW_INTERVAL_MS = 5600;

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
        'motion-btn inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold',
        variant === 'solid'
          ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)]'
          : 'border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-pill)]'
      )}
    >
      {project.ctaLabel}
      <ArrowUpRight className="motion-icon-shift h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function CasePreview({ projects }: { projects: ProjectCase[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const instanceId = useId();

  const activeProject = projects[activeIndex] ?? projects[0];
  const isPaused = isHovered || isFocusWithin || !isAuto;

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, PREVIEW_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, projects.length]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setIsAuto(false);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = projects.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = activeIndex === lastIndex ? 0 : activeIndex + 1;
    if (event.key === 'ArrowLeft') nextIndex = activeIndex === 0 ? lastIndex : activeIndex - 1;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = lastIndex;

    if (nextIndex === null) return;

    event.preventDefault();
    selectTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Prévia interativa
        </p>
        <div className="flex items-center gap-1.5">
          <div
            role="tablist"
            aria-label="Prévia dos cases"
            aria-orientation="horizontal"
            className="flex items-center gap-1"
            onKeyDown={handleTabKeyDown}
          >
            {projects.map((project, index) => (
              <button
                key={project.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${instanceId}-tab-${project.id}`}
                aria-selected={index === activeIndex}
                aria-controls={`${instanceId}-panel`}
                tabIndex={index === activeIndex ? 0 : -1}
                aria-label={`Ver case ${project.title}`}
                onClick={() => selectTab(index)}
                className={cn(
                  'inline-flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors duration-200',
                  index === activeIndex
                    ? 'border-[var(--accent-brand)] bg-[var(--accent-soft)] text-[var(--accent-brand)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]'
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={isAuto ? 'Pausar prévia automática' : 'Retomar prévia automática'}
            onClick={() => setIsAuto((current) => !current)}
            className="motion-btn inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]"
          >
            {isAuto ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id={`${instanceId}-panel`}
        role="tabpanel"
        aria-labelledby={`${instanceId}-tab-${activeProject.id}`}
        tabIndex={0}
        className="mt-3 min-h-[6.5rem]"
      >
        <div key={activeProject.id} className="animate-content-swap space-y-1.5">
          <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-brand)]">
            {activeProject.badge}
          </span>
          <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
            {activeProject.title}
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {activeProject.architecture}
          </p>
        </div>
      </div>
    </div>
  );
}

function FeaturedCase({ project, projects }: { project: ProjectCase; projects: ProjectCase[] }) {
  const { ref, revealProps } = useScrollReveal<HTMLElement>({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      {...revealProps}
      className="motion-card flex flex-col gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] md:col-span-6 md:p-7 lg:col-span-4"
    >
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

        <div className="space-y-4">
          {project.assetKey ? (
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <PortfolioImage assetKey={project.assetKey} />
            </div>
          ) : null}
          <CasePreview projects={projects} />
        </div>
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
  const { ref, revealProps } = useScrollReveal<HTMLElement>({
    staggerMs: (index + 1) * REVEAL_STAGGER_MS,
    threshold: 0.15,
  });

  return (
    <article
      ref={ref}
      {...revealProps}
      className={cn(
        'motion-card flex flex-col gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] md:p-6',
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
            <ServerCog className="motion-icon-shift h-5 w-5" aria-hidden="true" />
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
  const { ref: headerRef, revealProps: headerReveal } = useScrollReveal<HTMLElement>({
    threshold: 0.2,
  });
  const featuredCase = PROJECT_CASES.find((project) => project.featured) ?? PROJECT_CASES[0];
  const secondaryCases = PROJECT_CASES.filter((project) => project !== featuredCase);

  return (
    <section id="projetos" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <header ref={headerRef} {...headerReveal} className="max-w-2xl space-y-3">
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
        <FeaturedCase project={featuredCase} projects={PROJECT_CASES} />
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
