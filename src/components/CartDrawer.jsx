import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useCart } from '../hooks/useCart'
import { buildOrderLink } from '../lib/whatsapp'
import Price from './Price'
import OrderButton from './OrderButton'
import { imageChain, fallbackOnError } from '../lib/productImage'

export default function CartDrawer() {
  const { t, i18n } = useTranslation()
  const { items, total, isOpen, closeCart, setQty, removeItem } = useCart()
  // Drawer enters from the inline-end edge: right in English, left in Arabic.
  const offscreen = i18n.dir() === 'rtl' ? '-100%' : '100%'

  // Escape closes the drawer.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50"
            style={{ background: '#000000' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t('cart.title')}
            className="fixed end-0 top-0 z-50 flex h-full w-full max-w-md flex-col"
            style={{
              background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              color: '#ffffff',
            }}
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
          >
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.15)' }}
            >
              <h2 className="text-sm font-bold uppercase tracking-widest">{t('cart.title')}</h2>
              <button type="button" onClick={closeCart} aria-label={t('cart.close')} className="text-2xl leading-none hover:opacity-60" style={{ color: '#ffffff' }}>
                ×
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
                <p className="text-sm" style={{ color: '#ffffff' }}>
                  {t('cart.empty')}
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.map((item, i) => {
                  const chain = imageChain(item)
                  return (
                    <motion.div
                      key={item.id}
                      className="flex gap-4 py-4"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.15)' }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05, ease: 'easeOut' }}
                    >
                      <div
                        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg p-2"
                        style={{ background: 'var(--color-bg-light)' }}
                      >
                        <img src={chain[0]} data-fb="0" onError={fallbackOnError(chain)} alt={item.name} className="h-full w-auto object-contain" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <h3 className="font-en text-xs font-bold uppercase tracking-wider">{item.name}</h3>
                        <span className="mt-0.5 font-en text-sm font-bold" style={{ color: 'var(--color-accent)' }}>
                          <Price value={item.price} />
                        </span>
                        <div className="mt-auto flex items-center gap-3">
                          <div className="flex items-center rounded-full" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
                            <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label={t('cart.decrease')} className="px-2.5 py-1 hover:opacity-60">−</button>
                            <span className="min-w-6 text-center font-en text-sm">{item.qty}</span>
                            <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label={t('cart.increase')} className="px-2.5 py-1 hover:opacity-60">+</button>
                          </div>
                          <button type="button" onClick={() => removeItem(item.id)} className="text-xs underline" style={{ color: 'rgba(255,255,255,0.6)' }}>
                            {t('cart.remove')}
                          </button>
                        </div>
                      </div>
                      <Price value={(item.price ?? 0) * item.qty} className="shrink-0 whitespace-nowrap font-en text-sm font-semibold" />
                    </motion.div>
                  )
                })}
              </div>
            )}

            {items.length > 0 && (
              <div className="px-6 py-5" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wider">{t('cart.total')}</span>
                  <span className="text-lg font-bold" style={{ color: 'var(--color-accent)' }}>
                    <Price value={total} />
                  </span>
                </div>
                <OrderButton
                  href={buildOrderLink(items, total, t)}
                  className="block w-full rounded-full py-3.5 text-center text-sm font-bold uppercase tracking-wider transition-transform hover:scale-[1.02]"
                  style={{ background: 'var(--color-accent)', color: 'var(--color-primary)' }}
                >
                  {t('cart.order')}
                </OrderButton>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
