import { motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { CONTACT } from '../contact'
import { useLang } from '../lang'
import { TRADES, useOrder } from '../order'
import { PLANS } from '../plans'

const open = Boolean(CONTACT.whatsapp || CONTACT.email)

export function Demo() {
  const { t } = useLang()
  const { trade, setTrade, plan, setPlan } = useOrder()
  const [need, setNeed] = useState(0)
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const read = (key: string) => String(data.get(key) ?? '').trim()
    if (!read('name') || !read('place')) return setError(t.demo.missing)
    if (!open) return setError(t.demo.setup)
    setError('')
    const text = [
      t.demo.message,
      `${t.demo.name}: ${read('name')}`,
      `${t.demo.place}: ${read('place')}`,
      read('phone') && `${t.demo.phone}: ${read('phone')}`,
      `${t.demo.type}: ${t.trades[trade]}`,
      plan && `${t.demo.plan}: ${PLANS.find((row) => row.id === plan)?.name}`,
      `${t.demo.first}: ${t.demo.options[need]}`,
    ]
      .filter(Boolean)
      .join('\n')
    if (CONTACT.whatsapp) window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    else window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Lokal360')}&body=${encodeURIComponent(text)}`
  }

  return (
    <section className="demo" id="demo">
      <div className="demo-grid">
        <div>
          <h2>{t.demo.title}</h2>
          <p>{t.demo.text}</p>
        </div>
        <motion.form
          noValidate
          onSubmit={submit}
          initial={{ y: 80, rotate: 3 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 80, damping: 14 }}
        >
          <label>
            {t.demo.name}
            <input name="name" autoComplete="name" />
          </label>
          <label>
            {t.demo.place}
            <input name="place" autoComplete="organization" />
          </label>
          <label>
            {t.demo.phone}
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <fieldset>
            <legend>{t.demo.type}</legend>
            {TRADES.map((name) => (
              <button key={name} type="button" aria-pressed={trade === name} onClick={() => setTrade(name)}>
                {t.trades[name]}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t.demo.plan}</legend>
            {PLANS.map((row) => (
              <button key={row.id} type="button" aria-pressed={plan === row.id} onClick={() => setPlan(plan === row.id ? '' : row.id)}>
                {row.name}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t.demo.needs}</legend>
            {t.demo.options.map((option, i) => (
              <button key={i} type="button" aria-pressed={need === i} onClick={() => setNeed(i)}>
                {option}
              </button>
            ))}
          </fieldset>
          <p className="error" role="alert">
            {error}
          </p>
          <button className="btn blue" type="submit">
            {CONTACT.whatsapp || !CONTACT.email ? t.demo.whatsapp : t.demo.email}
          </button>
        </motion.form>
      </div>
      <footer>
        <img src="/logo.png" alt="Lokal360" width="720" height="299" />
        <span>{t.demo.footer}</span>
        <span>© {new Date().getFullYear()} Lokal360</span>
      </footer>
    </section>
  )
}
