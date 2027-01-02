export type Lang = 'en' | 'fr'
const KEY = 'lokal360-lang'

/** The language chosen last time, or the one of the browser. Shared by every page of the site. */
export function firstLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // Storage can be blocked. The browser language is enough.
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function keepLang(lang: Lang) {
  document.documentElement.lang = lang
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // Not saved, the page still works.
  }
}
