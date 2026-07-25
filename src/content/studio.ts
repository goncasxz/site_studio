// Conteúdo centralizado do Stúdio L.O (Princípio III da constituição do
// projeto: um único lugar para editar nome, preços, horários e contato).

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  authorLabel: string;
  quote: string;
}

export const studio = {
  name: 'Stúdio L.O',
  tagline: 'Pilates e Musculação',
  address: 'R. Osório Augusto Rangel, 49 — Parque Jataí II, Votorantim/SP',
  city: 'Votorantim/SP',
  mapsUrl: 'https://maps.app.goo.gl/eQTpEyb5yjTjXCQr8',
  whatsappNumber: '5515988194890',
  cref: '173649-G/SP',
  cnpj: '50210630/0001-69',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${studio.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const differentiators: Differentiator[] = [
  {
    id: 'atendimento-personalizado',
    title: 'Atendimento personalizado',
    description:
      'Aulas individuais ou em grupos pequenos, ajustadas ao seu momento — não um treino genérico de academia.',
  },
  {
    id: 'reabilitacao',
    title: 'Especializado em reabilitação',
    description:
      'Experiência real com lesionados e pessoas em recuperação, com acompanhamento profissional (CREF 173649-G/SP).',
  },
  {
    id: 'idosos-e-autistas',
    title: 'Preparado para idosos e pessoas autistas',
    description:
      'Atendimento adaptado a necessidades específicas, com paciência e método — não um serviço de prateleira.',
  },
];

export const services: Service[] = [
  {
    id: 'pilates-funcional',
    title: 'Pilates com treinamento funcional e postural',
    description:
      'Fortalece o corpo todo enquanto corrige a postura no dia a dia.',
  },
  {
    id: 'reabilitacao',
    title: 'Treinamento para reabilitação',
    description: 'Retorno gradual ao movimento após lesão ou cirurgia.',
  },
  {
    id: 'dor-muscular-articular',
    title: 'Tratamento de dor muscular e articular',
    description: 'Alívio de dores crônicas com exercícios direcionados.',
  },
  {
    id: 'reeducacao-postural',
    title: 'Reeducação postural e global',
    description: 'Correção de desalinhamentos que causam dor e desconforto.',
  },
  {
    id: 'assoalho-pelvico',
    title: 'Fortalecimento do assoalho pélvico',
    description: 'Trabalho específico de estabilidade e continência.',
  },
  {
    id: 'massagem-columpio',
    title: 'Massagem com o columpio',
    description: 'Relaxamento e descompressão da coluna em rede suspensa.',
  },
];

// Depoimentos-placeholder: NUNCA renderizar como se fossem avaliações reais.
// SHOW_TESTIMONIALS permanece false em produção até o estúdio fornecer
// avaliações reais (decisão confirmada com o usuário via grilling).
export const SHOW_TESTIMONIALS = false;

export const placeholderTestimonials: Testimonial[] = [
  {
    authorLabel: 'Exemplo — depoimento real em breve',
    quote:
      'Este é um espaço reservado para um depoimento real de cliente. Texto de exemplo para visualizar o layout.',
  },
  {
    authorLabel: 'Exemplo — depoimento real em breve',
    quote:
      'Outro exemplo de depoimento, só para validar espaçamento e leitura do cartão antes de haver avaliações reais.',
  },
];
