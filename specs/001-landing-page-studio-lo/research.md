# Phase 0 Research: Landing Page Stúdio L.O

Todas as incógnitas do Technical Context foram resolvidas antes deste documento,
via `mattpocock-skills:grilling` com o usuário (ver `plan.md` → "Decisões
Confirmadas"). Este documento consolida essas decisões no formato Decision /
Rationale / Alternatives, mais duas decisões técnicas menores derivadas delas.

## Estilização

- **Decision**: CSS puro (arquivos `.css` por componente/módulo) + um arquivo
  central de design tokens (`src/styles/tokens.css`) com custom properties para
  cores, tipografia, espaçamento e breakpoints.
- **Rationale**: Constituição do projeto (Princípio I e "Restrições Técnicas")
  já estabelece "sem framework de UI enquanto o número de componentes for
  pequeno". A página tem ~7 componentes — não há complexidade que justifique um
  framework. Tokens centralizados evitam que as cores fiquem espalhadas/hardcoded
  (mesmo princípio de centralização aplicado a estilo, não só a conteúdo).
- **Alternatives considered**: Tailwind CSS (utility-first) — rejeitado: adiciona
  build step e uma linguagem visual "padrão" que precisa ser customizada a fundo
  para não parecer genérica, sem ganho de velocidade de desenvolvimento
  significativo numa página desse tamanho.

## Animação

- **Decision**: Transições e `@keyframes` em CSS puro para hover/microinterações;
  um hook próprio `useInView` (baseado em `IntersectionObserver`) para
  reveal-on-scroll dos componentes. Ambos respeitam
  `prefers-reduced-motion: reduce` (desativando/reduzindo animação).
- **Rationale**: `IntersectionObserver` é suporte nativo em todos os navegadores
  modernos — não requer polyfill para o público-alvo. Evita adicionar peso ao
  bundle (Princípio IV — Performance de Conversão) para um efeito que CSS nativo
  já cobre por completo.
- **Alternatives considered**: Framer Motion / `motion` — rejeitado: API mais
  rica do que o necessário (fade-in/slide-in/hover não precisam de física de mola
  ou orquestração complexa), adiciona ~30-50KB ao bundle.

## Prova social (depoimentos)

- **Decision**: Componente `Testimonials` com conteúdo de exemplo claramente
  rotulado (ex.: badge "Exemplo — em breve avaliações reais"), controlado por uma
  flag simples (ex.: constante `SHOW_TESTIMONIALS = false` em
  `src/content/studio.ts`) que o mantém fora do build/página renderizada em
  produção até ser trocado por dados reais.
- **Rationale**: Os dois links fornecidos pelo usuário (Google Maps e um "insight"
  do Google) são páginas dependentes de JavaScript/sessão — não expuseram nota,
  contagem de avaliações ou depoimentos reais (confirmado via tentativa de
  fetch, ver Assumptions do `spec.md`). Depoimentos fictícios apresentados como
  reais em produção seriam propaganda enganosa (violação do CDC). Mantê-los como
  placeholder claramente rotulado permite validar o layout sem esse risco.
- **Alternatives considered**: Fabricar depoimentos "reais" sem marcação —
  rejeitado (risco legal/ético); omitir o componente inteiramente — rejeitado
  pelo usuário, que quer visualizar o layout preenchido antes de ter os dados
  reais.

## Contato

- **Decision**: Um único CTA de WhatsApp usando o link `https://wa.me/5515988194890?text=...`
  (formato E.164 sem símbolos), com mensagem pré-preenchida de interesse,
  repetido no Hero e no Rodapé/ContactCTA.
- **Rationale**: Usuário confirmou `15988194890` como número principal e que os
  dois números são intercambiáveis — um único CTA evita diluir a atenção
  (princípio RCD "brutal CTA contrast", sem CTAs concorrentes).
- **Alternatives considered**: Dois botões (um por número) — rejeitado pelo
  usuário; formulário de contato próprio — fora de escopo (constituição já exclui
  backend enquanto não houver necessidade real, e o spec já assume WhatsApp como
  único canal).

## Teste do hook `useInView`

- **Decision**: `src/hooks/useInView.test.ts` usando `node:test` + `node:assert`
  (built-in do Node.js ≥ 18, já disponível no ambiente, zero dependência nova),
  rodado com `node --test`.
- **Rationale**: É a única lógica não-trivial da feature (uma condicional sobre
  callback do `IntersectionObserver`); constituição exige uma verificação mínima
  executável para esse tipo de lógica, não uma suíte completa.
- **Alternatives considered**: Vitest/Jest — rejeitado: exigiria instalar e
  configurar um test runner novo para testar uma única função pequena.
