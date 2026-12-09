# Plano de Ação: Portfólio Lucas Souza + SincroShop (Cloudflare Pages)

**Diretório Alvo:** `C:\Users\digob\Documents\Projetos\portfolio-lucas`  
**Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Lucide React (deploy estático via GitHub → Cloudflare Pages).  
**Modo de Execução (`estimate_plan.py`):** `pilot_only` (2 frentes paralelas possíveis em `T2` e `T3` após `T1`, ou execução linear sequencial caso o usuário prefira modo solo).

---

## 1. Objetivo & Invariantes

- **Objetivo:** Construir uma landing page scrollável, responsiva e intuitiva que apresente **Lucas Souza** (Full Stack Developer & Fundador) e venda o **SincroShop** (Piloto Fechado para lojistas Nuvemshop), pronta para deploy contínuo na Cloudflare Pages via GitHub.
- **Direção Visual (Baseada na Imagem de Referência):** Dark mode navy/slate (`#070b14` fundo base, `#0f172a` / `#111827` cards com borda sutil `rgba(255,255,255,0.08)`, acento azul `#2563eb` / `#3b82f6`, tipografia limpa sem serifa com escala modular `4px/8px`).
- **Invariantes de Conteúdo (Proibido fabricar métricas ou clientes):**
  - Dados reais do autor: **Lucas Souza**, E-mail `gregrymqtprogramador@gmail.com`, WhatsApp `+55 13 99786-7752` (`https://wa.me/5513997867752`), GitHub `https://github.com/gregrymqt`, LinkedIn `https://www.linkedin.com/in/lucas-vicente-dev/`.
  - Dados reais do **SincroShop**:
    - Proposta: Copiloto inteligente que extrai produtos de concorrentes/fornecedores via URL, reescreve títulos e descrições com SEO via IA e publica automaticamente na Nuvemshop (ou exporta CSV).
    - Regra de crédito: 1 Crédito = 1 Produto processado e publicado/exportado com sucesso (consumo apenas no sucesso).
    - Bônus de ativação: **5 créditos grátis** ao conectar uma loja Nuvemshop inédita.
    - Planos confirmados: **Starter** (50 créditos — R$ 39,90), **Pro *(Mais Popular)*** (160 créditos — R$ 99,90), **VIP** (450 créditos — R$ 219,90).
  - Barra de tecnologia/ecossistema (sem logos falsos de clientes): exibir apenas tecnologias e plataformas reais usadas (`Nuvemshop`, `.NET 9`, `React 19`, `PostgreSQL 16`, `Redis 7`, `Cloudflare`).
- **Invariantes Técnicas & Frontend Standards:**
  - **Teto de complexidade:** Nenhum arquivo em `src/` pode ultrapassar **300 linhas**.
  - **Acessibilidade (WCAG 2.2):** Semântica nativa (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), `:focus-visible` com alto contraste, `scroll-margin-top` para âncoras não ficarem sob a navbar fixa, contraste mínimo `4.5:1` em textos e `3:1` em controles.
  - **Ergonomia Mobile & Motion:** Usar `min-h-[100dvh]` (evitar `100vh` rígido), zero overflow horizontal (`overflow-x-clip`), animações sutis apenas em `transform` e `opacity` (mantendo visibilidade/transição suave conforme preferência do usuário).
  - **Cloudflare Pages Ready:** Build padrão (`npm run build` → `dist/`) + `public/_redirects` (`/* /index.html 200`).

---

## 2. Checklist de Execução

### Bloco `T1-scaffold-tokens` (Base obrigatória — executar primeiro)
- `TASK_ID`: `T1-scaffold-tokens`
- `WRITE_PATHS`:
  - `package.json`
  - `index.html`
  - `vite.config.ts`
  - `tsconfig.json`
  - `public/_redirects`
  - `src/index.css`
  - `src/data/portfolio.ts`
- Tarefas:
  - [x] Inicializar `package.json`, `tsconfig.json` e `vite.config.ts` com `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite` e `lucide-react` (scripts `dev`, `build`, `preview`).
  - [x] Configurar `index.html` (`lang="pt-BR"`, título `"Lucas Souza — Full Stack Developer & SincroShop"`, meta description SEO, Open Graph básico e importação da fonte `Inter` / `Plus Jakarta Sans`).
  - [x] Criar `public/_redirects` com regra de fallback `/* /index.html 200` para Cloudflare Pages.
  - [x] Definir tokens semânticos em `src/index.css` (`--bg-base`, `--bg-surface`, `--bg-elevated`, `--border-subtle`, `--accent-primary`, `--text-primary`, `--text-muted`), `color-scheme: dark`, `scroll-behavior: smooth` e `scroll-margin-top: 5rem` em `section[id]`.
  - [x] Criar `src/data/portfolio.ts` exportando interfaces TypeScript estritas (`NavLinkItem`, `SincroShopPlan`, `ServiceItem`, `ProjectItem`, `ContactInfo`) e constantes com todos os dados reais de Lucas Souza, SincroShop, serviços, projetos e URLs de WhatsApp pré-preenchidas por plano/assunto.

---

### Bloco `T2-hero-sincroshop` (Depende de `T1` — paralelo a `T3`)
- `TASK_ID`: `T2-hero-sincroshop`
- `READ_PATHS`: `src/index.css`, `src/data/portfolio.ts`
- `WRITE_PATHS`:
  - `src/components/Navbar.tsx`
  - `src/components/HeroSection.tsx`
  - `src/components/SincroShopSection.tsx`
