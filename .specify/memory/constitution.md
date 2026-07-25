<!--
Sync Impact Report
Version change: template (unversioned) → 1.0.0
Modified principles: n/a (initial ratification)
Added sections: I. Simplicidade Primeiro (YAGNI); II. Mobile-First & Acessível;
  III. Conteúdo Centralizado; IV. Performance de Conversão; Restrições Técnicas;
  Fluxo de Desenvolvimento; Governance
Removed sections: none
Templates requiring updates:
  ✅ .specify/templates/plan-template.md (Constitution Check gate reads this file directly, no hardcoded principle names to sync)
  ✅ .specify/templates/spec-template.md (no principle-specific references)
  ✅ .specify/templates/tasks-template.md (no principle-specific references)
Follow-up TODOs:
  - Nome do projeto, princípios e stack inferidos do contexto da conversa
    (site de divulgação para estúdio de Pilates + Musculação, React+Vite+TS).
    Rode /speckit-constitution novamente para ajustar qualquer ponto.
-->

# Estúdio Pilates & Musculação Constitution

## Core Principles

### I. Simplicidade Primeiro (YAGNI)
Este é um site de divulgação (landing page), não um produto com backend complexo.
Toda funcionalidade deve justificar sua existência antes de ser construída. Prefira
HTML/CSS estático e recursos nativos da plataforma a bibliotecas; não adicione
gerenciamento de estado, roteador, CMS, autenticação ou backend enquanto o site
tiver escopo de página única com formulário de contato/agendamento externo (ex.:
WhatsApp, link de agendamento). Adicione essas peças somente quando uma necessidade
real e concreta aparecer.

### II. Mobile-First & Acessível
O público entra no site principalmente pelo celular para ver horários, preços e
agendar aula. Todo layout é projetado mobile-first e testado em telas pequenas antes
de telas grandes. HTML semântico é obrigatório; imagens têm texto alternativo;
contraste de cores atende no mínimo WCAG AA; toda ação principal (agendar, chamar,
WhatsApp) é alcançável e usável por teclado/toque sem depender de JavaScript pesado.

### III. Conteúdo Centralizado
Textos, preços, horários e informações de contato do estúdio vivem em um único
local do código (ex.: um arquivo de conteúdo/config), não espalhados por múltiplos
componentes. Isso permite atualizar uma informação (um preço, um horário) editando
um lugar só, sem caçar strings pelo projeto.

### IV. Performance de Conversão
Esta página é o funil de vendas do estúdio: carregamento lento custa clientes.
Imagens são otimizadas e em formato moderno, JavaScript desnecessário é evitado, e
o build de produção (`npm run build`) é o critério de aceite de performance —
não uma ferramenta de medição separada, a menos que um problema real apareça.

## Restrições Técnicas

Stack: React 19 + Vite + TypeScript, conforme já inicializado no projeto. Lint via
oxlint. Estilização com CSS puro/CSS Modules — sem framework de UI (Tailwind,
MUI, etc.) enquanto o número de componentes for pequeno. Hospedagem em provedor
estático (ex.: Vercel, Netlify, GitHub Pages) — sem servidor próprio enquanto não
houver necessidade de backend.

## Fluxo de Desenvolvimento

O desenvolvimento segue Spec-Driven Development via Spec Kit: cada funcionalidade
nasce de `/speckit-specify`, passa por `/speckit-clarify` quando houver ambiguidade,
`/speckit-plan`, `/speckit-tasks` e é executada via `/speckit-implement`. Durante a
implementação, aplica-se o princípio da Simplicidade Primeiro (Princípio I): o menor
diff que resolve o problema é o preferido, e trechos não-triviais (lógica de
formulário, cálculo de preço/horário) devem deixar para trás uma verificação mínima
executável (assert/teste simples), não suítes completas.

## Governance

Esta constituição prevalece sobre preferências ad-hoc de implementação. Emendas são
feitas via `/speckit-constitution`, que deve propagar mudanças para os templates
dependentes (`plan-template.md`, `spec-template.md`, `tasks-template.md`) e para os
demais comandos do Spec Kit quando aplicável. Versionamento semântico: MAJOR para
remoção/redefinição incompatível de princípios, MINOR para novo princípio ou
expansão material, PATCH para redação/clareza. Toda revisão de plano ou tarefas deve
verificar conformidade com os princípios acima; complexidade que viole um princípio
precisa de justificativa explícita na seção "Complexity Tracking" do plano.

**Version**: 1.0.0 | **Ratified**: 2026-07-24 | **Last Amended**: 2026-07-24
