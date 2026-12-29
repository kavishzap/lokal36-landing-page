import { useLang } from '../lang'

export function Questions() {
  const { t } = useLang()
  return (
    <section className="questions" id="questions">
      <h2>{t.questions.title}</h2>
      <div>
        {t.questions.items.map((item) => (
          <details key={item.q} name="questions">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
