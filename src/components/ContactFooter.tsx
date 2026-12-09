import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const YEAR = 2026;

const SOCIAL_LINKS = [
  { label: 'GitHub de Lucas Souza', href: CONTACT_INFO.githubUrl, Icon: Github, external: true },
  { label: 'LinkedIn de Lucas Souza', href: CONTACT_INFO.linkedinUrl, Icon: Linkedin, external: true },
  { label: 'Enviar e-mail para Lucas Souza', href: `mailto:${CONTACT_INFO.email}`, Icon: Mail, external: false },
  { label: 'Conversar no WhatsApp', href: CONTACT_INFO.whatsappBase, Icon: MessageCircle, external: true },
];

export function ContactFooter() {
  return (
    <>
      <section
        id="contato"
        aria-labelledby="contato-title"
        className="relative overflow-x-clip bg-[var(--bg-base)] pb-20 pt-20 sm:pb-24 sm:pt-24"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-3/4 rounded-full bg-[var(--accent-soft)] blur-3xl"
            />

            <h2
              id="contato-title"
              className="relative mx-auto max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Vamos tirar seu projeto do papel?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Me conte o que você precisa: produto novo, integração com e-commerce ou uma automação que economize
              horas de trabalho. Respondo pessoalmente.
            </p>

            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={CONTACT_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Chamar no WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-accent)] hover:text-[var(--accent-hover)]"
              >
                <Mail aria-hidden="true" className="size-4" />
                Enviar e-mail
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">{CONTACT_INFO.name}</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              © {YEAR} {CONTACT_INFO.name}. Todos os direitos reservados.
            </p>
          </div>

          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-accent)] hover:text-[var(--accent-hover)]"
                >
                  <Icon aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[var(--border-subtle)]">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-[var(--text-muted)] sm:px-8">
            <p>{CONTACT_INFO.role}</p>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent-hover)]"
            >
              Código aberto no GitHub
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
