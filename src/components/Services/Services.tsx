import { services } from '../../content/studio';
import { useInView } from '../../hooks/useInView';
import { Icon } from '../Icon/Icon';
import './Services.css';

export function Services() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="services" aria-labelledby="services-title">
      <div
        ref={ref}
        className={`services__content${inView ? ' services__content--visible' : ''}`}
      >
        <p className="services__eyebrow">O que você treina aqui</p>
        <h2 id="services-title" className="services__title">
          Serviços
        </h2>
        <ul className="services__list">
          {services.map((service) => (
            <li key={service.id} className="services__item">
              <Icon name="activity" size={22} className="services__icon" />
              <div>
                <h3 className="services__item-title">{service.title}</h3>
                <p className="services__item-description">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
