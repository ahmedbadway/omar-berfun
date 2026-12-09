# Project: ELO PERFUMES

> Project brief for this client. Fill what you know; leave the rest empty.
> Claude reads this after CLAUDE.md. Anything written here wins over CLAUDE.md for this project.
>
> Filled on 2026-12-09 from the code and page content only (audit, no client input yet).
> Every value below is what the site shows today; empty = not found in the repo.

---

## 👤 Client
- **Name (Arabic / English):** / ELO PERFUMES (brand name in `src/i18n/*.js` `hero.title` and the `<title>`; no Arabic brand name in the code)
- **Field:** perfume store (perfumes, all-over body sprays, vase diffusers, gift sets, skin care / tanning oil)
- **City:** Kuwait (country only: "We deliver across Kuwait" / "نوصل لجميع مناطق الكويت"; prices in KWD)
- **Years of experience:**
- **Target audience:**
- **What makes them different:**

---

## 📱 Contact & Social
- **WhatsApp (international, digits only, e.g. 201001234567):** (unknown; `whatsappNumber` in `src/data/Config.js` is empty, so order buttons show "not available yet")
- **Phone:**
- **Email:**
- **Instagram:**
- **TikTok:**
- **Facebook:**
- **Google Maps link / address:**
- **Old website:**

---

## 🎨 Brand
- **Logo:** none from the client yet. Navbar shows the text "ELO"; `public/image/logo.png` is a placeholder wordmark used for the favicon
- **Brand colors:** as coded today: gold accent `#c9a96e`, near-black `#0a0a0a`, warm off-white `#f8f6f3` (source: `src/index.css`; not confirmed as the client's official colors)
- **Vibe:** as built: dark, luxury, gold-on-black over a full-screen background video
- **Design direction:**
- **Motion level:** as built: medium (Motion page transitions, typewriter hero, card tilt)
- **Default language on first visit:** `en` for now (`defaultLanguage` in Config.js, `[PLACEHOLDER]`; client preference unknown)
- **Default theme on first visit:** dark (Ahmed: keep the original look). Light mode exists via the toggle; `defaultTheme` in Config.js can be `dark` / `light` / `system`
- **Fonts:** as coded: Cairo (Arabic) + Nunito (Latin), loaded from Google Fonts
- **Reference sites he likes:**
- **Things he does NOT want:**

> Fixed by CLAUDE.md for every site, no need to write here: Arabic + English, RTL, light + dark mode, client image system, auto WebP.

---

## 📄 Pages & Content
- **Pages:** Home, Shop (category tabs), Product (`/product/:id`), Cart; plus a slide-in cart drawer
- **Main CTA:** Order via WhatsApp (cart builds an Arabic order message to wa.me)
- **Contact method:** WhatsApp button
- **Services or products:** 30 products in `src/data/products.js`, prices in KWD:
  - Perfumes (13): Nishan, Selene, Gaia, Black, Aurora, Garnet, Topaz, Eros, Farhad (100ml), Michael Jackson, Red, Blue, Venus. Mostly 14 to 16 KWD; Red and Blue 9 KWD
  - All Over Spray (8): MF, Verde, Y40, Zoya, Sol, Garnet, Havana, Michael Jackson. 8 to 9 KWD
  - Vase Diffusers (4): Diffuser I to IV, no price
  - Gift Sets (2): Mini Perfume Set 30ml (12.5 KWD), All Over Mix Box (39 KWD)
  - Skin Care (1): Tanning Oil, no price
  - Summer Offers (2): All Over Spray Offer, Perfume Offers, no price
  - Several items are marked out of stock; stock and prices need client confirmation
- **Copy (text):** short UI copy exists in Arabic + English (`src/i18n/ar.js`, `en.js`); product names and scent notes are English only
- **Testimonials:**
- **Gallery / portfolio items:**

---

## 🖼️ Images & Media
- **Photos:** client image system: `public/image/product-<id>.png` (30 slots) + `logo` + `og-image`, Arabic guide in `public/image/README.md`. `product-spray-offer` and `product-perfume-offer` are gift-box placeholders until real photos arrive
- **Videos:** yes, full-screen background video `public/video/bg.mp4` (3.7 MB) on every page, original colours in both themes
- **Who uploads images later:**
- **Client's GitHub username (if he uploads):**

---

## 🚀 Delivery
- **Platform:** GitHub Pages (workflow exists, Vite `base: '/omar-berfun/'`)
- **Domain:** GitHub Pages link for now (no `CNAME`)
- **EmailJS:** no (not in the code)
- **Deadline:**

---

## 💬 Notes
- Repo name is `omar-berfun`, package name `elo-perfumes`. The client's personal name is not stated anywhere in the code; do not assume it is "Omar" until Ahmed confirms.
- E2E: `tests/e2e/Site.e2e.spec.js` (4 language/theme combos, 375px overflow, images, persistence, order button, drawer). Run `CHROME_PATH=/opt/pw-browsers/chromium npx playwright test --project=chromium --project="Mobile Chrome"` in cloud sessions.
- **Decision (Ahmed, 2026-12-09): keep the dark-mode video scrim as is (60%, transparent look). Do not darken it.** Known trade-off: over bright video frames, some gold text in dark mode (prices, product counts) drops below WCAG AA (worst ~2.7:1). Report it as an accepted decision in pre-delivery checks, not as a bug to fix.
- **Decision (Ahmed, 2026-12-09): light mode keeps the video exactly as in dark mode; only the cards go light** (product cards, category cards, cart drawer, via the `.theme-card` class in `src/index.css`). Page text, headings, navbar and the WhatsApp banner stay on the dark look in both themes. Do not invert or lighten the video.
