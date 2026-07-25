# Implementation Plan: Landing Page Stúdio L.O

**Branch**: `001-landing-page-studio-lo` | **Date**: 2026-07-24 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-landing-page-studio-lo/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Landing page de página única para o Stúdio L.O (Pilates + Musculação, Votorantim/SP),
cujo único objetivo é levar o visitante a iniciar uma conversa de agendamento via
WhatsApp. Abordagem técnica: React+Vite+TS já inicializado, CSS puro com design
tokens (sem framework de UI), animações via CSS nativo + hook `useInView` próprio
(sem biblioteca), conteúdo do negócio centralizado em um único arquivo, e uma seção
de depoimentos com placeholder visível que fica fora do build de produção até haver
avaliações reais. Decisões fechadas com o usuário via `mattpocock-skills:grilling`
(ver seção "Decisões Confirmadas" abaixo).

## Estratégia de Conversão (Revenue-Centric Design)

*Aplicação da skill `revenue-centric-design` — existe para que o site não fique
genérico e sirva ao objetivo de negócio (agendar clientes), não só de "existir".*

- **ICP real** (não demográfico): morador de Votorantim/SP e região com uma dor
  concreta — dor muscular/articular, reabilitação, ou um familiar (idoso/autista)
  que precisa de atendimento individualizado — que já desconfia de estúdios
  genéricos de academia.
- **Nível de consciência (Eugene Schwartz)**: o visitante chega via Google
  Maps/busca **já procurando por este estúdio especificamente** (clique num
  resultado de mapa/local) — isso o coloca entre **Product-aware** e **Most-aware**,
  não "Unaware". Regra da skill: a headline fala ao estágio atual, a prova o
  empurra um estágio à frente. Por isso o hero **não** deve abrir com agitação de
  dor genérica ("Cansado de sentir dor?") — deve abrir com identidade + a
  diferenciação que o torna a escolha óbvia entre estúdios de pilates: atendimento
  personalizado, especializado em lesionados/idosos/autistas.
- **Evitar genérico** (diretriz explícita do usuário): a promessa central da página
  não é "Pilates e Musculação" (categoria, o que qualquer concorrente diz) — é o
  atendimento personalizado e especializado (o que só este estúdio afirma). Todo o
  copy do hero e das seções de diferenciais deve nomear esse mecanismo, não a
  categoria genérica.
- **Prova antes de pedir** (Value first, ask later): fotos reais do espaço,
  CREF/CNPJ visíveis, lista concreta de serviços — tudo antes do CTA principal, não
  depois.
- **Um único CTA dominante** ("No clicks out, plus brutal CTA contrast" +
  "Compress the decision window"): um botão de WhatsApp com alto contraste,
  repetido em pontos estratégicos (hero e rodapé), sem CTAs concorrentes.
- **Microcopy do CTA**: responder as 3 perguntas do cérebro antes do clique — o quê
  (agendar avaliação/aula), quanto tempo (resposta imediata no WhatsApp), o que
  custa/compromete (nenhum compromisso, é só uma conversa). Ex.: "Agendar pelo
  WhatsApp" + linha de apoio "Resposta rápida, sem compromisso" — não um genérico
  "Fale conosco".
- **Prova social**: dados reais de avaliação não puderam ser obtidos (ver
  Assumptions do spec). Seção de depoimentos construída como placeholder
  claramente rotulado como exemplo, **excluída do build de produção** via flag até
  o usuário fornecer avaliações reais — cumpre o princípio de prova social sem
  fabricar credibilidade falsa em produção.

## Decisões Confirmadas (via `mattpocock-skills:grilling`)

| # | Decisão | Escolha |
|---|---------|---------|
| 1 | Estilização | CSS puro/CSS Modules + arquivo de design tokens (cores/tipografia reais do Stúdio L.O). Sem framework de UI. |
| 2 | Animação | CSS nativo (`transition`/`@keyframes`) + hook próprio `useInView` (IntersectionObserver). Sem biblioteca. Respeita `prefers-reduced-motion`. |
| 3 | Prova social | Seção de depoimentos com placeholder visível, marcado como exemplo, **fora do build de produção** até haver avaliações reais. |
| 4 | Contato | Um único CTA de WhatsApp, número principal `15988194890`. |

## Technical Context

**Language/Version**: TypeScript ~6.0 (strict, já configurado em `tsconfig.app.json`)

