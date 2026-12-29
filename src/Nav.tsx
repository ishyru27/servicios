import { useEffect, useRef, useState } from 'react'
import { useContent } from './language'

const ids = ['servicios', 'ejemplos', 'como-trabajo', 'contacto'] as const

/** Menú fijo que marca la sección visible con un indicador que se desliza. */
export function Nav() {
  const { ui } = useContent()
  const [active, setActive] = useState('')
  const nav = useRef<HTMLElement>(null)
  const [mark, setMark] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of ['inicio', ...ids]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = nav.current
    if (!el) return
    const measure = () => {
      const link = el.querySelector<HTMLElement>('[aria-current]')
      setMark({ left: link?.offsetLeft ?? 5, width: link?.offsetWidth ?? 0 })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [active, ui])

  return (
    <nav className="nav" aria-label={ui.nav} ref={nav}>
      <span className="mark" style={{ width: mark.width, transform: `translateX(${mark.left}px)` }} />
      {ids.map((id) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
          {ui.links[id]}
        </a>
      ))}
    </nav>
  )
}
