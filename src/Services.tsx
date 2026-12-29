import { useState } from 'react'
import { Bars } from './Bars'
import { useContent } from './language'
import { images } from './site'

/** Lista numerada: al abrir un servicio se ve un ejemplo al lado (o debajo, en el celular). */
export function Services() {
  const { services, demo, ui } = useContent()
  const [open, setOpen] = useState(0)

  const examples = [
    <div key="chat" className="chat">
      {demo.chat.map((text, i) => <p key={text} className={i % 2 ? 'reply' : undefined}>{text}</p>)}
    </div>,
    <table key="sync">
      <thead><tr>{demo.sync.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>
        {demo.sync.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{r.stock}</td><td>{r.stock}</td></tr>)}
      </tbody>
    </table>,
    <ol key="flow" className="flow">
      {demo.flow.map((step) => <li key={step}>{step}</li>)}
    </ol>,
    <img key="web" src={images.panels[0]} alt={ui.panelAlt} width="1500" height="938" loading="lazy" />,
    <div key="report" className="report">
      <dl>{demo.report.totals.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.value}</dd></div>)}</dl>
      <Bars title={demo.report.title} bars={demo.report.values.map((value, i) => ({ value, text: String(value), label: demo.report.days[i] }))} />
    </div>,
    <img key="app" className="tall" src={images.phones[0]} alt={ui.phoneAlt} width="640" height="1391" loading="lazy" />,
    <img key="camera" className="tall" src={images.vision[0]} alt="Tennis Vision" width="540" height="1200" loading="lazy" />,
  ]

  return (
    <ol className="list">
      {services.map((s, i) => (
        <li key={i} className={i === open ? 'open' : undefined}>
          <h3>
            <button type="button" aria-expanded={i === open} aria-controls={`servicio-${i}`} onClick={() => setOpen(i)}>{s.name}</button>
          </h3>
          <div id={`servicio-${i}`} className="detail" inert={i !== open}><p>{s.text}</p></div>
          {i === open && <div className={`example e${i}`}>{examples[i]}</div>}
        </li>
      ))}
    </ol>
  )
}
