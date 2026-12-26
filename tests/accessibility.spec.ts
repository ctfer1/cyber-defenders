import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function audit(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    description: violation.description,
    nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
  }))).toEqual([]);
}

test('home base has no detectable WCAG AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({ muted: true, reducedMotion: true, graphics: '2d' })));
  await page.goto('/');
  await audit(page);
  await page.getByRole('tab', { name: /Badges & Skills/ }).click();
  await audit(page);
  await page.getByRole('tab', { name: /Coming Soon/ }).click();
  await audit(page);
});

test('settings and investigation controls have no detectable WCAG AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({ muted: true, reducedMotion: true, graphics: '2d' })));
  await page.goto('/');
  await page.getByRole('button', { name: 'Open settings' }).click();
  await audit(page);
  await page.getByRole('button', { name: 'Close settings' }).click();
  await page.getByRole('button', { name: /The Mystery Pop-up/ }).click();
  await page.getByRole('button', { name: 'Start mission', exact: true }).click();
  await page.getByRole('button', { name: 'Learn to investigate' }).click();
  await page.getByRole('button', { name: 'Examine the clues' }).click();
  await page.getByRole('button', { name: /Inspect the pop-up screen/ }).click();
  await audit(page);
  await page.getByRole('button', { name: /Inspect the history notebook/ }).click();
  await page.getByRole('button', { name: /Inspect the app blocks/ }).click();
  await page.getByRole('button', { name: 'Trace what happened' }).click();
  await audit(page);
  await page.getByRole('button', { name: /Prize pop-up page, 4:04/ }).click();
  await audit(page);
});

test('quiz answers have no detectable WCAG AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({ muted: true, reducedMotion: true, graphics: '2d' })));
  await page.goto('/');
  await page.getByRole('button', { name: /Defender Challenge/ }).click();
  await page.getByRole('button', { name: 'Start challenge', exact: true }).click();
  await page.getByRole('button', { name: 'Start question 1', exact: true }).click();
  await audit(page);
  await page.getByRole('button', { name: /Reply with only half/ }).click();
  await audit(page);
});

test('mail practice and retry feedback have no detectable WCAG AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({ muted: true, reducedMotion: true, graphics: '2d' })));
  await page.goto('/');
  await page.getByRole('button', { name: 'Start mission', exact: true }).first().click();
  await page.getByRole('button', { name: 'Show me how' }).click();
  await page.getByRole('button', { name: 'Inspect first message' }).click();
  await audit(page);
  await page.getByRole('button', { name: /Looks safe/ }).click();
  await audit(page);
});
