import { differentiators } from '../../content/studio';
import { useInView } from '../../hooks/useInView';
import personalizadoPhoto from '../../assets/diff-personalizado.jpg';
import reabilitacaoPhoto from '../../assets/diff-reabilitacao.jpg';
import idososPhoto from '../../assets/diff-idosos.jpg';
import './Differentiators.css';

const PHOTOS: Record<string, { src: string; alt: string }> = {
  'atendimento-personalizado': {
    src: personalizadoPhoto,
    alt: 'Aluno em exercício funcional individual, acompanhado de perto no estúdio',
  },
  reabilitacao: {
    src: reabilitacaoPhoto,
    alt: 'Instrutor auxiliando aluno em exercício de reabilitação na barra',
  },
  'idosos-e-autistas': {
    src: idososPhoto,
    alt: 'Aluna idosa realizando exercício de Pilates com apoio de bola sobre o reformer',
  },
};

export function Differentiators() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="differentiators" aria-labelledby="differentiators-title">
      <div
        ref={ref}
        className={`differentiators__content${inView ? ' differentiators__content--visible' : ''}`}
      >
        <p className="differentiators__eyebrow">No estúdio, de verdade</p>
        <h2 id="differentiators-title" className="differentiators__title">
          Por que o Stúdio L.O é diferente
        </h2>
        <ul className="differentiators__list">
          {differentiators.map((item) => (
            <li key={item.id} className="differentiators__item">
              <div className="differentiators__frame">
                <img
                  src={PHOTOS[item.id].src}
                  alt={PHOTOS[item.id].alt}
                  loading="lazy"
                  decoding="async"
                  width={700}
                  height={875}
                />
              </div>
              <div className="differentiators__text">
                <h3 className="differentiators__item-title">{item.title}</h3>
                <p className="differentiators__item-description">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
