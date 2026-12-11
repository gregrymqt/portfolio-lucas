import { Check, Copy, Github, Linkedin, MessageCircle } from 'lucide-react';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ABOUT_PROFILE, CONTACT_CHANNELS } from '../services/portfolioData';
import { cn } from '../lib/utils';

const EXTERNAL_LINK = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

const JOURNEY = [
  {
    title: ABOUT_PROFILE.education[0],
    detail:
      'Base em desenvolvimento web, redes e banco de dados construída com projetos práticos desde o ensino técnico.',
  },
  {
    title: ABOUT_PROFILE.education[1],
    detail:
      'Formação multiplataforma: APIs em .NET, interfaces em React/TypeScript e aplicações mobile.',
  },
  {
    title: 'Monitoramento e tuning de SQL Server em produção',
    detail:
      'Diagnóstico de queries lentas, planos de execução, índices e rotinas de backup em ambientes críticos.',
  },
  {
    title: 'Produtos SaaS multi-tenant em produção',
    detail:
      'SincroShop e GastroPDV: PostgreSQL RLS, filas, cache, pagamentos e deploy em VPS Linux.',
  },
] as const;

const REVEAL_STAGGER_MS = 70;

export function AboutContactSection() {
  const { copiedKey, copyText } = useCopyFeedback();
  const { ref: aboutRef, revealProps: aboutReveal } = useScrollReveal<HTMLElement>({
    threshold: 0.15,
  });
  const { ref: contactRef, revealProps: contactReveal } = useScrollReveal<HTMLElement>({
    staggerMs: REVEAL_STAGGER_MS,
    threshold: 0.15,
  });

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2">
        <article
          ref={aboutRef}
          {...aboutReveal}
          className="flex flex-col gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] md:p-8"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Sobre
            </span>
            <h2
              id="sobre-heading"
              className="text-2xl font-semibold leading-tight text-[var(--text-primary)] md:text-3xl"
            >
              {ABOUT_PROFILE.headline}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {ABOUT_PROFILE.summary}
            </p>
          </div>

          <ol className="space-y-4">
            {JOURNEY.map((item, index) => (
              <li key={item.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[11px] font-semibold text-[var(--text-muted)]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-1">
            <a
              href={ABOUT_PROFILE.githubUrl}
              {...EXTERNAL_LINK}
              className="motion-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
            >
              <Github className="motion-icon-shift h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={ABOUT_PROFILE.linkedinUrl}
              {...EXTERNAL_LINK}
              className="motion-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
            >
              <Linkedin className="motion-icon-shift h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </article>

        <section
          id="contato"
          ref={contactRef}
          {...contactReveal}
          aria-labelledby="contato-heading"
          className="flex flex-col gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] md:p-8"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Contato
            </span>
            <h2
              id="contato-heading"
              className="text-2xl font-semibold leading-tight text-[var(--text-primary)] md:text-3xl"
            >
              Vamos conversar sobre o seu projeto.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Copie o canal que preferir ou abra a conversa direto no WhatsApp. Respondo em até um
              dia útil.
            </p>
          </div>

          <div className="space-y-3">
            {CONTACT_CHANNELS.map((channel) => {
              const isCopied = copiedKey === channel.key;

              return (
                <div
                  key={channel.key}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {channel.label}
                    </p>
                    <p
                      className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]"
                      title={channel.value}
                    >
                      {channel.value}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(channel.key, channel.copyValue)}
                    aria-label={
                      isCopied ? `${channel.label} copiado` : `Copiar ${channel.label}`
                    }
                    className={cn(
                      'motion-btn inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold',
                      isCopied
                        ? 'border-[var(--accent-brand)] bg-[var(--accent-soft)] text-[var(--accent-brand)]'
                        : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-pill)]'
                    )}
                  >
                    <span
                      key={isCopied ? 'copied' : 'idle'}
                      className="animate-content-swap inline-flex items-center gap-1.5"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isCopied ? 'Copiado!' : 'Copiar'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <a
            href={ABOUT_PROFILE.whatsappUrl}
            {...EXTERNAL_LINK}
            className="motion-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)]"
          >
            <MessageCircle className="motion-icon-shift h-4 w-4" aria-hidden="true" />
            Chamar no WhatsApp
          </a>

          <p className="sr-only" aria-live="polite">
            {copiedKey ? 'Valor copiado para a área de transferência.' : ''}
          </p>
        </section>
      </div>
    </section>
  );
}
