import { Check, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { useLang } from '../lang'
import { rs, useOrder } from '../order'
import { PLANS, PRICE_PERIOD } from '../plans'

export function Pricing() {
  const { t, lang } = useLang()
  const { trade, setTrade, plan, setPlan } = useOrder()
  const kind = trade === 'restaurant' ? 'restaurant' : 'shop'
  return (
    <section className="pricing" id="pricing">
      <div className="bill-head">
        <h2>{t.pricing.title}</h2>
        <div className="tabs" role="group" aria-label={t.trades.label}>
          <button type="button" aria-pressed={kind === 'restaurant'} onClick={() => setTrade('restaurant')}>
            {t.pricing.restaurant}
          </button>
          <button type="button" aria-pressed={kind === 'shop'} onClick={() => kind !== 'shop' && setTrade('shop')}>
            {t.pricing.shop}
          </button>
        </div>
      </div>
      <div className="plans">
        {PLANS.map((row, i) => {
          const copy = row.copy[lang]
          return (
            <motion.article
              key={row.id}
              className={`plan ${row.id}`}
              initial={{ y: 70, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 90, damping: 16 }}
            >
              <h3>{row.name}</h3>
              <p>{copy.pitch}</p>
              <p className="price">
                {rs(row.price)}
                {PRICE_PERIOD[lang] && <small>{PRICE_PERIOD[lang]}</small>}
              </p>
              <a className={`btn ${row.id === 'pro' ? 'mango' : 'blue'}`} href="#demo" onClick={() => setPlan(row.id)} aria-current={plan === row.id || undefined}>
                {t.pricing.choose} {row.name}
              </a>
              {copy.before && <p className="before">{copy.before}</p>}
              <ul>
                {copy.lines[kind].map((line) => (
                  <li key={line}>
                    <Check aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
              {copy.soon && (
                <div className="soon">
                  <p>
                    <Sparkles aria-hidden="true" />
                    <b>{copy.soon.title}</b>
                    <span>{t.pricing.soon}</span>
                  </p>
                  <p>{copy.soon.text}</p>
                </div>
              )}
            </motion.article>
          )
        })}
      </div>
      <p className="hardware">{t.pricing.hardware}</p>
    </section>
  )
}
