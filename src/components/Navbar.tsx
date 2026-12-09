import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[rgba(7,11,20,0.78)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="flex shrink-0 flex-col leading-tight text-[var(--text-primary)]"
        >
          <span className="text-base font-semibold tracking-tight">{CONTACT_INFO.name}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Full Stack Developer
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={CONTACT_INFO.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Falar comigo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] md:hidden"
        >
          {isOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!isOpen}
        className="border-t border-[var(--border-subtle)] bg-[rgba(7,11,20,0.97)] px-4 pb-5 pt-3 md:hidden"
      >
        <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md px-3 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={CONTACT_INFO.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          Falar comigo no WhatsApp
        </a>
      </div>
    </header>
  );
}
