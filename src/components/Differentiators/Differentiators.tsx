import { differentiators } from '../../content/studio';
import { useInView } from '../../hooks/useInView';
import { Icon, type IconName } from '../Icon/Icon';
import './Differentiators.css';

const ICONS: Record<string, IconName> = {
  'atendimento-personalizado': 'person-arms-up',
  reabilitacao: 'bandaid',
  'idosos-e-autistas': 'universal-access',
};

export function Differentiators() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="differentiators" aria-labelledby="differentiators-title">
      <div
        ref={ref}
        className={`differentiators__content${inView ? ' differentiators__content--visible' : ''}`}
      >
        <h2 id="differentiators-title" className="differentiators__title">
          Por que o Stúdio L.O é diferente
        </h2>
        <ul className="differentiators__list">
          {differentiators.map((item) => (
            <li key={item.id} className="differentiators__item">
              <Icon
                name={ICONS[item.id] ?? 'person-arms-up'}
                size={32}
                className="differentiators__icon"
              />
              <h3 className="differentiators__item-title">{item.title}</h3>
              <p className="differentiators__item-description">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
