import { SHOW_TESTIMONIALS, placeholderTestimonials } from '../../content/studio';
import './Testimonials.css';

// Renderiza só quando SHOW_TESTIMONIALS === true (nunca em produção — ver
// research.md "Prova social"). Cartões marcados como exemplo, nunca
// apresentados como avaliações reais.
export function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null;

  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonials__content">
        <h2 id="testimonials-title" className="testimonials__title">
          O que dizem
        </h2>
        <ul className="testimonials__list">
          {placeholderTestimonials.map((item) => (
            <li key={item.quote} className="testimonials__item">
              <span className="testimonials__badge">Exemplo</span>
              <p className="testimonials__quote">“{item.quote}”</p>
              <p className="testimonials__author">{item.authorLabel}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
