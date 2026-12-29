import { useLang } from '../lang'

export function Nav() {
  const { lang, setLang, t } = useLang()
  return (
    <header className="nav" id="top">
      <a href="#top" aria-label="Lokal360">
        <img src="/logo.png" alt="Lokal360" width="720" height="299" />
      </a>
      <nav>
        <a href="#journey">{t.nav.journey}</a>
        <a href="#devices">{t.nav.devices}</a>
        <a href="#bill">{t.nav.bill}</a>
        <a href="#pricing">{t.nav.pricing}</a>
      </nav>
      <div className="langs" role="group" aria-label="Language">
        {(['en', 'fr'] as const).map((code) => (
          <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <a className="btn nav-demo" href="#demo">
        {t.nav.demo}
      </a>
    </header>
  )
}
