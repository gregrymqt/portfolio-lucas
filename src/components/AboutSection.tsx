import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, CONTACT_INFO } from '../data/portfolio';

const SOCIAL_LINK_CLASS =
  'inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-accent)] hover:bg-[var(--bg-elevated)]';

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative overflow-x-clip bg-[var(--bg-base)] py-20 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
        <div>
          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Sobre
          </span>

          <h2
            id="sobre-title"
            className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Engenharia focada em produto e conversão
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            Sou <strong className="font-semibold text-[var(--text-primary)]">{CONTACT_INFO.name}</strong>,
            desenvolvedor Full Stack e fundador do SincroShop. Construo aplicações de ponta a ponta com{' '}
            <strong className="font-semibold text-[var(--text-primary)]">.NET 9</strong>,{' '}
            <strong className="font-semibold text-[var(--text-primary)]">React 19</strong> e{' '}
            <strong className="font-semibold text-[var(--text-primary)]">TypeScript</strong>, com bancos
            multi-tenant em <strong className="font-semibold text-[var(--text-primary)]">PostgreSQL (RLS)</strong>{' '}
            e <strong className="font-semibold text-[var(--text-primary)]">Redis</strong>, rodando em VPS com
            Docker. IA aplicada entra onde reduz trabalho manual de verdade — não como enfeite.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-hover)]" />
                <span className="text-sm leading-relaxed text-[var(--text-secondary)]">{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_LINK_CLASS}
            >
              <Github aria-hidden="true" className="size-4" />
              GitHub
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-[var(--text-muted)]" />
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={SOCIAL_LINK_CLASS}
            >
              <Linkedin aria-hidden="true" className="size-4" />
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-[var(--text-muted)]" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Contato rápido"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Contato rápido
          </p>

          <ul className="mt-6 space-y-5">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-hover)]" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">Localização</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {CONTACT_INFO.location}
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-hover)]" />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">E-mail</p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="mt-1 block break-all text-sm font-medium text-[var(--text-primary)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-hover)] hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-hover)]" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">WhatsApp</p>
                <a
                  href={CONTACT_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-medium text-[var(--text-primary)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-hover)] hover:underline"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-hover)]" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">Foco atual</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  SincroShop &amp; Projetos Sob Medida
                </p>
              </div>
            </li>
          </ul>

          <a
            href={CONTACT_INFO.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Iniciar conversa
          </a>
        </aside>
      </div>
    </section>
  );
}
