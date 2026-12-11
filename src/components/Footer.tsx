import { Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../services/portfolioData';
import type { ThemeMode } from '../types/portfolio';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const isDark = theme === 'dark';

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            © 2026 Lucas Souza (@gregrymqt)
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            Engenharia Full Stack &amp; Banco de Dados · React 19, TypeScript e Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Links rápidos" className="flex flex-wrap items-center gap-x-1 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
        >
          {isDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
          {isDark ? 'Tema claro' : 'Tema escuro'}
        </button>
      </div>
    </footer>
  );
}
