import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-700.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import { COMPANY, GAPS } from '../company'
import { CONTACT } from '../contact'
import { ART, basketArt, fishArt, rs } from '../counter/art'
import { textures } from '../counter/objects'
import { play, soundButtons } from '../counter/sound'
import { firstLang, keepLang, type Lang } from '../langChoice'
import { EXTRA_USER, PLANS, PRICE_PERIOD } from '../plans'
import { en, fr, type PageCopy } from './content'
import './pages.css'

/** About, privacy and terms: three small pages drawn by this one file. data-page on <body> says which. */
type PageName = 'about' | 'privacy' | 'terms'
const page = document.body.dataset.page as PageName
const root = document.getElementById('root')!
const TRADES = { restaurant: ART.mine(), shop: ART.battery(), cold: fishArt, market: basketArt }
let lang: Lang = firstLang()
/** Parts already read, kept when the language changes. */
const read = new Set<number>()

/** Puts the facts in place of {{name}}. One that is not known yet becomes a yellow gap. */
function fill(html: string, t: PageCopy) {
  const known: Record<string, string> = {
    email: CONTACT.email && `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`,
    period: PRICE_PERIOD[lang],
    extra: rs(EXTRA_USER),
    starterUsers: String(PLANS[0].users),
    plans: `<table><thead><tr><th scope="col">${t.terms.table[0]}</th><th scope="col" class="n">${t.terms.table[1]}</th><th scope="col" class="n">${t.terms.table[2]}</th></tr></thead><tbody>${PLANS.map(
      (p) =>
        `<tr><th scope="row">${p.name}</th><td class="n">${rs(p.price)}${PRICE_PERIOD[lang] && ` ${PRICE_PERIOD[lang]}`}</td><td class="n">${p.users}</td></tr>`,
    ).join('')}</tbody></table>`,
  }
  return html.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
    const fact = known[name] || COMPANY[name as keyof typeof COMPANY]?.[lang]
    return fact || `<mark class="gap">${GAPS[name as keyof typeof GAPS][lang]}</mark>`
  })
}

function aboutPage(t: PageCopy) {
  const a = t.about
  const order = [
    ['3 Mine frite poulet', '825'],
    ['1 Jus passion', '120'],
  ]
  const copy = (name: 'white' | 'yellow' | 'pink') => {
    const cook = name === 'yellow'
    const lines = order.map(([dish, sum]) => `<span class="l"><span>${dish}</span><span>${cook ? '' : sum}</span></span>`).join('')
    const total = cook ? `<b>${a.toMake}</b>` : `<span>${a.total}</span><b>${rs(945)}</b>`
    return `<span class="sh ${name[0]}" style="--c:var(--${name})"><i class="paper"></i><button class="copy" type="button" data-copy="${name}" aria-pressed="${cook}" aria-label="${a[name].who}"><img src="/logo-blue.png" alt=""><strong>Table 7</strong>${lines}<span class="t">${total}</span><span class="f">${a[name].foot}</span></button></span>`
  }
  const trades = Object.entries(a.trades)
    .map(([id, [name, text]]) => `<li>${TRADES[id as keyof typeof TRADES]}<h3>${name}</h3><p>${text}</p></li>`)
    .join('')
  return `<section class="wrap three"><div><h2>${a.copies}</h2><p class="lead">${a.copiesText}</p><div aria-live="polite"><p id="copyFor">${a.yellow.who}</p><p id="copyText">${a.yellow.say}</p></div></div><div class="fan" data-on="y" role="group" aria-label="${a.group}">${copy('white')}${copy('yellow')}${copy('pink')}</div></section>
<section class="who"><div class="wrap"><h2>${a.who}</h2><ul class="trades">${trades}</ul></div></section>
<section class="home"><div class="wrap"><h2>${a.home}</h2><dl>${a.local.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}</dl></div></section>
<section class="plain"><div class="wrap"><h2>${a.know}</h2><ul>${a.facts.map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join('')}</ul><a class="btn" href="/#s-demo">${a.demo}</a></div></section>`
}

