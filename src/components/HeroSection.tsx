import { ArrowUpRight, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { CONTACT_INFO, TECH_STACK } from '../data/portfolio';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_50%_-30%,rgba(37,99,235,0.32),rgba(7,11,20,0)_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.55)] to-transparent"
      />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold tracking-wide text-[#bfdbfe]">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse rounded-full bg-[#3b82f6] opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-[#60a5fa]" />
            </span>
            Piloto Fechado Aberto • Nuvemshop
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Lucas Souza
            <span className="mt-3 block bg-gradient-to-r from-[#60a5fa] via-[#93c5fd] to-[#e0f2fe] bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
              Engenharia Full Stack que gera receita
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Desenvolvo aplicações web de ponta a ponta em <strong className="font-semibold text-[var(--text-primary)]">.NET 9, React 19 e PostgreSQL</strong> — e criei o{' '}
            <strong className="font-semibold text-[var(--text-primary)]">SincroShop</strong>, um copiloto de IA que
            encontra produtos, reescreve com SEO e publica direto na Nuvemshop.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#sincroshop"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[rgba(37,99,235,0.28)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Sparkles aria-hidden="true" className="size-4" />
              Testar o SincroShop (Piloto)
            </a>
            <a
              href={CONTACT_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--bg-elevated)]"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Contratar / WhatsApp
              <ArrowUpRight aria-hidden="true" className="size-4 text-[var(--text-muted)]" />
            </a>
          </div>

          <p className="mt-5 flex items-start gap-2 text-sm text-[var(--text-muted)]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#60a5fa]" />
            Consumo de crédito apenas quando o produto é publicado ou exportado com sucesso.
          </p>
        </div>

        {/* Para usar uma foto real, troque este bloco por <img src="/avatar.jpg" alt="Lucas Souza" />. */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_70%_10%,rgba(59,130,246,0.32),transparent_70%)] blur-2xl"
          />
          <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[rgba(12,19,34,0.9)] shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-white/[0.02] px-4 py-3">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#f87171]/80" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#fbbf24]/80" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#34d399]/80" />
              <figcaption className="ml-2 font-mono text-xs text-[var(--text-muted)]">
                sincroshop — piloto fechado
              </figcaption>
            </div>

            <div className="space-y-4 px-4 py-5 font-mono text-[13px] leading-relaxed sm:px-5">
              <div>
                <p className="text-[var(--text-primary)]">
                  <span className="text-[#60a5fa]">$</span> sincroshop extract
                </p>
                <p className="pl-4 break-all text-[var(--text-muted)]">
                  https://fornecedor.com/produto-x
                </p>
                <p className="pl-4 text-emerald-400">
                  ✓ 12 imagens • 4 variações • preços lidos
                </p>
              </div>
              <div>
                <p className="text-[var(--text-primary)]">
                  <span className="text-[#60a5fa]">$</span> sincroshop ai rewrite --seo
                </p>
                <p className="pl-4 text-emerald-400">✓ título e descrição otimizados (pt-BR)</p>
              </div>
              <div>
                <p className="text-[var(--text-primary)]">
                  <span className="text-[#60a5fa]">$</span> sincroshop publish --nuvemshop
                </p>
                <p className="pl-4 text-emerald-400">
                  ✓ produto publicado • 1 crédito consumido
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--accent-soft)] px-4 py-3 text-xs sm:px-5">
              <span className="font-medium text-[#bfdbfe]">5 créditos grátis na 1ª loja conectada</span>
              <span className="rounded-full bg-[rgba(59,130,246,0.2)] px-2 py-0.5 font-semibold text-[#dbeafe]">
                Nuvemshop
              </span>
            </div>
          </figure>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] bg-[rgba(7,11,20,0.6)]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-5 sm:px-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Stack em produção
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
