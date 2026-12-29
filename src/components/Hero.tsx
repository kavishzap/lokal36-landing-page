import { motion } from 'motion/react'
import { useLang } from '../lang'
import { TRADES, useOrder } from '../order'
import { Till } from './Till'

export function Hero() {
  const { t, lang } = useLang()
  const { trade, setTrade } = useOrder()
  const shop = trade !== 'restaurant'
  const title = shop ? t.hero.titleShop : t.hero.title
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="trades" role="group" aria-label={t.trades.label}>
          <span>{t.trades.label}</span>
          {TRADES.map((name) => (
            <button key={name} type="button" aria-pressed={trade === name} onClick={() => setTrade(name)}>
              {trade === name && <motion.i layoutId="trade" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <b>{t.trades[name]}</b>
            </button>
          ))}
        </div>
        <h1 key={lang + shop}>
          {title.split(' ').map((word, i) => (
            <span className="word" key={i}>
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {word}
              </motion.span>{' '}
            </span>
          ))}
        </h1>
        <p>{shop ? t.hero.textShop : t.hero.text}</p>
        <div className="actions">
          <a className="btn mango" href="#demo">
            {t.hero.demo}
          </a>
          <a className="btn line" href="#journey">
            {shop ? t.hero.followShop : t.hero.follow}
          </a>
        </div>
      </div>
      <Till key={trade} />
    </section>
  )
}