- Tarefas:
  - [x] `src/components/Navbar.tsx`: Exportar `Navbar()`. Cabeçalho sticky translúcido (`backdrop-blur-md`, borda inferior sutil), marca `Lucas Souza` com subtítulo `Full Stack Developer`, navegação desktop (`Início`, `SincroShop`, `Sobre`, `Serviços`, `Contato`), botão CTA `"Falar comigo"` (WhatsApp) e menu mobile acessível com `<button aria-expanded aria-controls>` e fechamento automático ao clicar em um link.
  - [x] `src/components/HeroSection.tsx`: Exportar `HeroSection()`. Seção `#inicio` com fundo escuro atmosférico (gradiente radial azul-marinho inspirado na imagem de referência), badge de status (`"Piloto Fechado Aberto • Nuvemshop"`), `<h1>` destacando **Lucas Souza**, subtítulo explicando a combinação de engenharia Full Stack + criação do SincroShop, duplo CTA (`"Testar o SincroShop (Piloto)"` → `#sincroshop` e `"Contratar / WhatsApp"` → link externo), card visual/terminal ilustrativo do fluxo à direita (substituindo foto ausente com elegância ou preparado para troca fácil por foto em `public/avatar.jpg`) e faixa inferior com as 6 tecnologias/plataformas reais.
  - [x] `src/components/SincroShopSection.tsx`: Exportar `SincroShopSection()`. Seção `#sincroshop` apresentando: (1) Fluxo em 3 etapas (`Cole a URL` → `IA SEO reescreve` → `Publicação na Nuvemshop`), (2) Destaque do bônus de **5 créditos gratuitos** na conexão de loja inédita (consumo apenas no sucesso), e (3) Grid responsivo dos 3 pacotes (`Starter R$ 39,90`, `Pro R$ 99,90` com destaque visual `Mais Popular`, `VIP R$ 219,90`), cada um com botão que abre conversa no WhatsApp já com o nome do pacote selecionado.

---

### Bloco `T3-about-services-footer` (Depende de `T1` — paralelo a `T2`)
- `TASK_ID`: `T3-about-services-footer`
- `READ_PATHS`: `src/index.css`, `src/data/portfolio.ts`
- `WRITE_PATHS`:
  - `src/components/AboutSection.tsx`
  - `src/components/ServicesProjectsSection.tsx`
  - `src/components/ContactFooter.tsx`
- Tarefas:
  - [x] `src/components/AboutSection.tsx`: Exportar `AboutSection()`. Seção `#sobre` em 2 colunas inspirada na referência: esquerda com título (`"Engenharia focada em produto e conversão"`), resumo técnico objetivo (.NET 9, React 19, TypeScript, PostgreSQL com RLS, Redis, VPS/Docker e IA aplicada), 4 diferenciais reais (sem números inventados) e botão para GitHub/LinkedIn; direita com card de contato rápido (`Localização: Brasil • Remoto`, `E-mail`, `WhatsApp`, `Foco atual: SincroShop & Projetos Sob Medida`).
  - [x] `src/components/ServicesProjectsSection.tsx`: Exportar `ServicesProjectsSection()`. Seções `#servicos` e `#projetos`: (1) Grid de 4 cards de serviços (`Desenvolvimento Full Stack`, `Automação & IA Aplicada`, `Integrações E-commerce`, `Cloud, VPS & Cloudflare`), cada card com ícone `lucide-react`, título e descrição direta; (2) Vitrine de projetos em destaque com o **SincroShop** como case principal (tags de stack real e link para `#sincroshop`) e card de projetos/código aberto apontando para `https://github.com/gregrymqt`.
  - [x] `src/components/ContactFooter.tsx`: Exportar `ContactFooter()`. Seção `#contato` com faixa CTA (`"Vamos tirar seu projeto do papel?"`, botões para WhatsApp e E-mail) + `<footer>` minimalista com marca `Lucas Souza`, direitos reservados `© 2026` e ícones/links acessíveis (`aria-label`) para GitHub, LinkedIn, E-mail e WhatsApp.

---

### Bloco `T4-app-wire` (Depende de `T2` e `T3`)
- `TASK_ID`: `T4-app-wire`
- `READ_PATHS`: `src/components/*.tsx`
- `WRITE_PATHS`:
  - `src/App.tsx`
  - `src/main.tsx`
- Tarefas:
  - [x] `src/App.tsx`: Exportar `App()` integrando `<Navbar />`, `<main>` (`<HeroSection />`, `<SincroShopSection />`, `<AboutSection />`, `<ServicesProjectsSection />`) e `<ContactFooter />`.
  - [x] `src/main.tsx`: Montar `<App />` em `#root` importando `src/index.css`.

---

## 3. Comando de Validação Silencioso

Executar dentro de `C:\Users\digob\Documents\Projetos\portfolio-lucas` após concluir `T4`:

```powershell
npm install --silent; npx tsc --noEmit; npm run build -- --logLevel silent
```

Critérios de aceite:
1. `tsc --noEmit` com exit code `0`.
2. `npm run build` gerando `dist/index.html` e assets sem erros.
3. Nenhum arquivo em `src/` acima de 300 linhas e nenhum dado fictício de clientes/métricas.
