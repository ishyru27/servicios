import { useEffect } from 'react'
import { Choice } from './Choice'
import { Flag } from './Flag'
import { langs, setLang, useContent, useLang } from './language'

const names = { es: 'Español', en: 'English', br: 'Português' }

/** Selector de idioma, siempre a mano. */
export function Languages() {
  const active = useLang()
  const { ui } = useContent()

  useEffect(() => {
    document.documentElement.lang = ui.htmlLang
    document.title = ui.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.description)
  }, [ui])

  return (
    <div className="languages">
      <Choice
        label={ui.language} fixed options={langs.map((l) => names[l])} icons={langs.map((l) => <Flag key={l} of={l} />)}
        short={active.toUpperCase()} value={langs.indexOf(active)} onChange={(i) => setLang(langs[i])}
      />
    </div>
  )
}
