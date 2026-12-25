import { test, expect } from '@playwright/test'

// What the WordPress server used to do and the copy now does by itself.

test('search lists matching pages', async ({ page }) => {
  await page.goto('/search/?s=brain')
  await expect(page.locator('#ffc-results article').first()).toBeVisible()
  await expect(page.locator('#ffc-results article a').first()).toHaveAttribute('href', /^\.\.\//)
})

test('search says so when nothing matches', async ({ page }) => {
  await page.goto('/search/?s=zzqqxx')
  await expect(page.locator('#ffc-results')).toContainText('No Results Found')
})

test('an unknown address shows the site menu', async ({ page }) => {
  await page.goto('/404.html')
  await expect(page.locator('header a').first()).toBeVisible()
  await expect(page.locator('#ffc-standard-footer')).toHaveCount(1)
})

// The capture once wrote & as &amp; here, which dropped the "in honor of" choice.
test('the donation form keeps all of its options', async ({ page }) => {
  await page.goto('/donate/')
  const src = await page
    .locator('script', { hasText: 'givelively.org/widgets' })
    .first()
    .textContent()
  expect(src).toContain('&show_in_honor_of=true&')
  expect(src).not.toContain('&amp;')
})
