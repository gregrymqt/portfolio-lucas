# Plano de Ação: Reconstrução Clean-Room do Portfólio (`Lucas Souza`)

**Diretório Alvo:** `C:\Users\digob\Documents\Projetos\portfolio-lucas`  
**Modo de Execução (`estimate_plan.py`):** `pilot_only` (`selected_helpers: 2`, ganho conservador ~29.4%, solo `34–51m` vs. paralelo `24–36m` — requer autorização explícita do usuário no `/build` para disparar `T2` e `T3` em paralelo via `opencode run --agent builder`).

---

## 1. Objetivo & Invariantes

- **Objetivo:** Reconstruir 100% do zero a landing page do portfólio de **Lucas Souza — Engenheiro Full Stack & Banco de Dados**, descartando o tema azul-escuro, a janela estilo macOS e os blocos de preços/créditos do SincroShop (`Starter`, `Pro`, `VIP`), adotando estética **Light-first** (`#FFFFFF` / `#F8FAFC`) com suporte nativo sem flash a **Dark Mode neutro** (`color-scheme: light dark`).
- **Links Reais Preservados (único reaproveitamento permitido):**
  - WhatsApp: número `5513997867752` (`+55 13 99786-7752`), `https://wa.me/5513997867752?text=...`
  - E-mail: `gregrymqtprogramador@gmail.com`
  - GitHub: `https://github.com/gregrymqt` (`@gregrymqt`)
  - LinkedIn: `https://www.linkedin.com/in/lucas-vicente-dev/`
  - SincroShop: `https://app.sincroshop.com.br`
- **Invariantes Técnicas:**
  - Arquitetura em camadas: `Types -> Services -> Hooks -> Components/Pages`.
  - **Teto rígido de 300 linhas por arquivo** (1 componente por seção).
  - TypeScript estrito (**proibido `any`**); sem novas dependências externas (`gsap`, etc.); usar APIs nativas (`<dialog>`, `popover`, `:has()`) e Tailwind CSS v4.
  - **CLS = 0:** Todos os 4 assets em `public/images/portfolio/` centralizados em `src/constants/portfolioAssets.ts` com `width`, `height`, `alt` e fallback visual estruturado via `onError`.
  - **WCAG 2.2 AA & Motion:** Contraste mínimo AA em Light e Dark; animações CSS/Web Animations devem permanecer perceptíveis mesmo com `prefers-reduced-motion: reduce` (suprimindo deslocamentos espaciais amplos, preservando transições suaves de opacidade/cor/borda).
  - **Proibido `git commit` automático.**

---

## 2. Checklist de Execução

### `TASK_ID: T1-foundation-cleanup` (Coordenador — Executar Primeiro)
`WRITE_PATHS`: `index.html`, `src/index.css`, `src/lib/utils.ts`, `src/types/portfolio.ts`, `src/constants/portfolioAssets.ts`, `src/services/portfolioData.ts`, `src/hooks/useTheme.ts`, `src/hooks/useCopyFeedback.ts`, `src/components/PortfolioImage.tsx` (e remoção dos arquivos legados `src/data/portfolio.ts`, `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/SincroShopSection.tsx`, `src/components/AboutSection.tsx`, `src/components/ServicesProjectsSection.tsx`, `src/components/ContactFooter.tsx`).

- [x] **Limpeza de legado:** Remover os 6 componentes antigos em `src/components/` e `src/data/portfolio.ts`.
- [x] `index.html:1-28`: Inserir script inline síncrono no `<head>` para aplicar `data-theme="light"|"dark"` e classe `.dark` antes da pintura inicial (evitando flash); atualizar `<title>`, `<meta name="description">`, OpenGraph e adicionar JSON-LD Schema.org (`Person` + `WebSite`).
- [x] `src/index.css:1-44`: Substituir tokens antigos por paleta **Light-first** (`#FFFFFF` / `#F8FAFC`, texto `#0F172A` / `#334155`, bordas `#E2E8F0`) e **Dark Mode neutro** (`[data-theme="dark"]` com `#09090B` / `#18181B`, texto `#FAFAFA` / `#A1A1AA`, bordas `#27272A`), `color-scheme: light dark`, `overflow-x: clip`, transições táteis `150–200ms` e regra `@media (prefers-reduced-motion: reduce)` que remove transforms amplos mantendo transições perceptíveis de opacidade/cor.
- [x] `src/lib/utils.ts`: Exportar `cn(...classes: Array<string | false | null | undefined>): string`.
- [x] `src/types/portfolio.ts`: Definir e exportar `ThemeMode` (`'light' | 'dark'`), `NavLinkItem`, `PortfolioAssetKey` (`'heroWorkstation' | 'caseSincroshop' | 'caseGastropdv' | 'caseBueiroIot'`), `PortfolioAsset`, `ProjectCase`, `SpecialtyItem`, `ContactChannel`, `PortfolioProfile`.
- [x] `src/constants/portfolioAssets.ts`: Exportar `PORTFOLIO_ASSETS: Record<PortfolioAssetKey, PortfolioAsset>` para `hero-workstation.webp` (`1000x800`), `case-sincroshop.webp` (`1200x750`), `case-gastropdv.webp` (`1200x750`) e `case-bueiro-iot.webp` (`1200x750`) sob `/images/portfolio/`.
- [x] `src/services/portfolioData.ts`: Exportar `SINCROSHOP_APP_URL`, `buildWhatsAppUrl(message: string): string`, `copyToClipboard(text: string): Promise<boolean>`, `NAV_LINKS` (`Projetos`, `Especialidades`, `Sobre`, `Contato`), `HERO_CONTENT`, `STACK_PILLARS` (6 pilares reais), `PROJECT_CASES` (4 cases: SincroShop, GastroPDV, Bueiro Inteligente, infra-dba-core), `SPECIALTIES` (4 cards), `ABOUT_PROFILE` e `CONTACT_CHANNELS`.
- [x] `src/hooks/useTheme.ts`: Exportar `useTheme(): { theme: ThemeMode; toggleTheme: () => void }` sincronizado com `localStorage`, `data-theme` e `.dark`.
- [x] `src/hooks/useCopyFeedback.ts`: Exportar `useCopyFeedback(resetMs?: number): { copiedKey: string | null; copyText: (key: string, value: string) => Promise<void> }`.
- [x] `src/components/PortfolioImage.tsx`: Exportar `PortfolioImage({ assetKey, className, priority }: { assetKey: PortfolioAssetKey; className?: string; priority?: boolean })` com `width`/`height` explícitos e fallback visual elegante via `onError` (CLS = 0).

