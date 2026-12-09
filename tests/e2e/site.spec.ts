import { expect, test, type Page } from '@playwright/test'

const ROUTES = [
  ['', 'Make Taiwan feel like home.'],
  ['#/arrive/checklist', 'Arrival Checklist'],
  ['#/arrive/mandarin', 'Mandarin Survival Kit'],
  ['#/live/transport', 'Getting Around Taiwan'],
  ['#/live/food', 'Taiwanese Food'],
  ['#/live/essentials', 'Everyday Essentials'],
  ['#/explore/culture', 'Understanding Taiwan'],
  ['#/explore/discover', 'Discover Taiwan'],
  ['#/digital-lifelines', 'Digital Lifelines'],
  ['#/my-compass', 'My Compass'],
  ['#/about', 'About this project'],
] as const

function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`))
  return errors
}

for (const [hash, heading] of ROUTES) {
  test(`loads ${hash || 'home'} from the sub-path without errors or horizontal overflow`, async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto(hash)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    await page.waitForLoadState('networkidle')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })
}

test('direct links survive a refresh', async ({ page }) => {
  await page.goto('#/live/food')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: 'Taiwanese Food' })).toBeVisible()
})

async function expectAllImagesLoaded(page: import('@playwright/test').Page, minimum: number) {
  const imgs = page.locator('main li img')
  await expect(imgs.first()).toBeVisible()
  // Scroll so lazy images load, then check every one decoded.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
  })
  await page.waitForLoadState('networkidle')
  expect(await imgs.count()).toBeGreaterThanOrEqual(minimum)
  const broken = await imgs.evaluateAll((els) => (els as HTMLImageElement[]).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src))
  expect(broken).toEqual([])
}

test('destination photos load under the sub-path', async ({ page }) => {
  await page.goto('#/explore/discover')
  await page.getByRole('button', { name: 'List', exact: true }).click()
  await expectAllImagesLoaded(page, 21)
})

test('dish photos load under the sub-path', async ({ page }) => {
  await page.goto('#/live/food')
  await expectAllImagesLoaded(page, 27)
})

test('culture and holiday photos load under the sub-path', async ({ page }) => {
  await page.goto('#/explore/culture')
  await expectAllImagesLoaded(page, 23)
})

test('store photos load under the sub-path', async ({ page }) => {
  await page.goto('#/live/essentials')
  await expectAllImagesLoaded(page, 13)
})

test('transport guide photos load for every mode', async ({ page }) => {
  await page.goto('#/live/transport')
  const modes = page.getByRole('group', { name: 'Transport modes' }).getByRole('button')
  await expect(modes).toHaveCount(8)
  const count = await modes.count()
  for (let i = 0; i < count; i++) {
    await modes.nth(i).click()
    const img = page.locator('#guide-panel article img').first()
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true)
  }
})

test('checklist progress persists across reloads', async ({ page }) => {
  await page.goto('#/arrive/checklist')
  // Users tap the visible circle (the checkbox's label); the native input is visually hidden.
  await page.locator('label[for^="task-check-"]').first().click()
  await expect(page.getByText(/^1 of \d+ tasks$/).first()).toBeVisible()
  await page.reload()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
  // Keyboard users toggle the focused checkbox with Space.
  await page.getByRole('checkbox').first().focus()
  await page.keyboard.press('Space')
  await expect(page.getByRole('checkbox').first()).not.toBeChecked()
})

test('navigation works on this viewport', async ({ page, isMobile }) => {
  await page.goto('')
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#mobile-nav').getByRole('link', { name: 'Digital Lifelines' }).click()
  } else {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Living' }).click()
    await page.getByRole('link', { name: 'Getting Around Taiwan' }).first().click()
    await expect(page.getByRole('heading', { level: 1, name: 'Getting Around Taiwan' })).toBeVisible()
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Digital Lifelines' }).click()
  }
  await expect(page.getByRole('heading', { level: 1, name: 'Digital Lifelines' })).toBeVisible()
})

test('global search opens with the keyboard and finds content', async ({ page }) => {
  await page.goto('')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('/')
  await page.getByRole('searchbox', { name: 'Search all content' }).fill('捷運')
  await page.getByRole('button', { name: /Where is the MRT station/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Mandarin Survival Kit' })).toBeVisible()
})

test('captures screenshots for the QA report', async ({ page }, info) => {
  const dir = process.env.SCREENSHOT_DIR
  test.skip(!dir, 'Set SCREENSHOT_DIR to capture screenshots')
  for (const [hash, heading] of ROUTES) {
    await page.goto(hash)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    await page.waitForLoadState('networkidle')
    const name = (hash.replace(/[#/]+/g, '-').replace(/^-|-$/g, '') || 'home') + `-${info.project.name}.png`
    await page.screenshot({ path: `${dir}/${name}`, fullPage: false })
  }
})
