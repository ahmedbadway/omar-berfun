import { createContext } from 'react'

// The cart context object lives apart from CartProvider so the provider file
// only exports components (keeps React Fast Refresh working in dev).
export const CartContext = createContext(null)
