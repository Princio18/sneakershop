import { expect, test } from '@playwright/test';

test('shows the sneaker hero', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'JORDAN' })).toBeVisible();
  await expect(page.getByRole('button', { name: /play slideshow/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /show red jordan/i })).toBeVisible();
});

test('uses an accessible structure and optimized media', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('header > nav')).toBeVisible();
  await expect(page.locator('main#content')).toBeAttached();
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('audio')).toHaveAttribute('preload', 'none');
  await expect(page.locator('link[rel="preload"][href*="jordan1-blue-960.avif"]')).toHaveCount(1);

  const sources = await page
    .locator('[aria-roledescription="carousel"] picture source')
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('type')));

  expect(sources).toEqual(['image/avif', 'image/webp']);

  const navbarPosition = await page
    .locator('header > nav')
    .evaluate((node) => getComputedStyle(node).position);

  expect(navbarPosition).toBe('fixed');
});

test('shows the slide counter and progress ring after playback starts', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /play slideshow/i }).click();

  await expect(page.locator('p.sr-only[aria-live]')).toHaveText('Slide 1 of 4');

  const ring = page.locator('svg[class*="ring"] circle[class*="ringProgress"]');
  await expect(ring).toBeAttached();

  const ringState = await ring.evaluate((node) => ({
    duration: getComputedStyle(node).animationDuration,
    playState: getComputedStyle(node).animationPlayState,
  }));

  expect(ringState).toEqual({ duration: '8s', playState: 'running' });
});

test.describe('stripes', () => {
  test.use({ viewport: { width: 1178, height: 767 } });

  test('all share the same height', async ({ page }) => {
    await page.goto('/');

    const heights = await page
      .locator('main span[class*="stripe"]')
      .evaluateAll((stripes) => stripes.map((stripe) => stripe.getBoundingClientRect().height));

    expect(heights).toHaveLength(4);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1);
  });
});
