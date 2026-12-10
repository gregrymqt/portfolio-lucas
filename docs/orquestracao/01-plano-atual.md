# Plano de Ação: Otimização de Conversão da Primeira Dobra & Prova Visual SincroShop

**Diretório Alvo:** `C:\Users\digob\Documents\Projetos\portfolio-lucas`  
**Modo de Execução (`estimate_plan.py`):** `solo` (checklist linear).

---

## 1. Objetivo & Invariantes

- **Objetivo:** Ajustar a primeira dobra (`HeroSection`) e a seção do produto (`SincroShopSection`) para converter lojistas da Nuvemshop vindos da bio sem perder o posicionamento de Lucas Souza para clientes/recrutadores.
- **Invariantes:**
  - Zero jargão de terminal Linux (`$ sincroshop ...`) na primeira dobra; linguagem orientada a benefício para lojistas.
  - Alinhar toda a copy para **"fornecedor"** (remover "concorrente" do título em `SincroShopSection.tsx`).
  - Manter a stack técnica (`TECH_STACK`) na faixa inferior do Hero e na seção `#sobre` para público técnico/recrutadores.
  - Preservar todos os links reais (`https://app.sincroshop.com.br`, WhatsApp, GitHub, LinkedIn) e preços reais do piloto.
  - Teto de **300 linhas** por arquivo em `src/`, contraste WCAG AA e zero dados fictícios de clientes.

---

## 2. Checklist de Execução

- [x] `src/components/HeroSection.tsx:29-118`:
  - Atualizar `<h1>` (`L29-34`) para manter **Lucas Souza** com subtítulo orientado ao resultado do produto (`"Produtos do fornecedor na Nuvemshop com IA em minutos"`).
  - Atualizar o parágrafo (`L36-40`) para explicar em linguagem direta de lojista como o SincroShop economiza horas de cadastro manual, mantendo a menção ao desenvolvimento Full Stack sob medida.
  - Substituir o terminal Linux (`L74-118`) por um **mockup visual de UI ("Antes → Depois")** com barra de navegador `app.sincroshop.com.br`, bloco **Antes** (URL do fornecedor + fotos/variações detectadas), indicador de **Enriquecimento IA SEO** e bloco **Depois** (card de produto formatado + status `"Publicado na Nuvemshop"` + `"1 crédito consumido"`).

- [x] `src/components/SincroShopSection.tsx:22-56`:
  - Alterar o título `<h2>` (`L26`) de `"Do link do concorrente ao produto publicado"` para `"Do link do fornecedor ao produto publicado"`.
  - Adicionar logo abaixo das 3 etapas (ou integrado antes do banner de 5 créditos) um comparativo visual compacto **"Antes → Depois na prática"** (exibindo título genérico de fornecedor vs. título/descrição SEO pronta na Nuvemshop), reforçando a prova visual sem inflar o arquivo acima de 220 linhas.

---

## 3. Comando de Validação Silencioso

Executar em `C:\Users\digob\Documents\Projetos\portfolio-lucas`:

```powershell
npx tsc --noEmit; npm run build -- --logLevel=silent
```

Critérios de aceite:
1. `tsc --noEmit` e `vite build` com exit code `0`.
2. Nenhum comando de terminal (`$`) restante em `HeroSection.tsx` e nenhuma ocorrência de `"concorrente"` em `SincroShopSection.tsx`.
3. Se autorizado pelo usuário no `/build`, commitar e enviar para `main` (`git push`) para atualizar `portfolio-lucas-64r.pages.dev`.
