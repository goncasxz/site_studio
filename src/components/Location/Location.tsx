import { studio } from '../../content/studio';
import { useInView } from '../../hooks/useInView';
import { Icon } from '../Icon/Icon';
import './Location.css';

export function Location() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="location" aria-labelledby="location-title">
      <div
        ref={ref}
        className={`location__content${inView ? ' location__content--visible' : ''}`}
      >
        <Icon name="geo-alt" size={32} className="location__icon" />
        <p className="location__eyebrow">Visite o estúdio</p>
        <h2 id="location-title" className="location__title">
          Onde estamos
        </h2>
        <p className="location__address">{studio.address}</p>
        <a
          className="location__link"
          href={studio.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver no Google Maps
        </a>
      </div>
    </section>
  );
}
