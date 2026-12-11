import { useScrollReveal } from '../hooks/useScrollReveal';
import { STACK_PILLARS } from '../services/portfolioData';

interface StackPillarProps {
  pillar: string;
  index: number;
}

function StackPillar({ pillar, index }: StackPillarProps) {
  const { ref, revealProps } = useScrollReveal<HTMLLIElement>({ staggerMs: index * 70 });

  return (
    <li ref={ref} {...revealProps}>
      <span className="motion-card inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
        <span
          aria-hidden="true"
          className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent-brand)]"
        />
        {pillar}
      </span>
    </li>
  );
}

export function StackStripSection() {
  return (
    <section
      aria-labelledby="stack-strip-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-6 md:px-8 sm:flex-row sm:items-center sm:gap-6">
        <h2
          id="stack-strip-heading"
          className="shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]"
        >
          Stack em produção
        </h2>

        <ul className="flex flex-wrap items-center gap-2">
          {STACK_PILLARS.map((pillar, index) => (
            <StackPillar key={pillar} pillar={pillar} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
