import { useTranslation } from 'react-i18next'

// WhatsApp order link. With no number configured it renders a clearly disabled
// button that says "not available yet" instead of a link to a wrong number.
export default function OrderButton({ href, children, className = '', style }) {
  const { t } = useTranslation()
  if (!href) {
    return (
      <button
        type="button"
        disabled
        className={`${className} cursor-not-allowed`}
        style={{ ...style, opacity: 0.55 }}
      >
        {t('cart.notAvailable')}
      </button>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children}
    </a>
  )
}
