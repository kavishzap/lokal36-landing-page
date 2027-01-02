import type { Lang } from './lang'

type Detail = Record<Lang, string>
const empty = (): Detail => ({ en: '', fr: '' })

/**
 * Facts about the company, used by the privacy policy and the terms.
 * While one is empty, the page shows a yellow gap in its place and a "Draft" line at the top. Fill in en and fr.
 * The email comes from contact.ts and the billing period from plans.ts.
 */
export const COMPANY = {
  /** Registered name. */
  company: empty(),
  /** Business registration number. */
  brn: empty(),
  address: empty(),
  /** Who hosts this website. */
  host: empty(),
  /** Who hosts Lokal360 itself, and in which countries. */
  hosts: empty(),
  /** How long demo requests are kept, for example { en: '12 months', fr: '12 mois' } */
  keepMessages: empty(),
  /** How long a customer's data is kept after they leave, for example { en: '90 days', fr: '90 jours' } */
  keepData: empty(),
  /** { en: 'include', fr: 'comprennent' } or { en: 'do not include', fr: 'ne comprennent pas' } */
  vat: empty(),
  payBy: empty(),
  /** Days before an unpaid account is paused, for example { en: '30 days', fr: '30 jours' } */
  lateAfter: empty(),
  warranty: empty(),
  /** For example { en: 'phone or WhatsApp', fr: 'téléphone ou WhatsApp' } */
  supportBy: empty(),
  supportHours: empty(),
  /** Notice to stop, for example { en: '30 days', fr: '30 jours' } */
  notice: empty(),
  refunds: empty(),
  /** Limit of responsibility. Agree this with a lawyer. */
  limit: empty(),
}

/** What each gap asks for while it is empty. */
export const GAPS: Record<keyof typeof COMPANY | 'email' | 'period', Detail> = {
  company: { en: 'Registered company name', fr: 'Nom légal de la société' },
  brn: { en: 'BRN', fr: 'BRN' },
  address: { en: 'Office address', fr: 'Adresse du bureau' },
  email: { en: 'Email address', fr: 'Adresse email' },
  host: { en: 'Hosting company', fr: 'Hébergeur' },
  hosts: { en: 'Hosting companies and countries', fr: 'Hébergeurs et pays' },
  keepMessages: { en: 'For example, 12 months', fr: 'Par exemple, 12 mois' },
  keepData: { en: 'For example, 90 days', fr: 'Par exemple, 90 jours' },
  period: { en: 'Monthly, yearly or once', fr: 'Par mois, par an ou une fois' },
  vat: { en: 'include or do not include', fr: 'comprennent ou non' },
  payBy: { en: 'Payment methods', fr: 'Moyens de paiement' },
  lateAfter: { en: 'Number of days', fr: 'Nombre de jours' },
  warranty: { en: 'Your hardware warranty', fr: 'Votre garantie matériel' },
  supportBy: { en: 'Phone, WhatsApp or email', fr: 'Téléphone, WhatsApp ou email' },
  supportHours: { en: 'Support days and hours', fr: 'Jours et heures d’assistance' },
  notice: { en: 'Notice period', fr: 'Délai de préavis' },
  refunds: { en: 'Your refund rule', fr: 'Votre règle de remboursement' },
  limit: { en: 'Limit, to agree with your lawyer', fr: 'Limite, à fixer avec votre avocat' },
}
