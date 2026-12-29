import { LinkedIn } from './LinkedIn'
import { useContent } from './language'
import { linkedin, matchpointUrl } from './site'

/** Cierre: contacto en grande, y abajo el mapa de la página. */
export function Footer({ whatsapp }: { whatsapp: string }) {
  const { hero, services, ui } = useContent()
  const out = { target: '_blank', rel: 'noreferrer' }
  const sections = [
    ['#servicios', ui.links.servicios], ['#ejemplos', ui.links.ejemplos], ['#negocios', ui.byBusiness], ['#como-trabajo', ui.links['como-trabajo']],
  ]
  return (
    <footer className="band contact over" id="contacto">
      <h2>{ui.contactTitle}</h2>
      <div className="big-links">
        <a href={whatsapp} {...out}><span>WhatsApp</span></a>
        <a href={linkedin} {...out}><span>LinkedIn</span></a>
      </div>
      <div className="map">
        <div>
          <p className="lead">{hero.name}</p>
          <p className="soft">{ui.place}</p>
          <a className="round" href={linkedin} aria-label="LinkedIn" {...out}><LinkedIn /></a>
        </div>
        <nav aria-label={ui.sections}>
          <h3>{ui.sections}</h3>
          <ul>{sections.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
        </nav>
        <div>
          <h3>{ui.links.servicios}</h3>
          <ul>{services.map((s) => <li key={s.name}><a href="#servicios">{s.name}</a></li>)}</ul>
        </div>
        <div>
          <h3>{ui.projects}</h3>
          <ul>
            <li><a href={matchpointUrl}>Matchpoint</a></li>
            <li><a href="#negocios">GeriStock</a></li>
            <li><a href="#tennis-vision">Tennis Vision</a></li>
          </ul>
        </div>
      </div>
      <a className="button plain top" href="#inicio">{ui.top}</a>
    </footer>
  )
}
