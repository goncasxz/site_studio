import { buildWhatsAppUrl } from '../../content/studio';
import { Icon } from '../Icon/Icon';
import './ContactCTA.css';

interface ContactCTAProps {
  label?: string;
}

const DEFAULT_MESSAGE =
  'Olá! Vi a página do Stúdio L.O e gostaria de agendar uma aula/avaliação.';

export function ContactCTA({ label = 'Agendar pelo WhatsApp' }: ContactCTAProps) {
  return (
    <a
      className="contact-cta"
      href={buildWhatsAppUrl(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="contact-cta__label">
        <Icon name="whatsapp" size={20} />
        {label}
      </span>
      <span className="contact-cta__sub">Resposta rápida, sem compromisso</span>
    </a>
  );
}
