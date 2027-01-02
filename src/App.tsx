import { useLayoutEffect, useRef } from 'react'
import { mountCounter } from './counter/engine'
import { useLang } from './lang'

/** React only chooses the language. The page itself is drawn and moved by src/counter. */
export function App() {
  const { lang, t, setLang } = useLang()
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => mountCounter(root.current!, lang, t, () => setLang(lang === 'en' ? 'fr' : 'en')), [lang, t, setLang])
  return <div ref={root} />
}
