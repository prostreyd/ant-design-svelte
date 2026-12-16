import { expect, test, type Page } from '@playwright/test';

// The fields take their height from the tokens of the controls (specs/input.md, "Height"), as a button does. The rows of
// fields are those of the phone lab, on a wide screen.

const SIZES = ['large', 'medium', 'small'] as const;
const TOKENS = { large: '--ads-control-height-lg', medium: '--ads-control-height', small: '--ads-control-height-sm' } as const;
const FIELDS = '.ads-input:not(.ads-input-multiline), .ads-select, .ads-picker';

async function open(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/#phone');
  await expect(page.getByTestId('heights-large')).toBeVisible();
}

const set = (page: Page, selector: string, heights: readonly [number, number, number]) =>
  page.addStyleTag({ content: `${selector} { ${SIZES.map((size, index) => `${TOKENS[size]}: ${heights[index]}px;`).join(' ')} }` });

const heights = (page: Page, size: string, selector: string) =>
  page
    .getByTestId(`heights-${size}`)
    .locator(selector)
    .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().height));

for (const [where, selector] of [['the page', ':root'], ['a part of the page', '[data-testid^="heights-"]']] as const) {
  test(`the height tokens set on ${where} give every field and its button their height`, async ({ page }) => {
    await open(page);
    const wanted = [48, 44, 28] as const;
    await set(page, selector, wanted);
    for (const [index, size] of SIZES.entries()) {
      expect(await heights(page, size, FIELDS), size).toEqual(Array(5).fill(wanted[index]));
      expect(await heights(page, size, '.ads-btn'), `${size}, the search button`).toEqual([wanted[index]]);
      // A text area of one line has at least 4 px above and below its text, so the small one is higher.
      expect(await heights(page, size, '.ads-input-multiline'), `${size}, the text area`).toEqual([size === 'small' ? 32 : wanted[index]]);
    }
  });
}

test('a range with a text between its ends, an underlined field and a field with texts are as high as the others', async ({ page }) => {
  await open(page);
  const found = () =>
    page
      .getByTestId('one-height')
      .locator(':scope > .ads-input, :scope > .ads-select, :scope > .ads-picker')
      .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().height));
  expect(await found()).toEqual(Array(8).fill(32));
  await page.setViewportSize({ width: 320, height: 900 });
  await expect.poll(found).toEqual(Array(8).fill(28));
});

// A minifier writes the line height with fewer digits: 1.57143. The padding then takes a little less, the height does not.
for (const [width, lines, wanted] of [[800, [1.57143, 1.5], [40, 32, 24]], [320, [1.53846, 1.46667], [36, 28, 24]]] as const) {
  test(`at ${width} px the height is whole with the rounded line heights of a minified style sheet`, async ({ page }) => {
    await open(page);
    await page.setViewportSize({ width, height: 900 });
    await page.addStyleTag({ content: `:root { --ads-input-line-height: ${lines[0]}; --ads-input-line-height-lg: ${lines[1]}; }` });
    for (const [index, size] of SIZES.entries()) expect(await heights(page, size, FIELDS), size).toEqual(Array(5).fill(wanted[index]));
  });
}

test('in a higher field the text stays in the middle', async ({ page }) => {
  await open(page);
  await set(page, ':root', [60, 60, 60]);
  for (const size of SIZES) {
    const shifts = await page.getByTestId(`heights-${size}`).evaluate((row) => {
      const middle = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return rect.top + rect.height / 2;
      };
      return [
        ['.ads-select-single', '.ads-select-item'],
        ['.ads-select-multiple', '.ads-select-tag'],
        ['.ads-input:not(.ads-input-multiline)', '.ads-input-input'],
        ['.ads-picker:not(.ads-picker-multiple)', 'input']
      ].map(([field, text]) => {
        const box = row.querySelector(field!)!;
        return Math.abs(middle(box) - middle(box.querySelector(text!)!));
      });
    });
    for (const shift of shifts) expect(shift, size).toBeLessThanOrEqual(0.5);
  }
});

test('a height smaller than the text does not cut the text', async ({ page }) => {
  await open(page);
  await set(page, ':root', [10, 10, 10]);
  // The line of the text and the two borders: 24 + 2 and 22 + 2; the tags are 32, 24 and 16 px high.
  expect(await heights(page, 'large', '.ads-input:not(.ads-input-multiline), .ads-select-single, .ads-picker:not(.ads-picker-multiple)')).toEqual([26, 26, 26]);
  expect(await heights(page, 'medium', '.ads-input:not(.ads-input-multiline), .ads-select-single, .ads-picker:not(.ads-picker-multiple)')).toEqual([24, 24, 24]);
  expect(await heights(page, 'large', '.ads-select-multiple')).toEqual([34]);
});
