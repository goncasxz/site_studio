import { studio } from '../../content/studio';
import { ContactCTA } from '../ContactCTA/ContactCTA';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__name">{studio.name}</p>
        <p className="footer__meta">
          CREF: {studio.cref} · CNPJ: {studio.cnpj}
        </p>
        <p className="footer__meta">{studio.address}</p>
        <ContactCTA label="Falar no WhatsApp" />
      </div>
    </footer>
  );
}
