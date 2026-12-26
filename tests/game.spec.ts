import { expect, test } from '@playwright/test';

async function useQuiet2D(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    localStorage.setItem('cyber-defenders-settings-v1', JSON.stringify({
      muted: true,
      reducedMotion: true,
      graphics: '2d',
    }));
  });
}

test('a child can finish every activity, retry and keep badges after refresh', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await useQuiet2D(page);
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Small clues. Big defending.' })).toBeVisible();
  await page.getByRole('button', { name: 'Start mission', exact: true }).first().click();
  await page.getByRole('button', { name: 'Show me how' }).click();
  await page.getByRole('button', { name: 'Inspect first message' }).click();

  await page.getByRole('button', { name: /Looks safe/ }).click();
  await expect(page.getByRole('heading', { name: 'Good try — take another look!' })).toBeVisible();
  await page.getByRole('button', { name: 'Try again', exact: true }).click();

  const verdicts = ['suspicious', 'safe', 'safe', 'suspicious', 'suspicious', 'safe'];
  for (let index = 0; index < verdicts.length; index += 1) {
    const label = verdicts[index] === 'safe' ? /Looks safe/ : /Looks suspicious/;
    await page.getByRole('button', { name: label }).click();
    await expect(page.getByRole('heading', { name: new RegExp(`Yes — this one is ${verdicts[index]}`) })).toBeVisible();
    await page.getByRole('button', { name: index === 5 ? 'See lesson recap' : 'Next message', exact: true }).click();
  }
  await expect(page.getByRole('heading', { name: 'Mail Detective', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Collect badge & return to base' }).click();
  await page.getByRole('tab', { name: /Badges & Skills/ }).click();
  await expect(page.locator('.badge-item.is-earned')).toHaveCount(1);
  await page.getByRole('tab', { name: /Missions/ }).click();

  await page.getByRole('button', { name: 'Start mission', exact: true }).click();
  await page.getByRole('button', { name: 'Learn to investigate' }).click();
  await page.getByRole('button', { name: 'Examine the clues' }).click();
  await page.getByRole('button', { name: /Inspect the pop-up screen/ }).click();
  await page.getByRole('button', { name: /Inspect the history notebook/ }).click();
  await page.getByRole('button', { name: /Inspect the app blocks/ }).click();
  await expect(page.getByText('CLUE RECORDED')).toHaveCount(1);
  await page.getByRole('button', { name: 'Trace what happened' }).click();

  await page.getByRole('button', { name: /Prize pop-up page, 4:04/ }).click();
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await page.getByRole('button', { name: /Star Sketch game, 4:01/ }).click();
  await page.getByRole('button', { name: 'Trace the next stop', exact: true }).click();
  await page.getByRole('button', { name: /Free-coins advert, 4:03/ }).click();
  await page.getByRole('button', { name: 'Trace the next stop', exact: true }).click();
  await page.getByRole('button', { name: /Prize pop-up page, 4:04/ }).click();
  await page.getByRole('button', { name: 'Choose a safe response', exact: true }).click();
  await page.getByRole('button', { name: /Do not tap the pop-up.*trusted adult/ }).click();
  await page.getByRole('button', { name: 'See the result', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Clue Tracker', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Collect badge & return to base' }).click();
  await page.getByRole('tab', { name: /Badges & Skills/ }).click();
  await expect(page.locator('.badge-item.is-earned')).toHaveCount(2);
  await page.getByRole('tab', { name: /Missions/ }).click();

  await page.getByRole('button', { name: 'Start challenge', exact: true }).click();
  await page.getByRole('button', { name: 'Start question 1', exact: true }).click();
  await page.getByRole('button', { name: /Reply with only half/ }).click();
  await expect(page.getByText('Thanks for trying — here’s a clue.')).toBeVisible();
  await page.getByRole('button', { name: 'Try another answer', exact: true }).click();

  const answers = [
    /Do not reply.*trusted adult/,
    /HURRY.*Keep this a secret/,
    /Checks network traffic/,
    /Updates can fix weak spots/,
    /Do not tap.*trusted adult/,
  ];
  for (let index = 0; index < answers.length; index += 1) {
    await page.getByRole('button', { name: answers[index] }).click();
    await expect(page.getByRole('heading', { name: 'That’s the safest choice!' })).toBeVisible();
    await page.getByRole('button', { name: index === 4 ? 'See challenge recap' : 'Next question', exact: true }).click();
  }
  await expect(page.getByRole('heading', { name: 'Cyber Smart', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Collect badge & return to base' }).click();
  await page.getByRole('tab', { name: /Badges & Skills/ }).click();
  await expect(page.locator('.badge-item.is-earned')).toHaveCount(3);
  await expect(page.getByText('Nova Defender', { exact: true })).toBeVisible();

  await page.reload();
  await page.getByRole('tab', { name: /Badges & Skills/ }).click();
  await expect(page.locator('.badge-item.is-earned')).toHaveCount(3);
  await expect(page.getByText('100%', { exact: true })).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('cyber-defenders-progress-v1')!));
  expect(stored.completed).toEqual({ phish: true, popup: true, quiz: true });
  expect(errors).toEqual([]);
});

test('mobile layout, settings, keyboard controls and reset work', async ({ page }) => {
  await useQuiet2D(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasHorizontalOverflow).toBe(false);

  await page.getByRole('button', { name: 'Open settings' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: '2D mode', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '2D mode', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Close settings' }).click();

  await page.getByRole('button', { name: 'Start mission', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'A wobbly delivery!' })).toBeVisible();
  await page.getByRole('button', { name: 'Hint', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Bit’s hint', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Back to base' }).click();

  await page.getByRole('button', { name: 'Open settings' }).click();
  await page.getByRole('button', { name: 'Reset all progress' }).click();
  await page.getByRole('button', { name: 'Yes, reset progress' }).click();
  await expect(page.getByRole('heading', { name: 'Small clues. Big defending.' })).toBeVisible();
  const progress = await page.evaluate(() => JSON.parse(localStorage.getItem('cyber-defenders-progress-v1')!));
  expect(progress.badges).toEqual([]);
});
