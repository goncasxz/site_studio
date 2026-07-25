---

description: "Task list template for feature implementation"
---

# Tasks: Landing Page Stúdio L.O

**Input**: Design documents from `/specs/001-landing-page-studio-lo/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md
(sem `contracts/` — página estática sem interface externa)

**Tests**: Não solicitados no spec, exceto para o hook `useInView` (única lógica
não-trivial), conforme constituição do projeto — ver Foundational.

**Organization**: Tarefas agrupadas por user story do `spec.md`, para permitir
implementação e teste independentes de cada uma.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependência)
- **[Story]**: US1, US2, US3 — mapeado às user stories do `spec.md`
- Caminhos de arquivo exatos em cada descrição

## Path Conventions

Projeto único: `src/` na raiz do repo (ver `plan.md` → Project Structure).
Todos os caminhos abaixo são relativos à raiz do repo.

---

## Phase 1: Setup

**Purpose**: Criar a estrutura de diretórios da feature.

- [X] T001 Criar diretórios `src/content/`, `src/styles/`, `src/hooks/`,
      `src/components/{Hero,Differentiators,Services,Testimonials,Location,ContactCTA,Footer}/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestrutura compartilhada que TODAS as user stories usam.

**⚠️ CRITICAL**: Nenhuma user story começa antes desta fase estar completa.

- [X] T002 Criar `src/styles/tokens.css` com os design tokens da marca (custom
      properties: azul/amarelo/branco extraídos do logo real do estúdio,
      tipografia, espaçamento, breakpoints mobile-first)
- [X] T003 Criar `src/content/studio.ts` com os dados centralizados
      (Princípio III): entidade Estúdio (nome, endereço, `mapsUrl`,
      `whatsappNumber` = `"5515988194890"`, CREF, CNPJ), array de 6 Serviços,
      array de Diferenciais, dados de Depoimento-placeholder e a constante
      `SHOW_TESTIMONIALS = false` — ver `data-model.md`
- [X] T004 [P] Implementar `src/hooks/useInView.ts` (hook baseado em
      `IntersectionObserver` para reveal-on-scroll, respeitando
      `prefers-reduced-motion`)
- [X] T005 Criar `src/hooks/useInView.test.ts` — verificação mínima via
      `node:test`/`node:assert` (depende de T004) — 3/3 testes passando
- [X] T006 Configurar `src/index.css`: importar `tokens.css`, reset mobile-first
      básico, e regra global `@media (prefers-reduced-motion: reduce)` que
      desativa/reduz animações (depende de T002)
- [X] T007 Montar o shell de composição em `src/App.tsx` com a ordem final das
      seções (Hero → Differentiators → Services → Testimonials [condicional] →
      Location → Footer), removendo o boilerplate padrão do template Vite
      (depende de T001)

**Checkpoint**: Fundação pronta — as user stories podem começar.

---

## Phase 3: User Story 1 - Descobrir o estúdio e iniciar contato (Priority: P1) 🎯 MVP

**Goal**: Visitante entende o que é o estúdio e consegue iniciar uma conversa de
agendamento via WhatsApp, sem rolar a página.

**Independent Test**: Abrir a página em emulação mobile, ver nome + diferencial +
CTA no hero sem rolar, e clicar no CTA deve abrir `wa.me/5515988194890` com
mensagem pré-preenchida.

### Implementation for User Story 1

- [X] T008 [P] [US1] Implementar `src/components/ContactCTA/ContactCTA.tsx` +
      `.css`: botão reutilizável de WhatsApp usando `whatsappNumber` de
      `studio.ts`, link `https://wa.me/<numero>?text=...` com mensagem
      pré-preenchida, microcopy "Agendar pelo WhatsApp" + linha de apoio
      "Resposta rápida, sem compromisso" (depende de T002, T003)
- [X] T009 [US1] Implementar `src/components/Hero/Hero.tsx` + `.css`: nome do
      estúdio (FR-001), promessa de diferenciação — atendimento personalizado,
      não a categoria genérica "Pilates e Musculação" (ver plan.md → Estratégia
      de Conversão), e o `ContactCTA`. **Desvio confirmado com o usuário**:
      `studio1/2/3.jpeg` são artes de divulgação (flyer/logo), não fotos do
      interior — o Hero usa gradiente (tokens) + o selo circular
      (`studio3.jpeg`, redimensionado para `studio3-avatar.jpg` 240×240/16KB
      via `System.Drawing`, era 1024×1024/117KB) como marca, sem pretender ser
      foto do espaço; troca fácil quando houver foto real
- [X] T010 [US1] Implementar `src/components/Footer/Footer.tsx` + `.css`: CREF e
      CNPJ visíveis (FR-007) e um segundo `ContactCTA` (depende de T008)
- [X] T011 [US1] Integrar `Hero` e `Footer` em `src/App.tsx` e remover o
      markup/CSS de exemplo restante do template Vite (`src/App.css` removido,
      substituído por CSS por componente) (depende de T009, T010, T007)
- [X] T012 [US1] Passe de acessibilidade em Hero/ContactCTA/Footer: `alt` em
      todas as imagens, contraste de cores validado contra os tokens (mínimo
      WCAG AA), estados de foco visíveis por teclado, `prefers-reduced-motion`
      global (depende de T011)

**Checkpoint**: User Story 1 completa e testável de forma independente.

---

## Phase 4: User Story 2 - Confirmar localização e decidir se é conveniente (Priority: P2)

**Goal**: Visitante encontra o endereço completo e um link que abre o Google
Maps na localização do estúdio.

**Independent Test**: Rolar até a seção de localização, ver o endereço, clicar
no link e confirmar que abre o Google Maps no Stúdio L.O.

