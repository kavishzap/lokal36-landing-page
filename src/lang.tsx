import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, fr, type Copy } from './content'
import { firstLang, keepLang, type Lang } from './langChoice'

export type { Lang }

const Context = createContext<{ lang: Lang; t: Copy; setLang: (lang: Lang) => void }>({ lang: 'en', t: en, setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(firstLang)
  useEffect(() => keepLang(lang), [lang])
  return <Context value={{ lang, t: lang === 'fr' ? fr : en, setLang }}>{children}</Context>
}

export const useLang = () => useContext(Context)
