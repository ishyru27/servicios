import { useSyncExternalStore } from 'react'
import { br } from './content/br'
import { en } from './content/en'
import { es, type Content } from './content/es'

export const langs = ['es', 'en', 'br'] as const
export type Lang = (typeof langs)[number]

const contents: Record<Lang, Content> = { es, en, br }

// El portafolio vive en la misma dirección y guarda su idioma en «lang»
const KEY = 'servicios-lang'
const listeners = new Set<() => void>()

// Sin permiso para guardar (navegación privada), la elección dura lo que dura la página
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const save = (value: string) => { try { localStorage.setItem(KEY, value) } catch { /* sin guardar */ } }
// El navegador llama «pt» al portugués; acá es «br»
const known = (value?: string | null) => {
  const code = value?.slice(0, 2).toLowerCase()
  return code === 'pt' ? 'br' : langs.find((l) => l === code)
}

// ?lang=br permite compartir la página ya en ese idioma
const fromLink = known(new URLSearchParams(location.search).get('lang'))
if (fromLink) {
  save(fromLink)
  // Ya quedó guardado: si siguiera en la dirección, pisaría un cambio posterior al recargar
  history.replaceState(null, '', location.pathname + location.hash)
}
let lang: Lang = fromLink ?? known(read()) ?? known(navigator.language) ?? 'en'

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function setLang(next: Lang) {
  lang = next
  save(next)
  listeners.forEach((l) => l())
}

export const useLang = () => useSyncExternalStore(subscribe, () => lang)
export const useContent = (): Content => contents[useLang()]
