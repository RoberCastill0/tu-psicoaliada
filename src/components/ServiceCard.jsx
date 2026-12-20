import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp.js'
import Reveal from './Reveal.jsx'
import './ServiceCard.css'

/**
 * Tarjeta de servicio. Recibe un objeto de src/data/services.js.
 * accent: 'teal' | 'coral' (color de la tarjeta)
 */
export default function ServiceCard({ service, index, accent = 'teal', delay = 0 }) {
  const { icon: Icon, title, description, prices, extra, extras = [], whatsappMessage } = service
  const isLaunch = [...prices, ...extras].some((p) => p.oldAmount)

  return (
    <Reveal as="article" delay={delay} className={`service-card service-card--${accent}`}>
      <div className="service-card__top">
        <span className="service-card__icon">
          <Icon size={30} aria-hidden="true" />
        </span>
        <span className="service-card__index" aria-hidden="true">
          {index}
        </span>
      </div>

      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>

      <div className="service-card__price">
        <div className="service-card__price-head">
          <span className="service-card__from">Desde</span>
          {isLaunch && <span className="service-card__badge">Precio de lanzamiento</span>}
        </div>
        <ul>
          {prices.map((p) => (
            <li key={p.amount + p.unit}>
              {p.oldAmount && (
                <del className="service-card__old">
                  <span className="sr-only">Precio regular: </span>
                  {p.oldAmount}
                </del>
              )}{' '}
              <strong>
                {p.oldAmount && <span className="sr-only">Precio de lanzamiento: </span>}
                {p.amount}
              </strong>{' '}
              <span className="service-card__unit">{p.unit}</span>
            </li>
          ))}
        </ul>
        {extra && <p className="service-card__extra">{extra}</p>}
        {extras.length > 0 && (
          <ul className="service-card__extras">
            {extras.map((e) => (
              <li key={e.label}>
                <span className="service-card__extras-label">{e.label}</span>
                <span className="service-card__extras-price">
                  {e.oldAmount && (
                    <del className="service-card__old service-card__old--sm">
                      <span className="sr-only">Precio regular: </span>
                      {e.oldAmount}
                    </del>
                  )}{' '}
                  <b>
                    {e.oldAmount && <span className="sr-only">Precio de lanzamiento: </span>}
                    {e.amount}
                  </b>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        className="service-card__cta"
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar por WhatsApp sobre: ${title}`}
      >
        <MessageCircle size={18} aria-hidden="true" /> Consultar
      </a>
    </Reveal>
  )
}
