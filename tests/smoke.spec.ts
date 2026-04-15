import { test, expect } from '@playwright/test';

test('landing page loads and nav is present', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('nav-practice-form')).toBeVisible();
  await expect(page.getByTestId('nav-web-tables')).toBeVisible();
});
