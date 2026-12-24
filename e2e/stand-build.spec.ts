import { expect, test } from '@playwright/test';

// The stands are built once for a run (vite.stands.config.ts). Built for production, the library would keep silent about a wrong
// prop, and the tests would not see the errors that a developer sees.
test('the library takes the stands for a development build', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-stand-build', 'development');
});