function legalPage(t: PageCopy, name: 'privacy' | 'terms') {
  const { short, parts } = t[name]
  const list = parts
    .map(
      (s) =>
        `<li><a href="#${s.id}"><span>${s.title}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13L9.5 19.5L21 5"/></svg></a></li>`,
    )
    .join('')
  return `<div class="wrap desk"><div class="slipBox"><nav class="slip" aria-label="${t.onPage}"><img src="/logo-blue.png" alt=""><p class="ttl">${t.nav[name]}</p><span class="stamp" aria-hidden="true">${t.read}</span><ol>${list}</ol><p class="sum"><span>${t.read}</span><b id="count"></b></p></nav></div>
<div class="sheets"><article class="sheet"><div class="short"><h2>${t.short}</h2><ul>${short.map((s) => `<li>${s}</li>`).join('')}</ul></div>${parts.map((s) => `<section id="${s.id}"><h2>${s.title}</h2>${s.body}</section>`).join('')}</article></div></div>`
}

/** The first count, when the page opens, is silent. */
let ticked = false
const all = <E extends HTMLElement = HTMLElement>(s: string) => [...root.querySelectorAll<E>(s)]

/** The receipt beside the sheet ticks each part as it is read. */
function tick() {
  const parts = all('.sheet section')
  if (!parts.length) return
  const before = read.size
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4
  let now = 0
  parts.forEach((s, i) => {
    const box = s.getBoundingClientRect()
    if (box.top < innerHeight * 0.42) now = i
    if (atEnd || box.bottom < innerHeight * 0.75) read.add(i)
  })
  if (atEnd) now = parts.length - 1
  all('.slip a').forEach((a, i) => {
    a.classList.toggle('done', read.has(i))
    if (i === now) a.setAttribute('aria-current', 'true')
    else a.removeAttribute('aria-current')
  })
  if (read.size > before && ticked) play(read.size === parts.length ? 'stamp' : 'write')
  ticked = true
  root.querySelector('#count')!.textContent = (lang === 'fr' ? fr : en).of(read.size, parts.length)
  root.querySelector('.slip')!.classList.toggle('all', read.size === parts.length)
}

function draw() {
  const t = lang === 'fr' ? fr : en
  const { title, lead } = t[page]
  keepLang(lang)
  document.title = `${t.nav[page]} | Lokal360`
  const main = fill(page === 'about' ? aboutPage(t) : legalPage(t, page), t)
  const gaps = main.split('class="gap"').length - 1
  const link = (name: PageName) => `<a href="/${name}.html"${name === page ? ' aria-current="page"' : ''}>${t.nav[name]}</a>`
  root.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter><filter id="bs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter></defs></svg>
${gaps ? `<div class="draft"><div class="wrap">${t.draft(gaps)}</div></div>` : ''}<header class="top"><div class="wrap bar"><a class="logo" href="/"><img src="/logo.png" alt="${t.nav.home}"></a><nav aria-label="${t.nav.label}"><a href="/#s-plans">${t.nav.prices}</a><a href="/#s-gear">${t.nav.hardware}</a>${link('about')}</nav><button class="snd" type="button" data-sound></button><button class="lang" type="button" lang="${lang === 'fr' ? 'en' : 'fr'}">${t.other}</button><a class="btn" href="/#s-demo">${t.nav.demo}</a></div>
<div class="wrap head"><h1>${title}</h1><p>${lead}</p></div></header>
<main>${main}</main>
<footer><div class="wrap"><img src="/logo.png" alt="Lokal360"><span>${t.foot}</span><nav aria-label="${t.more}">${link('about')}${link('privacy')}${link('terms')}</nav></div></footer>`

  soundButtons(root, t.soundOn, t.soundOff)
  for (const b of all('.copy')) {
    b.onclick = () => {
      play('paper')
      const name = b.dataset.copy as 'white' | 'yellow' | 'pink'
      for (const other of all('.copy')) other.setAttribute('aria-pressed', String(other === b))
      root.querySelector('#copyFor')!.textContent = t.about[name].who
      root.querySelector('#copyText')!.textContent = t.about[name].say
      root.querySelector<HTMLElement>('.fan')!.dataset.on = name[0]
    }
  }
  root.querySelector<HTMLElement>('.lang')!.onclick = () => {
    // stay at the same part of the page, although the other language is longer or shorter
    const spots = () => all('main section')
    const i = Math.max(
      0,
      spots().findLastIndex((s) => s.getBoundingClientRect().top < innerHeight / 2),
    )
    const before = scrollY ? spots()[i].getBoundingClientRect().top : 0
    lang = lang === 'fr' ? 'en' : 'fr'
    draw()
    if (before) scrollBy({ top: spots()[i].getBoundingClientRect().top - before, behavior: 'instant' })
    root.querySelector<HTMLElement>('.lang')!.focus({ preventScroll: true })
  }
  tick()
}

textures()
draw()
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
addEventListener('scroll', tick, { passive: true })
addEventListener('resize', tick)