### `TASK_ID: T2-upper-sections` (Frente A — Depende de `T1`)
`WRITE_PATHS`: `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/StackStripSection.tsx`

- [x] `src/components/Navbar.tsx`: Exportar `Navbar({ theme, onToggleTheme }: { theme: ThemeMode; onToggleTheme: () => void })`. Barra flutuante minimalista com **Lucas Souza** + `@gregrymqt` à esquerda, 4 links de âncora (`Projetos`, `Especialidades`, `Sobre`, `Contato`) no centro, alternador de tema e botão pílula `Falar comigo` (WhatsApp) à direita, além de menu mobile acessível com `<dialog>` nativo.
- [x] `src/components/HeroSection.tsx`: Exportar `HeroSection()`. Grid assimétrico 50/50: coluna esquerda com badge discreta, H1 direto (máx. 3 linhas), subtítulo (2 linhas), 2 CTAs em pílula (`Ver projetos em produção` e `Chamar no WhatsApp`) e barra de credenciais curta; coluna direita `rounded-3xl` com `PortfolioImage` (`heroWorkstation`, `priority`) e 2 micro-cards flutuantes limpos (`.NET 9 + PostgreSQL RLS` e `React 19 + TypeScript`).
- [x] `src/components/StackStripSection.tsx`: Exportar `StackStripSection()`. Faixa minimalista exibindo os 6 pilares reais em produção.

### `TASK_ID: T3-lower-sections` (Frente B — Depende de `T1`)
`WRITE_PATHS`: `src/components/ProjectsBentoSection.tsx`, `src/components/SpecialtiesSection.tsx`, `src/components/AboutContactSection.tsx`, `src/components/Footer.tsx`

- [x] `src/components/ProjectsBentoSection.tsx`: Exportar `ProjectsBentoSection()` com `id="projetos"`. Bento Grid assimétrico `rounded-3xl` com os 4 cases reais: Case 01 destaque largo (`caseSincroshop`, CTA `Acessar SincroShop`), Case 02 (`caseGastropdv`), Case 03 (`caseBueiroIot`) e Case 04 card técnico (`infra-dba-core`, CTA `Explorar no GitHub (@gregrymqt)`).
- [x] `src/components/SpecialtiesSection.tsx`: Exportar `SpecialtiesSection()` com `id="especialidades"`. Grid 4 cards `rounded-2xl` (Engenharia Full Stack; Banco de Dados & Performance; Integrações E-commerce & Pagamentos; Automação, IA Aplicada & Cloud).
- [x] `src/components/AboutContactSection.tsx`: Exportar `AboutContactSection()` com `id="sobre"` e âncora `id="contato"`. Grid 2 colunas `rounded-3xl`: esquerda com trajetória (ETEC, DSM FATEC Praia Grande, monitoramento SQL Server, produtos SaaS) + botões `GitHub` e `LinkedIn`; direita com cards de cópia em 1 clique (`useCopyFeedback` com feedback `Copiado!`) para `gregrymqtprogramador@gmail.com` e `+55 13 99786-7752` + botão direto WhatsApp.
- [x] `src/components/Footer.tsx`: Exportar `Footer({ theme, onToggleTheme }: { theme: ThemeMode; onToggleTheme: () => void })` com assinatura `© 2026 Lucas Souza (@gregrymqt)`, links rápidos e alternador sincronizado.

### `TASK_ID: T4-integration-validation` (Coordenador — Depende de `T2` e `T3`)
`WRITE_PATHS`: `src/App.tsx`, `00-indice.md`, `docs/orquestracao/02-log-execucao.md`

- [x] `src/App.tsx`: Conectar `useTheme()`, link skip-to-content acessível e compor as 7 seções na ordem exata (`Navbar`, `HeroSection`, `StackStripSection`, `ProjectsBentoSection`, `SpecialtiesSection`, `AboutContactSection`, `Footer`).
- [x] Atualizar `00-indice.md` e registrar métricas da execução em `docs/orquestracao/02-log-execucao.md`.

---

## 3. Comando de Validação Silencioso

Executar em `C:\Users\digob\Documents\Projetos\portfolio-lucas`:

```powershell
npx tsc --noEmit; npm run build -- --logLevel=silent
```

Critérios de aceite:
1. `tsc --noEmit` e `vite build` com exit code `0`.
2. Todos os arquivos em `src/` com `<= 300` linhas e zero ocorrências de `any`.
3. Zero resquícios de cards de pacotes (`Starter`, `Pro`, `VIP`) ou terminal macOS antigo.
