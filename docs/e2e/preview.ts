import { expect, type Locator } from '@playwright/test';

/** Scroll first, since an offscreen preview may still be waiting for the reader. */
export async function activatePreview(preview: Locator) {
  await preview.scrollIntoViewIfNeeded();
  await expect(preview).toHaveAttribute('data-interactive', '');
  await expect(preview).not.toHaveAttribute('disabled', '');
  await expect(preview.locator('..').locator(':scope > .demo-loading')).toHaveCount(0);
}
