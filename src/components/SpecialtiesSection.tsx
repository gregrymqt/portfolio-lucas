import { CreditCard, Cpu, Database, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SPECIALTIES } from '../services/portfolioData';
import type { SpecialtyItem } from '../types/portfolio';

const REVEAL_STAGGER_MS = 70;

const SPECIALTY_ICONS: Record<SpecialtyItem['icon'], LucideIcon> = {
  layers: Layers,
  database: Database,
  'credit-card': CreditCard,
  cpu: Cpu,
};

function SpecialtyCard({ specialty, index }: { specialty: SpecialtyItem; index: number }) {
  const { ref, revealProps } = useScrollReveal<HTMLLIElement>({
    staggerMs: index * REVEAL_STAGGER_MS,
    threshold: 0.2,
  });
  const Icon = SPECIALTY_ICONS[specialty.icon];

  return (
    <li
      ref={ref}
      {...revealProps}
      className="motion-card flex h-full flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-brand)]">
          <Icon className="motion-icon-shift h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)]">
        {specialty.title}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        {specialty.description}
      </p>
    </li>
  );
}

export function SpecialtiesSection() {
  const { ref: headerRef, revealProps: headerReveal } = useScrollReveal<HTMLElement>({
    threshold: 0.2,
  });

  return (
    <section id="especialidades" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <header ref={headerRef} {...headerReveal} className="max-w-2xl space-y-3">
        <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          Especialidades
        </span>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">
          Profundidade técnica em quatro frentes.
        </h2>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">
          Da modelagem relacional ao deploy, cada disciplina é aplicada em produtos que já estão
          no ar.
        </p>
      </header>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALTIES.map((specialty, index) => (
          <SpecialtyCard key={specialty.id} specialty={specialty} index={index} />
        ))}
      </ul>
    </section>
  );
}
