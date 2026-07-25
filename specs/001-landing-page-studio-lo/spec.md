# Feature Specification: Landing Page Stúdio L.O

**Feature Branch**: `001-landing-page-studio-lo`

**Created**: 2026-07-24

**Status**: Draft

**Input**: User description: "Quero que seja produzida a landing page do studio L.O https://maps.app.goo.gl/eQTpEyb5yjTjXCQr8, baseie-se nessa localizacao e nesse https://share.google/JogBuS8MJxtHcfYks insight do google e nas imagens de studio @my-project/src/assets"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Descobrir o estúdio e iniciar contato (Priority: P1)

Uma pessoa buscando pilates ou musculação em Votorantim/SP chega à landing page (via
busca, indicação ou redes sociais), entende em segundos o que o Stúdio L.O oferece,
vê fotos reais do espaço e consegue iniciar uma conversa via WhatsApp para agendar
uma aula ou avaliação.

**Why this priority**: Sem essa jornada a página não cumpre seu propósito — ela é o
funil de conversão inteiro. Todo o resto é suporte a esta decisão.

**Independent Test**: Abrir a página em um celular e tocar no botão de contato:
deve abrir o WhatsApp com uma conversa iniciada para um dos números do estúdio.

**Acceptance Scenarios**:

1. **Given** um visitante abre a página, **When** ele rola a primeira tela (hero),
   **Then** vê o nome do estúdio, o que é oferecido (Pilates e Musculação) e uma
   forma de contato, sem precisar rolar mais para saber do que se trata.
2. **Given** um visitante decidiu agendar, **When** ele toca em "Agendar pelo
   WhatsApp", **Then** o WhatsApp abre com uma mensagem pré-preenchida de interesse
   para um dos números do estúdio.

---

### User Story 2 - Confirmar localização e decidir se é conveniente (Priority: P2)

Um visitante quer saber onde fica o estúdio e se é viável ir até lá, antes de entrar
em contato.

**Why this priority**: Reduz a incerteza que impede o contato, mas é secundária à
própria decisão de entrar em contato (User Story 1).

**Independent Test**: Tocar no link/endereço de localização: deve abrir o Google
Maps já apontando para o Stúdio L.O.

**Acceptance Scenarios**:

1. **Given** um visitante quer saber onde fica o estúdio, **When** ele vê a seção de
   localização, **Then** encontra o endereço completo e um link para o mapa.
2. **Given** um visitante toca no link de localização, **When** o link é aberto,
   **Then** o Google Maps mostra a localização do Stúdio L.O.

---

### User Story 3 - Entender os serviços e diferenciais oferecidos (Priority: P3)

Um visitante quer entender, em mais detalhe, quais serviços o estúdio oferece
(Pilates com treinamento funcional, reabilitação, tratamento de dor, reeducação
postural, fortalecimento do assoalho pélvico, massagem com columpio) e o diferencial
de atendimento personalizado — incluindo especialização em lesionados, idosos e
pessoas autistas — antes de decidir entrar em contato.

**Why this priority**: Ajuda a qualificar o visitante e aumenta a confiança, mas não
bloqueia a ação principal de contato.

**Independent Test**: Rolar até a seção de serviços e verificar que cada serviço
listado tem uma descrição breve e compreensível.

**Acceptance Scenarios**:

1. **Given** um visitante rola até a seção de serviços, **When** ele lê a seção,
   **Then** vê cada um dos serviços oferecidos com uma descrição breve.
2. **Given** um visitante busca por atendimento especializado (ex.: para um familiar
   idoso ou autista), **When** ele lê a página, **Then** encontra menção explícita
   a esse diferencial de atendimento.

---

### Edge Cases

- O que acontece quando o visitante acessa fora do horário comercial? A página não
  depende de horário fixo: o contato (WhatsApp) continua disponível a qualquer hora,
  e a confirmação de horário de atendimento é feita na própria conversa.
- Como o sistema se comporta se o visitante não tiver WhatsApp instalado (ex.:
  desktop sem app)? O link de WhatsApp deve funcionar via WhatsApp Web como
  alternativa nativa do próprio link `wa.me`.
