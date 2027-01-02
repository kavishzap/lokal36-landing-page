/**
 * Where messages from the page go. Fill in at least one. WhatsApp is used first.
 * whatsapp: digits only, with the country code, for example 23051234567
 */
export const CONTACT = {
  whatsapp: '',
  email: '',
}

/** '' until a number or an email is filled in. The page then says it cannot take messages yet. */
export const CONTACT_BY: 'whatsapp' | 'email' | '' = CONTACT.whatsapp ? 'whatsapp' : CONTACT.email ? 'email' : ''

/** Opens WhatsApp or the visitor's email with the message filled in. The visitor presses send. */
export function openMessage(text: string) {
  const body = encodeURIComponent(text)
  if (CONTACT_BY === 'whatsapp') window.open(`https://wa.me/${CONTACT.whatsapp}?text=${body}`, '_blank', 'noopener')
  if (CONTACT_BY === 'email') window.location.href = `mailto:${CONTACT.email}?subject=Lokal360&body=${body}`
}
