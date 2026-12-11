import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, buildWhatsAppUrl } from '../services/portfolioData';
import type { ThemeMode } from '../types/portfolio';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const WHATSAPP_MESSAGE =
  'Olá Lucas! Vim pelo seu portfólio e gostaria de conversar sobre um projeto ou vaga.';

const WHATSAPP_URL = buildWhatsAppUrl(WHATSAPP_MESSAGE);

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 16);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktopQuery.matches) {
        dialogRef.current?.close();
      }
    };
    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      closeMenu();
    }
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4 md:px-8">
      <nav
        aria-label="Navegação principal"
        data-scrolled={isScrolled ? 'true' : 'false'}
        style={{
          backgroundColor: isScrolled
            ? 'color-mix(in srgb, var(--bg-elevated) 82%, transparent)'
            : 'transparent',
        }}
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border px-3 py-2 transition-[background-color,border-color,box-shadow] duration-200 ease-out sm:px-4 ${
          isScrolled
            ? 'border-[var(--border-subtle)] shadow-[var(--shadow-card)] backdrop-blur-xl'
            : 'border-transparent shadow-none'
        }`}
      >
        <div className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-sm font-bold text-[var(--text-primary)]">
            Lucas Souza
          </span>
          <span className="truncate text-xs text-[var(--text-muted)]">@gregrymqt</span>
        </div>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="motion-btn inline-flex min-h-9 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="motion-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="motion-btn hidden items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)] sm:inline-flex"
          >
            <MessageCircle className="motion-icon-shift h-4 w-4" aria-hidden="true" />
            Falar comigo
          </a>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Abrir menu de navegação"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            className="motion-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)] md:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        onClose={() => setIsMenuOpen(false)}
        onClick={handleBackdropClick}
        className="fixed inset-x-3 top-3 m-0 w-auto max-w-none rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0 text-[var(--text-primary)] shadow-[var(--shadow-float)] backdrop:bg-black/50 open:animate-reveal md:hidden"
      >
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col leading-tight">
              <span
                id="mobile-menu-title"
                className="text-sm font-bold text-[var(--text-primary)]"
              >
                Lucas Souza
              </span>
              <span className="text-xs text-[var(--text-muted)]">@gregrymqt</span>
            </div>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Fechar menu de navegação"
              className="motion-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="motion-btn flex min-h-11 items-center rounded-full px-3 py-2.5 text-base font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            onClick={closeMenu}
            className="motion-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] hover:bg-[var(--accent-hover)]"
          >
            <MessageCircle className="motion-icon-shift h-4 w-4" aria-hidden="true" />
            Falar comigo
          </a>
        </div>
      </dialog>
    </header>
  );
}
