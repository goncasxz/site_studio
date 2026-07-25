# Quickstart: Landing Page Stúdio L.O

## Pré-requisitos

- Node.js e npm já instalados (verificado: Node v24, npm 11).
- Dependências já instaladas em `my-project/` (`npm install` executado
  anteriormente na Setup do projeto).

## Rodar em desenvolvimento

```bash
cd my-project
npm run dev
```

Abrir a URL impressa pelo Vite (geralmente `http://localhost:5173`) — de
preferência com o DevTools em modo de emulação mobile (iPhone SE / 375px),
já que o público-alvo acessa majoritariamente pelo celular.

## Validar o cenário principal (User Story 1 — P1)

1. Com a página aberta em emulação mobile, confirmar que a primeira dobra
   (hero) mostra: nome do estúdio, o que é oferecido, e o CTA de WhatsApp —
   sem precisar rolar.
2. Clicar no CTA "Agendar pelo WhatsApp": deve abrir
   `https://wa.me/5515988194890?text=...` em uma nova aba (em desktop) ou no
   app do WhatsApp (em mobile).
3. Repetir o clique no CTA do rodapé — mesmo destino.

## Validar localização (User Story 2 — P2)

1. Rolar até a seção de Localização.
2. Confirmar que o endereço completo aparece.
3. Clicar no link do mapa: deve abrir o Google Maps na localização do Stúdio L.O.

## Validar serviços e diferenciais (User Story 3 — P3)

1. Rolar até a seção de Serviços: confirmar os 6 serviços do `data-model.md`,
   cada um com descrição breve.
2. Confirmar que a seção de Diferenciais menciona explicitamente atendimento a
   lesionados, idosos e autistas.

## Validar acessibilidade e animação leve

1. No DevTools, emular `prefers-reduced-motion: reduce` (Rendering tab →
   "Emulate CSS media feature") e confirmar que os reveals-on-scroll somem ou
   fiquem instantâneos (sem "salto" de conteúdo).
2. Navegar pela página só com Tab/Enter (teclado): o CTA de WhatsApp deve ser
   alcançável e ativável.
3. Confirmar que todas as fotos (`studio1/2/3.jpeg`) têm texto alternativo
   (inspecionar `alt` no DevTools).

## Validar que a build de produção não regride performance

```bash
npm run build
```

Comparar o tamanho do bundle JS gerado com o baseline registrado no
`plan.md` (Technical Context → Performance Goals: ~193KB JS / 61KB gzip antes
desta feature) — não deve crescer de forma perceptível, já que nenhuma
dependência nova foi adicionada.

## Rodar a verificação do hook `useInView`

```bash
node --test src/hooks/useInView.test.ts
```

## Confirmar que os depoimentos-placeholder estão fora de produção

1. Com `SHOW_TESTIMONIALS = false` (padrão) em `src/content/studio.ts`, a
   seção de Depoimentos não deve aparecer em `npm run build && npm run preview`.
2. Trocar temporariamente para `true` em desenvolvimento apenas para validar o
   layout, e reverter antes de commitar.
