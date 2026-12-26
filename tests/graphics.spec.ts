import { expect, test } from '@playwright/test';

test('the WebGL mail room renders and supports its HTML equivalent controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('WebGL')) errors.push(message.text());
  });
  await page.addInitScript(() => localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({ muted: true, reducedMotion: false, graphics: 'auto' })));
  await page.goto('/');
  await page.getByRole('button', { name: 'Start mission', exact: true }).first().click();
  await expect(page.getByText('3D MAIL ROOM', { exact: false })).toBeVisible();
  await expect(page.locator('canvas')).toBeVisible();
  await page.getByRole('button', { name: 'Show me how' }).click();
  await page.getByRole('button', { name: 'Inspect first message' }).click();
  await page.getByRole('button', { name: 'Inspect message 1', exact: false }).click();
  await expect(page.locator('.mail-inspector')).toBeFocused();
  await page.getByRole('button', { name: /Looks suspicious/ }).click();
  await expect(page.getByRole('heading', { name: 'Yes — this one is suspicious!' })).toBeVisible();
  expect(errors).toEqual([]);
});
