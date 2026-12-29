import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'

type Props = {
  label: string; options: string[]; value: number; onChange: (index: number) => void
  /** Para el selector de idioma: dibujos, texto corto en el botón y posición fija en la pantalla. */
  icons?: ReactNode[]; short?: string; fixed?: boolean
}

/** Menú desplegable propio, que se maneja igual que el del sistema: mouse, dedo o teclado. */
export function Choice({ label, options, value, onChange, icons, short, fixed }: Props) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState(0)
  const list = useRef<HTMLUListElement>(null)

  // Si no entra a la derecha, se corre; si no entra abajo, la página baja
  useLayoutEffect(() => {
    const el = list.current
    if (!open || !el || fixed) return
    el.style.left = '0px'
    const over = el.getBoundingClientRect().right - (document.documentElement.clientWidth - 14)
    if (over > 0) el.style.left = `${-over}px`
    el.scrollIntoView({ block: 'nearest' })
  }, [open, fixed])

  function show() {
    setFocused(value)
    setOpen(true)
  }

  function pick(index: number) {
    onChange(index)
    setOpen(false)
  }

  function onClick(e: MouseEvent<HTMLButtonElement>) {
    // Safari no enfoca los botones al tocarlos, y sin foco no se cerraría al tocar afuera
    e.currentTarget.focus()
    if (open) setOpen(false)
    else show()
  }

  function onKeyDown(e: KeyboardEvent) {
    const last = options.length - 1
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        show()
      }
      return
    }
    if (e.key === 'Tab') return pick(focused)
    const moves: Record<string, () => void> = {
      ArrowDown: () => setFocused(Math.min(focused + 1, last)),
      ArrowUp: () => setFocused(Math.max(focused - 1, 0)),
      Home: () => setFocused(0),
      End: () => setFocused(last),
      Enter: () => pick(focused),
      ' ': () => pick(focused),
      Escape: () => setOpen(false),
    }
    if (moves[e.key]) {
      e.preventDefault()
      moves[e.key]()
    }
  }

  return (
    <>
      <span id={`${id}-label`} className={fixed ? 'unseen' : undefined}>{label}</span>{' '}
      <span className="choice">
        <button
          type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
          aria-labelledby={`${id}-label ${id}-value`} aria-activedescendant={open ? `${id}-${focused}` : undefined}
          onClick={onClick} onKeyDown={onKeyDown} onBlur={() => setOpen(false)}
        >
          {icons?.[value]}
          {short && <span aria-hidden="true">{short}</span>}
          <span id={`${id}-value`} className={short ? 'unseen' : undefined}>{options[value]}</span>
        </button>
        <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} hidden={!open} ref={list} onMouseDown={(e) => e.preventDefault()}>
          {options.map((o, i) => (
            <li key={o} id={`${id}-${i}`} role="option" aria-selected={i === value} className={i === focused ? 'on' : undefined} onMouseEnter={() => setFocused(i)} onClick={() => pick(i)}>
              {icons?.[i]}
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </span>
    </>
  )
}
