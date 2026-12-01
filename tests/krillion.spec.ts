import { test, expect } from '@playwright/test';

test.describe('Krillion website', () => {
  test('home page loads with correct title', async ({ page }) => {
    await page.goto('https://krillion.io/');
    await expect(page).toHaveTitle(/Krillion/);
  });

  test('home page contains the Krillion branding', async ({ page }) => {
    await page.goto('https://krillion.io/');
    // The KRILLION label lives in the (closed) side menu, so check it is attached to the DOM
    await expect(page.getByText('KRILLION').first()).toBeAttached();
  });

  test('meta description is present', async ({ page }) => {
    await page.goto('https://krillion.io/');
    const desc = page.locator('meta[name="description"]');
    await expect(desc).toHaveAttribute('content', /Seven prompts a day/);
  });

  test('FAQ page is reachable', async ({ page }) => {
    await page.goto('https://krillion.io/faq');
    await expect(page).toHaveURL(/faq/);
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('archive page is reachable', async ({ page }) => {
    const response = await page.goto('https://krillion.io/archive');
    expect(response?.status()).toBeLessThan(400);
    await expect(page).toHaveURL(/archive/);
  });

  test('themed packs page is reachable', async ({ page }) => {
    const response = await page.goto('https://krillion.io/packs');
    expect(response?.status()).toBeLessThan(400);
  });
});
