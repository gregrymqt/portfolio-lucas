import { ArrowRight, ArrowUpRight, Check, Crown, Gift, Sparkles } from 'lucide-react';
import { SINCROSHOP_APP_URL, SINCROSHOP_PLANS, SINCROSHOP_STEPS } from '../data/portfolio';

export function SincroShopSection() {
  return (
    <section
      id="sincroshop"
      aria-labelledby="sincroshop-title"
      className="relative isolate border-b border-[var(--border-subtle)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_15%_0%,rgba(37,99,235,0.16),transparent_65%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            <Sparkles aria-hidden="true" className="size-3.5 text-[#60a5fa]" />
            SincroShop • Piloto Fechado para lojistas Nuvemshop
          </span>
          <h2
            id="sincroshop-title"
            className="mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Do link do fornecedor ao produto publicado{' '}
            <span className="text-[#60a5fa]">em minutos</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Um copiloto de IA que extrai produtos por URL, reescreve títulos e descrições com foco em SEO e
            publica automaticamente no catálogo da sua loja — ou exporta em CSV quando preferir.
          </p>
          <div className="mt-6">
            <a
              href={SINCROSHOP_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[#93c5fd] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
            >
              Acessar plataforma SincroShop
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </header>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {SINCROSHOP_STEPS.map((item) => (
            <li
              key={item.step}
              className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-accent)]"
            >
              <span
                aria-hidden="true"
                className="font-mono text-xs font-semibold tracking-[0.2em] text-[#60a5fa]"
              >
                ETAPA {item.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.description}</p>
              <ArrowRight
                aria-hidden="true"
                className="mt-4 size-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[#60a5fa]"
              />
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:grid-cols-[1fr_auto_1fr] md:items-center sm:p-6">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Antes • Cadastro bruto do fornecedor
            </span>
            <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
              &ldquo;KIT 12 PCS INOX COZINHA REF 4092 PROMO&rdquo;
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Texto genérico sem SEO, especificações misturadas e fotos soltas para baixar.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[#93c5fd]">
              <Sparkles aria-hidden="true" className="size-3.5" />
              IA SincroShop
            </span>
          </div>

          <div className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] p-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Depois • Publicado na Nuvemshop
            </span>
            <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
              Kit Utensílios de Cozinha Inox 12 Peças — Cabo Ergonômico
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Copy estruturada para conversão, variações mapeadas e imagens prontas no catálogo.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-accent)] bg-[linear-gradient(120deg,rgba(37,99,235,0.18),rgba(12,19,34,0.9))] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[rgba(59,130,246,0.22)] text-[#bfdbfe]"
            >
              <Gift className="size-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                5 créditos gratuitos na conexão da sua primeira loja Nuvemshop
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                1 crédito = 1 produto processado e publicado/exportado com sucesso. Sem sucesso, sem consumo.
              </p>
            </div>
          </div>
          <span className="shrink-0 self-start rounded-full border border-[rgba(147,197,253,0.4)] px-3 py-1 text-xs font-semibold text-[#dbeafe] sm:self-center">
            Bônus de ativação
          </span>
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Escolha seu pacote de créditos
            </h3>
            <p className="text-sm text-[var(--text-muted)]">Sem mensalidade. Você paga pelo que publica.</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SINCROSHOP_PLANS.map((plan) => (
              <article
                key={plan.id}
                aria-labelledby={`plan-${plan.id}`}
                className={[
                  'relative flex flex-col rounded-2xl border p-6',
                  plan.popular
                    ? 'border-[var(--border-accent)] bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(12,19,34,0.96))] shadow-xl shadow-[rgba(37,99,235,0.12)] md:-translate-y-2'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]',
                ].join(' ')}
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg shadow-[rgba(37,99,235,0.4)]">
                    <Crown aria-hidden="true" className="size-3.5" />
                    Mais Popular
                  </span>
                ) : null}

                <h4 id={`plan-${plan.id}`} className="text-lg font-semibold text-[var(--text-primary)]">
                  {plan.name}
                </h4>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{plan.credits} créditos</p>

                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">pagamento único</span>
                </p>
                <p className="mt-1 text-xs font-medium text-[#93c5fd]">{plan.unitPrice}</p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#60a5fa]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Quero o pacote ${plan.name} no WhatsApp`}
                  className={[
                    'mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors',
                    plan.popular
                      ? 'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-accent)]',
                  ].join(' ')}
                >
                  Quero o {plan.name}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
