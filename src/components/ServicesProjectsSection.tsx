import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  ShoppingBag,
  Star,
  type LucideIcon,
} from 'lucide-react';
import { PROJECTS, SERVICES, type ServiceItem } from '../data/portfolio';

const SERVICE_ICONS: Record<ServiceItem['icon'], LucideIcon> = {
  code: Code2,
  bot: Bot,
  'shopping-bag': ShoppingBag,
  cloud: Cloud,
};

const isExternalHref = (href: string) => href.startsWith('http');

export function ServicesProjectsSection() {
  return (
    <>
      <section
        id="servicos"
        aria-labelledby="servicos-title"
        className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Serviços
          </span>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="servicos-title"
              className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Do código ao deploy, com foco no que gera resultado
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              Quatro frentes que cobrem o ciclo completo de um produto digital — da API ao catálogo da loja.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];

              return (
                <li
                  key={service.id}
                  className="group h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6 transition-colors duration-150 hover:border-[var(--border-accent)]"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent-hover)]">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-[var(--text-primary)]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{service.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        id="projetos"
        aria-labelledby="projetos-title"
        className="relative overflow-x-clip bg-[var(--bg-base)] py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Projetos
          </span>

          <h2
            id="projetos-title"
            className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Projetos em destaque
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            {PROJECTS.map((project) => {
              const external = isExternalHref(project.href);

              return (
                <article
                  key={project.id}
                  className={[
                    'flex h-full flex-col rounded-2xl border p-6 sm:p-8',
                    project.featured
                      ? 'border-[var(--border-accent)] bg-[var(--bg-elevated)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {project.subtitle}
                    </p>
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--accent-hover)]">
                        <Star aria-hidden="true" className="size-3" />
                        Case principal
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-accent)] hover:text-[var(--accent-hover)]"
                  >
                    {project.ctaLabel}
                    {external ? (
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    ) : (
                      <ArrowRight aria-hidden="true" className="size-4" />
                    )}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