**Primary Dependencies**: React 19, Vite 8, `@vitejs/plugin-react`; sem novas
dependências de estilização ou animação (ver Decisões Confirmadas #1–#2). Lint via
oxlint (já configurado).

**Storage**: N/A — site estático, conteúdo do negócio em `src/content/studio.ts`
(Princípio III da constituição), sem banco de dados nem backend.

**Testing**: Sem framework de teste novo. Única lógica não-trivial é o hook
`useInView` — verificação mínima via `node --test` (built-in do Node.js, já
disponível, zero dependência nova), conforme princípio de Simplicidade Primeiro.

**Target Platform**: Web, navegadores modernos (mobile-first), hospedagem estática
(Vercel/Netlify/GitHub Pages — a definir na implantação, fora de escopo deste plano).

**Project Type**: Web — frontend single-page, sem backend.

**Performance Goals**: `npm run build` continua sendo o critério de aceite de
performance (Princípio IV); nenhuma nova dependência deve inflar o bundle JS de
forma perceptível (baseline atual: ~193KB JS / 61KB gzip antes desta feature).

**Constraints**: Zero dependências novas de UI/animação; animações respeitam
`prefers-reduced-motion`; conteúdo essencial acessível sem JavaScript (SSR não é
necessário pois o conteúdo é estático no HTML/JSX, não carregado via fetch).

**Scale/Scope**: Página única, ~6 seções (Hero, Diferenciais, Serviços,
Depoimentos [placeholder], Localização, Rodapé/Contato). Tráfego de negócio local
pequeno, não escala de milhares de usuários simultâneos.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Avaliação |
|-----------|-----------|
| I. Simplicidade Primeiro (YAGNI) | ✅ PASS — sem backend, sem roteador, sem gerenciamento de estado, sem framework de UI/animação novo. |
| II. Mobile-First & Acessível | ✅ PASS — layout mobile-first, `prefers-reduced-motion` respeitado, HTML semântico, alt text nas fotos, CTA utilizável por toque/teclado. |
| III. Conteúdo Centralizado | ✅ PASS — todo o conteúdo do negócio (nome, serviços, contato, endereço, registros) vive em `src/content/studio.ts`. |
| IV. Performance de Conversão | ✅ PASS — nenhuma dependência nova; `npm run build` é o critério de aceite. |

Nenhuma violação — tabela de Complexity Tracking permanece vazia.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
(raiz do repo)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── content/
│   │   └── studio.ts        # dados do negócio centralizados (Princípio III): nome,
│   │                        # endereço, WhatsApp, CREF/CNPJ, lista de serviços
│   ├── styles/
│   │   └── tokens.css       # design tokens: cores (azul/amarelo/branco da marca),
│   │                        # tipografia, espaçamento, breakpoints
│   ├── hooks/
│   │   ├── useInView.ts     # IntersectionObserver p/ reveal-on-scroll
│   │   └── useInView.test.ts # verificação mínima via node:test
│   ├── components/
│   │   ├── Hero/
│   │   ├── Differentiators/ # atendimento personalizado / lesionados / idosos / autistas
│   │   ├── Services/        # os 6 serviços do spec (FR-002)
│   │   ├── Testimonials/    # placeholder visível, excluído do build de produção
│   │   ├── Location/        # endereço + link Google Maps
│   │   ├── ContactCTA/      # botão único de WhatsApp (reutilizado no hero e rodapé)
│   │   └── Footer/          # CREF/CNPJ, contato
│   └── assets/
│       ├── studio1.jpeg / studio2.jpeg / studio3.jpeg  # fotos reais (já existentes)
│       └── hero.png         # placeholder do template Vite — substituir por foto real
└── vite.config.ts / tsconfig.*.json / package.json      # já existentes
```

**Structure Decision**: Projeto único (Opção 1, sem backend), na raiz do repo
(sem subpasta `my-project/` — nome genérico do scaffold inicial, removido ao
subir para o GitHub por não haver outro app no repo). Frontend Vite+React+TS
já inicializado; a feature adiciona `content/`, `styles/`, `hooks/` e
`components/` dentro do `src/` existente. Sem diretório `tests/` separado — o
único teste (`useInView.test.ts`) fica ao lado do hook que testa, rodado via
`node --test` (sem test runner novo).

## Interface Contracts

*Seção `/contracts/` omitida*: este projeto não expõe API, CLI, nem contrato para
outros sistemas — é uma página estática consumida diretamente pelo navegador. Não
há interface externa a documentar além do próprio HTML renderizado.

## Complexity Tracking

*Sem violações da constituição — tabela não se aplica.*

## Re-check pós-design (Phase 1)

Após gerar `research.md`, `data-model.md` e `quickstart.md`, os 4 princípios
continuam ✅ PASS sem alterações: nenhuma entidade, dependência ou padrão de
projeto novo introduzido no design viola a constituição. A seção de Depoimentos
(placeholder, fora de produção) foi desenhada especificamente para não violar
nenhum princípio nem criar conteúdo enganoso.
