import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { salon } from '../src/salon.js'
import { copy } from '../src/copy.js'
import { messageFor } from '../src/contact.js'

const sizes = [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1440, 950],
]
for (const [width, height] of sizes) {
  test(`demo at ${width}px in English and Serbian Latin`, async ({ page, context }, info) => {
    await page.setViewportSize({ width, height })
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    const problems = []
    page.on('pageerror', (err) => problems.push(err.message))
    page.on('response', (r) => {
      if (r.status() >= 400) problems.push(r.url())
    })
    page.on('request', (r) => {
      if (!r.url().startsWith('http://127.0.0.1:4173/')) problems.push(r.url())
    })
    await page.goto('/')
    const modal = page.locator('dialog')
    const mobile = width < 761
    const cta = page.locator(mobile ? '.dock button' : '.hero-actions .primary')
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/)
    for (const lang of ['en', 'sr']) {
      const c = copy[lang]
      if (lang === 'sr') {
        await page.locator('[data-lang=sr]').click()
        await page.reload()
      }
      await page.evaluate(() => window.scrollTo(0, 0))
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'en' ? 'en' : 'sr-Latn')
      await expect(page.locator('h1')).toHaveText(salon.headline[lang].join(' '))
      await expect(cta).toBeVisible()
      await expect(cta).toHaveText(c.ask)
      await expect(page.locator('.dock')).toBeVisible({ visible: mobile })
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        )
      })
      await page.screenshot({ path: info.outputPath(lang + '.png'), fullPage: true })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      const overflow = await page
        .locator('button,header,section,footer,h1,h2,.treatment,nav,.bar')
        .evaluateAll((nodes) =>
          nodes
            .filter((n) => n.clientWidth && n.scrollWidth > n.clientWidth + 1)
            .map((n) => n.className),
        )
      expect(overflow).toEqual([])
      await expect(page.locator('a:not([href^="#"])')).toHaveClass('map-link')
      await expect(page.locator('dt')).toHaveText(salon.hours.map((h) => h.days[lang]))
      if (mobile) {
        await page.locator('.toggle').click()
        await expect(page.locator('nav a')).toHaveText(Object.values(c.sections))
        await page.keyboard.press('Escape')
        await expect(page.locator('nav')).toBeHidden()
      } else await expect(page.locator('nav a')).toHaveText(Object.values(c.sections))
      await cta.click()
      await expect(modal).toBeVisible()
      await expect(modal).toContainText(c.demoNote)
      const panel = await modal.boundingBox()
      expect(panel.width).toBeLessThan(width)
      expect(await modal.evaluate((n) => n.scrollWidth - n.clientWidth)).toBeLessThanOrEqual(1)
      for (const app of ['whatsapp', 'viber']) {
        const choice = modal.locator(`[data-select=${app}]`)
        await choice.click()
        await expect(choice).toHaveAttribute('aria-pressed', 'true')
        await expect(modal.locator('a')).toHaveCount(0)
      }
      await modal.locator('[data-copy]').click()
      await expect(modal.locator('[role=status]')).toHaveText(c.copied)
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(messageFor(salon, lang))
      await page.keyboard.press('Escape')
      await expect(cta).toBeFocused()
      for (const [i, item] of salon.services.entries()) {
        const row = page.locator('[data-service]').nth(i)
        await expect(row).toContainText(item.description[lang])
        await row.click()
        await expect(modal.locator('textarea')).toHaveValue(
          messageFor(salon, lang, 'service', item.name[lang]),
        )
        await modal.locator('[data-close]').click()
      }
      await page.locator('.looks button').first().click()
      for (const item of [...salon.gallery, salon.hero]) {
        await expect(modal.locator('h2')).toHaveText(item.name[lang])
        await expect(modal.locator('img')).toHaveAttribute('alt', item.alt[lang])
        await page.keyboard.press('ArrowRight')
      }
      await modal.locator('[data-inquire]').click()
      await expect(modal.locator('textarea')).toHaveValue(
        messageFor(salon, lang, 'look', salon.gallery[0].name[lang]),
      )
      await page.keyboard.press('Escape')
      await expect(modal).toBeHidden()
      for (const app of ['whatsapp', 'viber']) {
        await page.locator(`#contact [data-channel=${app}]`).click()
        await expect(modal.locator(`[data-select=${app}]`)).toHaveAttribute('aria-pressed', 'true')
        await page.keyboard.press('Escape')
      }
      await page.locator('[data-social]').click()
      await expect(modal).toContainText(c.instagramNote)
      await modal.locator('a').click()
      await expect(modal).toBeHidden()
      await expect(page).toHaveURL(/#gallery$/)
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      if (mobile) {
        const last = await page.locator('footer a').last().boundingBox()
        expect(last.y + last.height).toBeLessThan((await page.locator('.dock').boundingBox()).y)
      }
    }
    expect(problems).toEqual([])
  })
}
test('keyboard focus and automated accessibility checks', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip')).toBeFocused()
  await expect(page.locator('.skip')).toHaveCSS('outline-style', 'solid')
  for (const selector of [null, '.featured', '.quick button:first-child']) {
    if (selector) {
      await page.locator(selector).focus()
      await page.keyboard.press('Enter')
      await expect(page.locator('dialog')).toBeVisible()
    }
    const result = await new AxeBuilder({ page }).analyze()
    expect(result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
    if (selector) {
      await page.keyboard.press('Escape')
      await expect(page.locator(selector)).toBeFocused()
    }
  }
})

