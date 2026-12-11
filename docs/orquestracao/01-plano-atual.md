# Plano de Ação: Portfólio Dinâmico (Motion & Three.js Procedural)

## 1. Objetivo & Invariantes
Aplicar os 5 pilares de `motion.md` (perfil **Vitrine & Conversão**) e um elemento 3D procedural code-only (`three`) inspirado em `img2threejs.md` para tornar o portfólio interativo, tátil e visualmente dinâmico sem comprometer performance, acessibilidade ou contratos existentes.

**Invariantes obrigatórios:**
- **Hero seguro:** conteúdo acima da dobra em `HeroSection.tsx` nunca pode ficar preso atrás de `IntersectionObserver` ou `opacity: 0` inicial.
- **Compositor & `prefers-reduced-motion`:** animar exclusivamente `transform` e `opacity` (proibido animar `box-shadow`, `width`, `height`, `top`, `left`, `margin`). Nunca usar `duration-0`, `transition: none` global ou `motion-safe:` para suprimir efeitos em `prefers-reduced-motion: reduce`; manter transições perceptíveis via `opacity` suave.
- **Contratos de controle:** todo elemento interativo deve preservar `:hover` (`-2px` a `-4px`, borda `1px`, ícone `+4px`), `:active` (`scale(0.98) translateY(0)`), `:focus-visible` visível e `:disabled` sem elevação.
- **Three.js procedural:** geometria gerada 100% em código (`three`), sem assets `.glb` externos, com `ResizeObserver`, limpeza completa de `renderer`/`geometry`/`material` no unmount e pausa de rotação contínua quando `prefers-reduced-motion: reduce` estiver ativo.
- **Tipagem:** TypeScript estrito (proibido `any`).

---

## 2. Checklist de Execução (`pilot_only` — 2 helpers paralelos após T1)

### `TASK_ID: T1-core-motion-three` (Antigravity — Coordenador)
- **WRITE_PATHS:** `package.json`, `src/index.css`, `src/hooks/useScrollReveal.ts`, `src/components/HeroScene3D.tsx`
- [x] Instalar dependência `three` e `@types/three` em `package.json` (`npm install three @types/three`).
- [x] Atualizar `src/index.css:1-155` adicionando utilitários/classes de motion tátil (`.motion-card`, `.motion-btn`, `.motion-icon-shift`, curva `cubic-bezier(0.22, 1, 0.36, 1)` `150ms–260ms`), malha geométrica sutil (`radial-gradient`), estados `[data-reveal="visible"]` / `[data-reveal="pending"]` com fallback seguro e suporte a `prefers-reduced-motion: reduce` (transição suave em `opacity` sem deslocamento espacial brusco).
- [x] Criar `src/hooks/useScrollReveal.ts` exportando `useScrollReveal<T extends HTMLElement>(options?: { staggerMs?: number; threshold?: number })`: usa `IntersectionObserver` com `stagger` de `60ms–90ms`, `rootMargin` seguro e fallback que garante visibilidade caso `IntersectionObserver` não exista.
- [x] Criar `src/components/HeroScene3D.tsx` exportando `HeroScene3D({ className?: string })`: cena Three.js procedural (monólito/escultura geométrica composta por `IcosahedronGeometry` + anéis/wireframe com materiais PBR responsivos ao tema claro/escuro), parallax suave no ponteiro, `ResizeObserver` e `dispose()` completo no cleanup.

### `TASK_ID: T2-upper-motion` (Worker paralelo 1 — `depends_on: T1-core-motion-three`)
- **WRITE_PATHS:** `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/StackStripSection.tsx`
- [x] Atualizar `src/components/Navbar.tsx`: implementar **State-Aware Sticky Header** (detectar `window.scrollY > 16` para alternar borda `1px` e fundo translúcido controlado sem saltos de layout) e feedback tátil nos links/botões.
- [x] Atualizar `src/components/HeroSection.tsx`: integrar `<HeroScene3D />` no bloco visual do Hero (mantendo conteúdo textual imediatamente visível, sem `opacity: 0` inicial) e aplicar micro-interações táteis nos CTAs (elevação `-2px`, deslocamento direcional `+4px` no ícone, `:active` `scale(0.98)`).
- [x] Atualizar `src/components/StackStripSection.tsx`: aplicar `useScrollReveal` com `stagger` (`60ms–90ms`) e micro-interações táteis nos itens da stack.

### `TASK_ID: T3-lower-motion` (Worker paralelo 2 — `depends_on: T1-core-motion-three`)
- **WRITE_PATHS:** `src/components/ProjectsBentoSection.tsx`, `src/components/SpecialtiesSection.tsx`, `src/components/AboutContactSection.tsx`
- [x] Atualizar `src/components/ProjectsBentoSection.tsx`: adicionar **Interactive State Preview** (ciclo autônomo entre projetos/estados em intervalo legível, pausando em `:hover`/`:focus-within`/seleção manual, com *Content Swap* `translateY(6px)->0` + `opacity: 0->1` em `150ms–280ms`) além de `useScrollReveal` e hover de borda `1px`.
- [x] Atualizar `src/components/SpecialtiesSection.tsx`: aplicar `useScrollReveal` com `stagger` (`60ms–90ms`) e micro-interações táteis nos cards.
- [x] Atualizar `src/components/AboutContactSection.tsx`: aplicar `useScrollReveal`, micro-interações táteis nos botões de contato/cópia e transição suave no feedback de cópia.

---

## 3. Comando de Validação Silencioso
```powershell
npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build -- --logLevel=silent }
```
