import { test, expect } from '@playwright/test'

const PAGES = ['', 'shop', 'product/selene', 'cart']
const COMBOS = [
  { lang: 'ar', theme: 'light' },
  { lang: 'ar', theme: 'dark' },
  { lang: 'en', theme: 'light' },
  { lang: 'en', theme: 'dark' },
]

// Start each test with a known language/theme and one item in the cart.
async function setup(page, { lang, theme }) {
  await page.addInitScript(
    ([l, t]) => {
      localStorage.setItem('elo-lang', l)
      localStorage.setItem('elo-theme', t)
      localStorage.setItem(
        'elo-cart',
        JSON.stringify([
          { id: 'selene', name: 'SELENE', image: 'product-selene', category: 'perfumes', price: 14.5, qty: 1, scents: [] },
        ])
      )
    },
    [lang, theme]
  )
}

for (const combo of COMBOS) {
  test.describe(`${combo.lang} / ${combo.theme}`, () => {
    for (const path of PAGES) {
      test(`/${path} loads clean`, async ({ page }) => {
        const errors = []
        page.on('pageerror', (e) => errors.push(e.message))
        page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
        await setup(page, combo)
        await page.goto(path, { waitUntil: 'networkidle' })

        const html = page.locator('html')
        await expect(html).toHaveAttribute('lang', combo.lang)
        await expect(html).toHaveAttribute('dir', combo.lang === 'ar' ? 'rtl' : 'ltr')
        await expect(html).toHaveAttribute('data-theme', combo.theme)
        expect(errors).toEqual([])
      })
    }

    test('no horizontal overflow at 375px', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 })
      await setup(page, combo)
      for (const path of PAGES) {
        await page.goto(path, { waitUntil: 'networkidle' })
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflow, `/${path}`).toBeLessThanOrEqual(0)
      }
    })
  })
}

test('every product image renders (photo or on-brand fallback)', async ({ page }) => {
  await page.goto('shop', { waitUntil: 'networkidle' })
  const tabs = page.locator('main button[type="button"]').filter({ hasNotText: '+' })
  const count = await tabs.count()
  expect(count).toBeGreaterThan(0)
  for (let i = 0; i < count; i++) {
    await tabs.nth(i).click()
    await page.waitForTimeout(400)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForLoadState('networkidle')
    const broken = await page.evaluate(() =>
      [...document.querySelectorAll('main img')].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src)
    )
    expect(broken).toEqual([])
  }
})

test('language and theme choices survive a reload', async ({ page }) => {
  await page.goto('', { waitUntil: 'networkidle' })
  const startTheme = await page.locator('html').getAttribute('data-theme')
  await page.getByRole('button', { name: /switch to (light|dark) mode/i }).click()
  await page.getByRole('button', { name: 'التبديل إلى العربية' }).click()
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', startTheme)
})

test('order button never links to a fake number', async ({ page }) => {
  await setup(page, { lang: 'en', theme: 'dark' })
  await page.goto('cart', { waitUntil: 'networkidle' })
  await expect(page.locator('a[href*="wa.me/96500000000"]')).toHaveCount(0)
  // With no number in Config the button is disabled; once a number is set it is a real wa.me link.
  const disabled = page.getByRole('button', { name: /not available yet/i })
  if ((await disabled.count()) > 0) await expect(disabled).toBeDisabled()
  else await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible()
})

test('cart drawer opens from the inline-end side and closes on Escape', async ({ page }) => {
  await setup(page, { lang: 'ar', theme: 'dark' })
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'افتح السلة' }).click()
  const drawer = page.getByRole('dialog')
  await expect(drawer).toBeVisible()
  const box = await drawer.boundingBox()
  expect(box.x).toBeLessThan(10) // RTL: the drawer sits on the left
  await page.keyboard.press('Escape')
  await expect(drawer).toHaveCount(0)
})
