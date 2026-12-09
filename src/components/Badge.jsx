// Small pill badge. variant: 'sale' (red) | 'out' (amber).
export default function Badge({ variant = 'sale', children, className = '' }) {
  const styles =
    variant === 'sale'
      ? { background: 'var(--sale)', color: 'var(--surface)' }
      : { background: 'var(--out-of-stock)', color: 'var(--on-accent)' }

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider font-en ${className}`}
      style={styles}
    >
      {children}
    </span>
  )
}
