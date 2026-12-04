import { expect, test } from '@playwright/test';

test('navigates to a category page and back home', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'MEN', exact: true }).click();

  await expect(page).toHaveURL(/\/men$/);
  await expect(page.getByRole('heading', { name: 'Men' })).toBeVisible();

  await page.getByRole('link', { name: /back to home/i }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { name: 'JORDAN' })).toBeVisible();
});
