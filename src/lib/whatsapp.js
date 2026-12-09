import { config } from '../data/Config'

// Digits only, so a pasted "+965 1234 5678" still works.
const number = String(config.whatsappNumber || '').replace(/\D/g, '')

const hasWhatsapp = number.length > 0

// Plain number for display: 14 → "14", 14.5 → "14.5".
export const formatAmount = (value) => (value ?? 0).toFixed(value % 1 === 0 ? 0 : 1)

// Returns a wa.me link, or null when no number is configured yet.
export const whatsappLink = (text = '') =>
  hasWhatsapp ? `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}` : null

// Builds the order message in the visitor's language. `t` is i18next's translate function.
export function buildOrderLink(items, total, t) {
  const currency = t('cart.currency')
  const lines = items
    .map((i) => `- ${i.name} x${i.qty}: ${formatAmount(i.price)} ${currency}`)
    .join('\n')
  const message = `${t('cart.orderGreeting')}\n${lines}\n${t('cart.total')}: ${formatAmount(total)} ${currency}`
  return whatsappLink(message)
}