- Como a página se comporta com conexão lenta ou JavaScript desabilitado? O
  conteúdo essencial (nome, serviços, endereço, contato) deve permanecer visível e
  legível, já que é HTML/CSS estático por princípio de projeto.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A página DEVE exibir o nome do estúdio ("Stúdio L.O — Pilates e
  Musculação") de forma proeminente na primeira dobra (hero).
- **FR-002**: A página DEVE listar os serviços oferecidos: Pilates com treinamento
  funcional e postural; treinamento para reabilitação; tratamento de dor muscular e
  articular; reeducação postural e global; fortalecimento do assoalho pélvico;
  massagem com o columpio.
- **FR-003**: A página DEVE comunicar o diferencial de atendimento personalizado,
  incluindo especialização em lesionados, idosos e pessoas autistas.
- **FR-004**: A página DEVE exibir o endereço completo do estúdio (R. Osório Augusto
  Rangel, 49 — Parque Jataí II, Votorantim/SP) e um link para a localização no
  Google Maps.
- **FR-005**: A página DEVE oferecer pelo menos um botão/link de contato direto via
  WhatsApp, com mensagem pré-preenchida, usando um dos números do estúdio.
- **FR-006**: A página DEVE exibir fotografias reais do espaço do estúdio (fornecidas
  pelo dono) como prova social visual.
- **FR-007**: A página DEVE exibir os registros profissionais do estúdio (CREF e
  CNPJ) em local visível (ex.: rodapé), para credibilidade.
- **FR-008**: A página DEVE ser totalmente utilizável e legível em smartphones, já
  que este é o canal principal de acesso do público-alvo.
- **FR-009**: Cada link de contato DEVE identificar para qual número de WhatsApp do
  estúdio ele direciona, caso mais de um número seja exibido.

### Key Entities

- **Estúdio**: o negócio em si — nome, endereço, contatos (WhatsApp), registros
  (CREF, CNPJ).
- **Serviço**: um serviço oferecido pelo estúdio — nome e descrição breve.
- **Foto do espaço**: imagem real do ambiente do estúdio usada como prova social.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um visitante identifica o nome do estúdio, o que é oferecido e uma
  forma de contato em até 10 segundos de visualização, sem precisar rolar a página.
- **SC-002**: Um visitante consegue iniciar uma conversa de agendamento (WhatsApp) em
  no máximo 2 toques/cliques a partir de qualquer ponto da página.
- **SC-003**: Todo o conteúdo essencial (nome, serviços, endereço, contato) é visível
  e legível em uma tela de smartphone comum (~360–414px de largura) sem rolagem
  horizontal.
- **SC-004**: Um visitante localiza o endereço do estúdio no mapa em até 1 clique a
  partir da página.

## Assumptions

- O link `https://maps.app.goo.gl/eQTpEyb5yjTjXCQr8` foi resolvido para a localização
  "Studio L.O" em Votorantim/SP (coordenadas aprox. -23.5718, -47.4617); esse será o
  endereço/link de mapa usado.
- O conteúdo do link `https://share.google/JogBuS8MJxtHcfYks` ("insight do Google")
  não pôde ser recuperado (a página exige JavaScript/sessão e não expõe conteúdo
  estático). A especificação usa como fonte principal as imagens do estúdio
  (`my-project/src/assets/studio1.jpeg`, `studio2.jpeg`, `studio3.jpeg`), que contêm
  nome, serviços, diferenciais, registros profissionais e contatos reais do negócio.
- Nome do estúdio, serviços, diferenciais (atendimento a lesionados/idosos/autistas),
  registros (CREF:173649-G/SP, CNPJ:50210630/0001-69) e contatos (WhatsApp
  15988194890 / 15988191860) foram extraídos das imagens fornecidas e são tratados
  como fonte de verdade.
- Não foi fornecido horário de funcionamento; a página não exibirá uma grade de
  horários fixos — o agendamento/confirmação de horário é tratado via WhatsApp.
- `hero.png` (asset atual do projeto) é um placeholder genérico do template Vite e
  não representa o estúdio; a implementação deverá substituí-lo por uma imagem real
  do espaço (`studio1.jpeg`/`studio2.jpeg`/`studio3.jpeg`) ou peça de identidade
  visual do estúdio.
- Página de uma única tela (single-page), sem necessidade de rotas separadas, alinhada
  ao princípio de Simplicidade Primeiro da constituição do projeto.