### Implementation for User Story 2

- [X] T013 [US2] Implementar `src/components/Location/Location.tsx` + `.css`:
      endereço completo (FR-004) e link para `mapsUrl` (`target="_blank"
      rel="noopener"`), sem embed de iframe (mantém a página leve — Princípio
      IV), com reveal via `useInView` (depende de T003, T004)
- [X] T014 [US2] Integrar `Location` em `src/App.tsx` na posição definida no
      shell (depende de T013, T007)

**Checkpoint**: User Stories 1 e 2 funcionam de forma independente.

---

## Phase 5: User Story 3 - Entender os serviços e diferenciais oferecidos (Priority: P3)

**Goal**: Visitante lê os 6 serviços oferecidos e entende o diferencial de
atendimento especializado (lesionados, idosos, autistas).

**Independent Test**: Rolar até as seções de Diferenciais e Serviços e conferir
que cada item tem uma descrição breve e compreensível.

### Implementation for User Story 3

- [X] T015 [P] [US3] Implementar `src/components/Differentiators/Differentiators.tsx`
      + `.css`: lista de diferenciais (FR-003) com reveal via `useInView`
      (depende de T003, T004)
- [X] T016 [P] [US3] Implementar `src/components/Services/Services.tsx` + `.css`:
      os 6 serviços (FR-002) do `data-model.md`, cada card com reveal via
      `useInView` (depende de T003, T004)
- [X] T017 [US3] Integrar `Differentiators` e `Services` em `src/App.tsx` na
      posição definida no shell (depende de T015, T016, T007)

**Checkpoint**: Todas as user stories funcionam de forma independente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Itens que não pertencem a uma única user story.

- [X] T018 [P] Implementar `src/components/Testimonials/Testimonials.tsx` +
      `.css`: depoimentos-placeholder claramente rotulados como exemplo
      (badge "Exemplo"), renderizado somente quando `SHOW_TESTIMONIALS` for
      `true` (retorna `null` caso contrário); integrado em `src/App.tsx`
      (depende de T003, T007)
- [X] T019 [P] Remover assets não usados do template Vite (`react.svg`,
      `vite.svg`, `public/icons.svg`, `hero.png`) e o `src/App.css` de exemplo
- [X] T019b (não planejada) Adicionar ícones (pedido do usuário durante a
      implementação): traços SVG do pacote MIT `bootstrap-icons` copiados
      para `src/components/Icon/Icon.tsx` (whatsapp, geo-alt, bandaid,
      universal-access, person-arms-up, activity) — pacote npm instalado só
      para copiar os traços corretos e depois **desinstalado**, sem
      dependência nova no bundle final. Usados em ContactCTA, Location,
      Differentiators e Services
- [X] T020 Auditoria de acessibilidade: `alt` em imagens, HTML semântico
      (`section`/`h1`-`h3`/`footer`), `:focus-visible` no CTA, regra global
      `prefers-reduced-motion` em `index.css` — validação manual completa no
      navegador ainda pendente do usuário (ver quickstart.md)
- [X] T021 `npm run build` comparado ao baseline: 193KB→199.6KB JS
      (61KB→63.65KB gzip) — crescimento pequeno (código próprio, sem
      dependência nova); imagem do logo do hero otimizada de 117KB→16KB
- [X] T022 `node --test src/hooks/useInView.test.ts` — 3/3 passando;
      validação manual do `quickstart.md` no navegador ainda pendente do
      usuário

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências
- **Foundational (Phase 2)**: depende do Setup — bloqueia todas as user stories
- **User Stories (Phase 3-5)**: dependem do Foundational; podem ser feitas em
  paralelo ou em ordem de prioridade (P1 → P2 → P3)
- **Polish (Phase 6)**: depende de todas as user stories desejadas estarem completas

### User Story Dependencies

- **US1 (P1)**: depende só do Foundational
- **US2 (P2)**: depende só do Foundational — independente de US1/US3
- **US3 (P3)**: depende só do Foundational — independente de US1/US2

### Parallel Opportunities

- T004 e T005 podem ser feitos em sequência próxima (T005 depende de T004),
  mas ambos em paralelo com T002/T003 (arquivos diferentes)
- T008 (US1) não tem [P] com T009 pois Hero depende do ContactCTA existir
- T015 e T016 (US3) são independentes entre si — podem ser feitos em paralelo
- T018 e T019 (Polish) são independentes entre si

---

## Parallel Example: Foundational

```bash
Task: "Criar src/styles/tokens.css com design tokens da marca"
Task: "Criar src/content/studio.ts com dados centralizados"
Task: "Implementar src/hooks/useInView.ts"
```

## Parallel Example: User Story 3

```bash
Task: "Implementar src/components/Differentiators/Differentiators.tsx + .css"
Task: "Implementar src/components/Services/Services.tsx + .css"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational (bloqueia tudo)
3. Completar Phase 3: User Story 1
4. **Parar e validar**: testar US1 de forma independente (quickstart.md)
5. Só então seguir para US2/US3

### Incremental Delivery

1. Setup + Foundational → fundação pronta
2. US1 → validar → já é uma landing page funcional mínima (hero + contato)
3. US2 → validar → adiciona localização
4. US3 → validar → adiciona serviços e diferenciais completos
5. Polish → depoimentos-placeholder, limpeza, auditoria de acessibilidade e performance

---

## Notes

- [P] = arquivos diferentes, sem dependência entre si
- Cada user story é completável e testável de forma independente
- Fazer commit após cada tarefa ou grupo lógico
- Parar em cada checkpoint para validar a story isoladamente