for (const [width, height] of sizes) {
  test(`sticky navigation and opt-in map at ${width}px`, async ({ page, context }) => {
    await page.setViewportSize({ width, height })
    // Keep the regression suite offline. Capture both real destinations before fulfilling locally.
    const requests = []
    await context.route('https://www.google.com/**', async (route) => {
      requests.push(new URL(route.request().url()))
      await route.fulfill({ contentType: 'text/html', body: '<main>Map fixture</main>' })
    })
    await page.goto('/')
    const mobile = width <= 760
    const header = page.locator('header')
    const toggle = header.locator('.toggle')
    const menu = header.locator('nav')
    const initialHeight = (await header.boundingBox()).height
    const frame = page.locator('.map iframe')
    for (const id of Object.keys(copy.en.sections)) {
      if (mobile) await toggle.click()
      await menu.locator(`a[href="#${id}"]`).click()
      await expect(page).toHaveURL(new RegExp('#' + id + '$'))
      if (mobile) await expect(menu).toBeHidden()
      const heading = page.locator(`#${id} h2`)
      await expect(heading).toBeInViewport({ ratio: 1 })
      await expect.poll(async () => (await header.boundingBox()).y).toBe(0)
      const bar = await header.boundingBox()
      expect((await heading.boundingBox()).y).toBeGreaterThanOrEqual(bar.height)
      await expect(header.locator('.brand')).toBeInViewport({ ratio: 1 })
      await expect(header.locator('.language')).toBeInViewport({ ratio: 1 })
      if (mobile) {
        await expect(toggle).toBeInViewport({ ratio: 1 })
        expect(bar.height).toBeLessThan(initialHeight)
      } else {
        await expect(menu).toBeInViewport({ ratio: 1 })
        expect(bar.height).toEqual(initialHeight)
      }
    }
    if (mobile) {
      await toggle.click()
      await expect(menu).toBeVisible()
      await toggle.click()
      await expect(menu).toBeHidden()
    }
    await header.locator('[data-lang=sr]').click()
    await expect(page.locator('#contact h2')).toHaveText(copy.sr.sections.contact)
    await expect(header).toBeInViewport({ ratio: 1 })
    const load = page.locator('[data-load-map]')
    await expect(load).toHaveText(copy.sr.loadMap)
    await expect(frame).toHaveCount(0)
    await load.scrollIntoViewIfNeeded()
    expect(requests).toHaveLength(0)
    await load.click()
    for (const [lang, locale] of [['sr', 'sr-Latn'], ['en', 'en']]) {
      if (lang === 'en') await header.locator('[data-lang=en]').click()
      const c = copy[lang]
      await expect(frame).toHaveAttribute('title', `${c.sampleLocation} · ${salon.address[lang]}, ${salon.city[lang]}`)
      await expect(page.locator('.map-info p')).toHaveText(c.sampleWarning.replace('{studio}', salon.brand.name))
      await expect.poll(() => requests.filter(u => u.searchParams.get('hl') === locale).length).toBe(1)
      const embed = requests.at(-1)
      expect(embed.pathname).toBe('/maps')
      expect(embed.searchParams.get('output')).toBe('embed')
      expect(embed.searchParams.get('q')).toBe(salon.map.query)
      expect(embed.searchParams.get('z')).toBe(String(salon.map.zoom))
      expect(embed.searchParams.has('key')).toBe(false)
      expect((await frame.boundingBox()).width).toBeLessThan(width)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await expect(page.locator('.map-link')).toHaveText(c.openMap)
      if (mobile) {
        const floating = page.locator('.dock button')
        await expect(floating).toBeInViewport({ ratio: 1 })
        await floating.click()
        await expect(page.locator('dialog')).toContainText(c.demoNote)
        await page.locator('[data-close]').click()
      }
    }
    const popup = page.waitForEvent('popup')
    await page.locator('.map-link').click()
    const external = await popup
    expect(new URL(external.url()).pathname).toBe('/maps/search/')
    expect(new URL(external.url()).searchParams.get('query')).toBe(salon.map.query)
    await external.close()
    await header.locator('.brand').click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    await expect.poll(async () => (await header.boundingBox()).height).toBe(initialHeight)
  })
}
