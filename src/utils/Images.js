// Image paths for the client image system.
// The client uploads originals to public/image/<slot>.<jpg|png|webp>;
// scripts/ConvertImages.mjs writes public/img/<slot>.webp and <slot>-800.webp at build.
const BASE = import.meta.env.BASE_URL

export const img = (slot) => `${BASE}img/${slot}.webp`
export const imgSm = (slot) => `${BASE}img/${slot}-800.webp`

// srcSet for slots shown at phone/card sizes.
export const imgSrcSet = (slot) => `${imgSm(slot)} 800w, ${img(slot)} 1920w`

// On-brand fallback art (not client images): one SVG per product category.
export const placeholder = (name) => `${BASE}assets/placeholders/${name}.svg`

export const video = (name) => `${BASE}video/${name}`
