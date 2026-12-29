import { useState } from 'react'
import { Bars } from './Bars'
import { Tag } from './Tag'
import { useContent } from './language'
import { chat } from './site'

/** Cuánto cuesta por año lo que hoy se hace a mano: horas por semana × 52 × costo por hora. */
export function Cost() {
  const { cost, ui } = useContent()
  const { locale, currency, min, max, step, initial } = cost.money
  const [hours, setHours] = useState(10)
  // Cada idioma usa su moneda: al cambiarla se vuelve al valor inicial
  const [rate, setRate] = useState({ currency, value: initial })
  const value = rate.currency === currency ? rate.value : initial
  const money = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(n)
  const short = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency, notation: 'compact', maximumFractionDigits: 1 }).format(n)
  const year = new Intl.NumberFormat(locale).format(hours * 52)

  return (
    <section className="band cost over">
      <Tag n={6}>{ui.tags[5]}</Tag>
      <div className="split">
        <h2>{cost.title}</h2>
        <p className="lead">{cost.lead}</p>
      </div>
      <div className="calc">
        <div className="inputs">
          <label htmlFor="hours">{cost.hours} <output htmlFor="hours">{hours} h</output></label>
          <input id="hours" type="range" min="1" max="60" value={hours} onChange={(e) => setHours(Number(e.target.value))} />
          <label htmlFor="rate">{cost.rate} <output htmlFor="rate">{money(value)}</output></label>
          <input id="rate" type="range" min={min} max={max} step={step} value={value} onChange={(e) => setRate({ currency, value: Number(e.target.value) })} />
        </div>
        <div className="result">
          <p>{cost.perYear}</p>
          <p className="total" aria-live="polite">{money(hours * 52 * value)}</p>
          <p className="soft">{cost.explain(year)}</p>
          <Bars title={cost.chart} bars={cost.years.map((label, i) => ({ label, value: i + 1, text: short(hours * 52 * value * (i + 1)) }))} />
          <a className="button" href={chat(cost.message(hours))} target="_blank" rel="noreferrer">{cost.action}</a>
        </div>
      </div>
    </section>
  )
}
