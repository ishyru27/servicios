import { useState } from 'react'
import { Tag } from './Tag'
import { useContent } from './language'
import { chat, images } from './site'

/** Sistemas por tipo de negocio: se elige uno y se ve qué puede tener y cómo se vería. */
export function Industries() {
  const { industries, ui } = useContent()
  const [active, setActive] = useState(0)
  const { hotel, agenda, items } = industries
  const item = items[active]

  const pictures = [
    <div key="hotel" className="rooms" style={{ gridTemplateColumns: `max-content repeat(${hotel.days.length}, minmax(0, 1fr))` }}>
      <span className="corner">{hotel.title}</span>
      {hotel.days.map((d, i) => <span key={i} className="day">{d}</span>)}
      {hotel.rooms.map((r, i) => (
        <div key={r.name} className="row">
          <span className="room" style={{ gridRow: i + 2 }}>{r.name}</span>
          {r.stays.map((s) => <span key={s.from} className={`stay s${s.kind}`} style={{ gridRow: i + 2, gridColumn: `${s.from + 1} / span ${s.nights}` }}>{hotel.kinds[s.kind]}</span>)}
        </div>
      ))}
    </div>,
    <img key="shop" src={images.shop} alt={ui.shopAlt} width="1500" height="770" loading="lazy" />,
    <img key="stock" src={images.stock} alt={ui.stockAlt} width="1500" height="938" loading="lazy" />,
    <ul key="agenda" className="agenda">
      {agenda.map((a) => <li key={a.time} className={a.free ? 'free' : undefined}><time>{a.time}</time><strong>{a.what}</strong><span>{a.state}</span></li>)}
    </ul>,
  ]

  return (
    <section className="band industries light over" id="negocios">
      <Tag n={3}>{ui.tags[2]}</Tag>
      <div className="split">
        <h2>{industries.title}</h2>
        <p className="lead">{industries.lead}</p>
      </div>
      <div className="pills" role="group" aria-label={industries.title}>
        {items.map((x, i) => <button key={i} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{x.name}</button>)}
      </div>
      <div className="industry" key={active}>
        <div>
          <h3>{item.lead}</h3>
          <ul className="features">{item.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className="button" href={chat(item.message)} target="_blank" rel="noreferrer">{industries.action}</a>
        </div>
        <div className={`example i${active}`}>{pictures[active]}</div>
      </div>
    </section>
  )
}
