import { useTranslation } from 'react-i18next'
import { formatAmount } from '../lib/whatsapp'

// Number + currency kept together in <bdi> so Arabic does not reorder them.
// A product with no price yet shows "price on request" instead of a dash.
export default function Price({ value, className = '', style }) {
  const { t } = useTranslation()
  if (value == null) {
    return (
      <span className={className} style={style}>
        {t('product.priceOnRequest')}
      </span>
    )
  }
  return (
    <bdi className={className} style={style}>
      {formatAmount(value)} {t('cart.currency')}
    </bdi>
  )
}
