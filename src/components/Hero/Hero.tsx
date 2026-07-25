import { studio } from '../../content/studio';
import { ContactCTA } from '../ContactCTA/ContactCTA';
import { useInView } from '../../hooks/useInView';
import logo from '../../assets/studio3-avatar.jpg';
import heroPhoto from '../../assets/hero-swing.jpg';
import './Hero.css';

export function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__photo"
        src={heroPhoto}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div
        ref={ref}
        className={`hero__content${inView ? ' hero__content--visible' : ''}`}
      >
        <div className="hero__seal">
          <img
            src={logo}
            alt="Logo do Stúdio L.O — Pilates e Musculação"
            width={56}
            height={56}
            decoding="async"
          />
        </div>
        <p className="hero__eyebrow">{studio.city}</p>
        <h1 id="hero-title" className="hero__title">
          Atendimento personalizado em Pilates e Musculação
        </h1>
        <p className="hero__subtitle">
          Especializado em lesionados, idosos e pessoas autistas — cuidado de
          verdade, não um treino genérico de academia.
        </p>
        <ContactCTA />
      </div>
    </section>
  );
}
