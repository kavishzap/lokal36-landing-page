import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, fr, type Copy } from './content'

export type Lang = 'en' | 'fr'
const KEY = 'lokal360-lang'

function firstLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // Storage can be blocked. The browser language is enough.
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

const Context = createContext<{ lang: Lang; t: Copy; setLang: (lang: Lang) => void }>({ lang: 'en', t: en, setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(firstLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      // Not saved, the page still works.
    }
  }, [lang])
  return <Context value={{ lang, t: lang === 'fr' ? fr : en, setLang }}>{children}</Context>
}

export const useLang = () => useContext(Context)
