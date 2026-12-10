import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Link2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { CONTACT_INFO, SINCROSHOP_APP_URL, TECH_STACK } from '../data/portfolio';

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
              Produtos do fornecedor na Nuvemshop com IA em minutos
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Criador do <strong className="font-semibold text-[var(--text-primary)]">SincroShop</strong> e
            Engenheiro Full Stack. Cole a URL do fornecedor e publique produtos com fotos, variações e
            descrições otimizadas para SEO direto na sua loja — além de sistemas web sob medida.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={SINCROSHOP_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[rgba(37,99,235,0.28)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Sparkles aria-hidden="true" className="size-4" />
              Testar o SincroShop (Piloto)
              <ArrowUpRight aria-hidden="true" className="size-4" />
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

        {/* Para substituir por um print real, troque este card por <img src="/sincroshop-preview.png" alt="Painel do SincroShop" />. */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_70%_10%,rgba(59,130,246,0.32),transparent_70%)] blur-2xl"
          />
          <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[rgba(12,19,34,0.92)] shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[#f87171]/80" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[#fbbf24]/80" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[#34d399]/80" />
                <figcaption className="ml-1.5 text-xs font-medium text-[var(--text-muted)]">
                  app.sincroshop.com.br
                </figcaption>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                Ao vivo
              </span>
            </div>

            <div className="space-y-3.5 p-4 sm:p-5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <span>Antes • Link do fornecedor</span>
                  <Link2 aria-hidden="true" className="size-3.5 text-[#60a5fa]" />
                </div>
                <p className="mt-2 truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                  https://fornecedor.com/kit-utensilios-inox-12p
                </p>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  12 fotos • 4 variações de cor • Preço extraído
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#93c5fd]">
                <Wand2 aria-hidden="true" className="size-3.5" />
                <span>IA SEO reescrevendo título e descrição</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </div>

              <div className="rounded-xl border border-[var(--border-accent)] bg-[linear-gradient(145deg,rgba(37,99,235,0.14),rgba(12,19,34,0.95))] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#bfdbfe]">
                    Depois • Pronto na Nuvemshop
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 aria-hidden="true" className="size-3" />
                    Publicado
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  Kit Utensílios de Cozinha Inox 12 Peças — Cabo Ergonômico
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Descrição persuasiva em pt-BR, bullets de benefícios e tags SEO aplicadas.
                </p>
                <p className="mt-2.5 text-[11px] font-medium text-emerald-300">
                  1 crédito consumido apenas após confirmação
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--accent-soft)] px-4 py-3 text-xs sm:px-5">
              <span className="font-medium text-[#bfdbfe]">5 créditos grátis na 1ª loja conectada</span>
              <span className="rounded-full bg-[rgba(59,130,246,0.2)] px-2 py-0.5 font-semibold text-[#dbeafe]">
                Sem mensalidade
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
