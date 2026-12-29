import { motion } from 'motion/react'
import { useLang } from '../lang'

export function Bill() {
  const { t } = useLang()
  return (
    <section className="bill" id="bill">
      <div className="bill-head">
        <h2>{t.bill.title}</h2>
        <p>{t.bill.text}</p>
      </div>
      <div className="bill-slot" aria-hidden="true" />
      <div className="bill-clip">
        <motion.div
          className="bill-paper"
          initial={{ y: '-60%' }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.5, ease: (p) => Math.ceil(p * 22) / 22 }}
        >
          <div className="bill-groups">
            {t.bill.groups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="bill-total">
            <span>{t.bill.total}</span>
            <span>{t.bill.one}</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
