import { Check } from 'lucide-react'

/** A generic bank card. It carries no real bank or network brand. */
export function BankCard() {
  return (
    <div className="bank-card" aria-hidden="true">
      <span className="debit">DEBIT</span>
      <svg className="chip" viewBox="0 0 50 38">
        <rect width="50" height="38" rx="7" fill="#e8c874" />
        <path d="M0 13H16V25H0M50 13H34V25H50M16 0V38M34 0V38M16 19H34" fill="none" stroke="#a07f2c" strokeWidth="1.6" />
      </svg>
      <svg className="waves" viewBox="0 0 26 30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M3 10q4 5 0 10M9 6q7 9 0 18M15 2q11 13 0 26" />
      </svg>
      <p>•••• •••• •••• 7042</p>
      <div>
        <span>A. LEBON</span>
        <span>12/29</span>
      </div>
    </div>
  )
}

export function CardTerminal({ amount, label, paid }: { amount: string; label: string; paid: boolean }) {
  return (
    <div className="terminal">
      <div className={`terminal-screen${paid ? ' ok' : ''}`}>
        <b>{amount}</b>
        <span>
          {paid && <Check aria-hidden="true" />}
          {label}
        </span>
      </div>
      <div className="pad" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
        <i className="no" />
        <i className="fix" />
        <i className="yes" />
      </div>
    </div>
  )
}

export function MoneyPhone({ amount, name, label, paid }: { amount: string; name: string; label: string; paid: boolean }) {
  return (
    <div className="money-phone">
      <div className={paid ? 'ok' : ''}>
        <small>{name}</small>
        <i className="tick">{paid ? <Check aria-hidden="true" /> : <span />}</i>
        <b>{amount}</b>
        <small>{paid ? label : 'Lokal360'}</small>
      </div>
    </div>
  )
}
