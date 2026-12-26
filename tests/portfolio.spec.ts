import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('portfolio renders and request simulator works', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Follow a request across its boundaries.' })).toBeVisible();
  await page.getByRole('button', { name: 'Send valid request' }).click();
  await expect(page.getByRole('status')).toContainText('201 Created', { timeout: 10000 });
  await page.getByRole('button', { name: 'Test invalid input' }).click();
  await expect(page.getByRole('status')).toContainText('400 Bad Request', { timeout: 10000 });
  await expect(page.getByRole('button', { name: /Domain/ })).toBeVisible();
  await page.getByRole('button', { name: /Domain/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: /Domain/ })).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('portfolio.png'), fullPage: true, animations: 'disabled' });
  expect(errors).toEqual([]);
});

test('accessibility audit', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  await testInfo.attach('axe-results', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
  expect(results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')).toEqual([]);
});
