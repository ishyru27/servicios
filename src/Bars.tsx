type Bar = { label: string; value: number; text: string }

/** Barras de una sola serie, con el valor escrito en cada una. */
export function Bars({ title, bars }: { title: string; bars: Bar[] }) {
  const max = Math.max(...bars.map((b) => b.value))
  return (
    <figure className="bars">
      <figcaption>{title}</figcaption>
      <ul>
        {bars.map((b, i) => (
          <li key={i}>
            <strong>{b.text}</strong>
            <span className="bar" style={{ height: `calc((100% - 32px) * ${b.value / max})`, animationDelay: `${i * 60}ms` }} />
            <span className="tick">{b.label}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
