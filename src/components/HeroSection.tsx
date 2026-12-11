import { ArrowRight, Code2, Database, MessageCircle, ShieldCheck } from 'lucide-react';
import { HERO_CONTENT } from '../services/portfolioData';
import { HeroScene3D } from './HeroScene3D';
import { PortfolioImage } from './PortfolioImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative px-5 pb-14 pt-10 sm:pt-14 md:px-8 md:pb-20 md:pt-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start gap-5 animate-reveal sm:gap-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 animate-status-pulse"
            />
            {HERO_CONTENT.badge}
          </p>

          <h1
            id="hero-title"
            className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-balance text-[var(--text-primary)] sm:text-5xl"
          >
            {HERO_CONTENT.title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#projetos"
              className="motion-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)]"
            >
              {HERO_CONTENT.primaryCta}
              <ArrowRight className="motion-icon-shift h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={HERO_CONTENT.whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="motion-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
            >
              <MessageCircle className="motion-icon-shift h-4 w-4" aria-hidden="true" />
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>

          <p className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--text-muted)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-brand)]" aria-hidden="true" />
            {HERO_CONTENT.credentials}
          </p>
        </div>

        <div className="relative animate-reveal" style={{ animationDelay: '120ms' }}>
          <div className="absolute -right-1 -top-6 z-20 h-[17rem] w-[17rem] sm:-right-3 sm:-top-8 lg:-right-6">
            <HeroScene3D className="origin-top-right scale-75 sm:scale-100" />
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 shadow-[var(--shadow-card)]">
            <PortfolioImage
              assetKey="heroWorkstation"
              priority
              className="rounded-[1.25rem]"
            />
          </div>

          <div className="absolute -left-3 top-6 z-10 hidden items-center gap-2.5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 shadow-[var(--shadow-float)] sm:flex lg:-left-6">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-brand)]">
              <Database className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                .NET 9 + PostgreSQL RLS
              </span>
              <span className="text-[0.7rem] text-[var(--text-muted)]">
                Isolamento multi-tenant
              </span>
            </span>
          </div>

          <div className="absolute -right-3 bottom-8 z-10 hidden items-center gap-2.5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 shadow-[var(--shadow-float)] sm:flex lg:-right-6">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-brand)]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                React 19 + TypeScript
              </span>
              <span className="text-[0.7rem] text-[var(--text-muted)]">
                UI tipada ponta a ponta
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
