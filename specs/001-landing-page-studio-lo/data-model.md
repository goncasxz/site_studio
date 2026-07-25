# Data Model: Landing Page Stúdio L.O

Não há persistência (Principio "Simplicidade Primeiro" + Technical Context:
Storage N/A). As "entidades" abaixo são apenas a forma dos dados centralizados em
`src/content/studio.ts` — sem banco de dados, sem API, sem estado mutável em
runtime além de UI local (ex.: se um menu mobile existir).

## Estúdio (Studio)

Representa o negócio. Um único valor constante, não uma lista.

| Campo | Tipo | Origem / Regra |
|-------|------|----------------|
| `name` | `string` | "Stúdio L.O — Pilates e Musculação" (spec FR-001) |
| `address` | `string` | "R. Osório Augusto Rangel, 49 — Parque Jataí II, Votorantim/SP" (FR-004) |
| `mapsUrl` | `string` | URL do Google Maps para a localização (FR-004) |
| `whatsappNumber` | `string` | `"5515988194890"` formato E.164, sem símbolos (decisão confirmada) |
| `cref` | `string` | "173649-G/SP" (FR-007) |
| `cnpj` | `string` | "50210630/0001-69" (FR-007) |

## Serviço (Service)

Lista fixa de 6 itens (FR-002). Renderizada, não editável em runtime.

| Campo | Tipo | Regra |
|-------|------|-------|
| `id` | `string` | slug único, ex. `"pilates-funcional"` |
| `title` | `string` | nome curto do serviço |
| `description` | `string` | descrição breve (1 frase) |

Valores: Pilates com treinamento funcional e postural; Treinamento para
reabilitação; Tratamento de dor muscular e articular; Reeducação Postural e
Global; Fortalecimento do Assoalho Pélvico; Massagem com o columpio.

## Diferencial (Differentiator)

Suporta a seção "Diferenciais" (FR-003) — o ângulo de não-genérico da estratégia
de conversão. Lista curta (2-4 itens), não a mesma coisa que Serviço.

| Campo | Tipo | Regra |
|-------|------|-------|
| `id` | `string` | slug único |
| `title` | `string` | ex. "Atendimento Personalizado" |
| `description` | `string` | ex. "Especializado em tratamento com lesionados, idosos e autistas" |

## Foto do Espaço (StudioPhoto)

| Campo | Tipo | Regra |
|-------|------|-------|
| `src` | `import` (asset) | `studio1.jpeg` / `studio2.jpeg` / `studio3.jpeg` (FR-006) |
| `alt` | `string` | texto alternativo descritivo (Princípio II — acessibilidade), obrigatório |

## Depoimento (Testimonial) — placeholder, não-produção

| Campo | Tipo | Regra |
|-------|------|-------|
| `authorLabel` | `string` | ex. "Exemplo de depoimento" — nunca um nome real fictício apresentado como pessoa real |
| `quote` | `string` | texto de exemplo, visivelmente genérico |
| `isPlaceholder` | `true` | sempre `true` neste v1 — usado para renderizar o badge "exemplo" |

Controlado por `SHOW_TESTIMONIALS: boolean` (constante em `studio.ts`, `false` em
produção) — quando `false`, o componente `Testimonials` não renderiza nada.

## Relações

Nenhuma relação de banco de dados. `App.tsx` compõe as seções na ordem: Hero →
Diferenciais → Serviços → Depoimentos (se `SHOW_TESTIMONIALS`) → Localização →
Rodapé/Contato. Todas as seções leem de um único módulo `content/studio.ts`
(Princípio III — Conteúdo Centralizado), sem duplicar strings entre componentes.
