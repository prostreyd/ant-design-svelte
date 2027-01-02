import { expect, test, type Locator, type Page } from '@playwright/test';

// The Form in a real browser (specs/form.md): geometry, focus, generated content. jsdom has no layout, so the rules
// that depend on it are here: tests/Form.test.ts and tests/FormItem.test.ts hold the props, the state and the ARIA wiring.
// Heights, positions and generated content do not animate, so a rect read once is final; the colour of a message does
// (a fade of 0.1 s), so it is read with `toHaveCSS`, which retries.

test.beforeEach(async ({ page }) => {
  await page.goto('/#form');
  await expect(page.getByTestId('lab-basic')).toBeVisible();
});

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  if (!rect) throw new Error('the element has no box');
  return rect;
}

const item = (page: Page, name: string) => page.getByTestId(`item-${name}`);

const xsItem = (page: Page, name: string) => page.getByTestId(`xs-item-${name}`);

/** The box of an input (its border), not the native element inside it, which sits inside the padding. */
const field = (page: Page, testId: string) => page.getByTestId(testId).locator('xpath=ancestor::*[contains(@class,"ads-input")][1]');

async function validateCheck(page: Page) {
  await page.getByTestId('validate-check').click();
  await expect(page.getByTestId('item-check').locator('.ads-form-item-help-item')).toBeVisible();
}

test.describe('VAL-9: the layout does not move when a message comes and goes', () => {
  test('one line of message changes neither the item nor the position of the items around it', async ({ page }) => {
    const before = { user: await box(item(page, 'user')), check: await box(item(page, 'check')), last: await box(item(page, 'last')) };
    await validateCheck(page);
    const after = { user: await box(item(page, 'user')), check: await box(item(page, 'check')), last: await box(item(page, 'last')) };
    expect(after.user).toEqual(before.user);
    expect(after.check.height).toBe(before.check.height);
    expect(after.last.y).toBe(before.last.y);
  });

  test('frame by frame, while the message appears, the next item stays where it is', async ({ page }) => {
    const baseline = (await box(item(page, 'last'))).y;
    await page.evaluate(() => {
      const target = document.querySelector('[data-testid="item-last"]')!;
      const samples: number[] = [];
      (window as unknown as { __samples: number[] }).__samples = samples;
      const start = performance.now();
      const tick = () => {
        samples.push(target.getBoundingClientRect().y);
        if (performance.now() - start < 700) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    await page.getByTestId('validate-check').click();
    await page.waitForTimeout(800);
    const samples = await page.evaluate(() => (window as unknown as { __samples: number[] }).__samples);
    expect(samples.length).toBeGreaterThan(10);
    expect(Math.max(...samples.map((y) => Math.abs(y - baseline)))).toBeLessThanOrEqual(0.5);
    await expect(item(page, 'check').locator('.ads-form-item-help-item')).toBeVisible();
  });

  test('a message of two lines pushes the next item down by the extra line only, and it comes back', async ({ page }) => {
    const baseline = (await box(item(page, 'last'))).y;
    await page.getByTestId('long-message').click();
    await validateCheck(page);
    const lines = await item(page, 'check').locator('.ads-form-item-help-item').evaluate((element) => {
      const line = parseFloat(getComputedStyle(element).lineHeight);
      return Math.round(element.getBoundingClientRect().height / line);
    });
    expect(lines).toBeGreaterThanOrEqual(2);
    const pushed = (await box(item(page, 'last'))).y - baseline;
    // the first line lives in the margin of the item, so the growth is the lines after the first (and the 2px of min-height)
    expect(pushed).toBeGreaterThan(15);
    expect(pushed).toBeLessThan(lines * 22);
    expect((await box(item(page, 'user'))).y).toBeLessThan(baseline);
    await page.getByTestId('reset').click();
    await expect(item(page, 'check').locator('.ads-form-item-help-item')).toHaveCount(0);
    expect((await box(item(page, 'last'))).y).toBe(baseline);
  });

  test('the message sits under the control, in its column', async ({ page }) => {
    await validateCheck(page);
    const input = await box(field(page, 'input-check'));
    const message = await box(item(page, 'check').locator('.ads-form-item-help-item'));
    expect(message.y).toBeGreaterThanOrEqual(input.y + input.height - 1);
    expect(Math.abs(message.x - input.x)).toBeLessThanOrEqual(1);
  });
});

test.describe('layout', () => {
  test('wide screen: the label is left of the control, on one line', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    const label = await box(item(page, 'user').locator('label'));
    const input = await box(field(page, 'input-user'));
    expect(label.x + label.width).toBeLessThanOrEqual(input.x + 1);
    expect(Math.abs(label.y + label.height / 2 - (input.y + input.height / 2))).toBeLessThanOrEqual(2);
  });

  test('up to 575 px the label stacks above the control, from 576 px it does not', async ({ page }) => {
    await page.setViewportSize({ width: 575, height: 800 });
    const narrowLabel = await box(item(page, 'user').locator('label'));
    const narrowInput = await box(field(page, 'input-user'));
    expect(narrowLabel.y + narrowLabel.height).toBeLessThanOrEqual(narrowInput.y + 1);
    expect(Math.abs(narrowLabel.x - narrowInput.x)).toBeLessThanOrEqual(1);
    await page.setViewportSize({ width: 576, height: 800 });
    const label = await box(item(page, 'user').locator('label'));
    const input = await box(field(page, 'input-user'));
    expect(label.x + label.width).toBeLessThanOrEqual(input.x + 1);
  });

  test('ITEM-1: xs columns that share the row keep the label on the line and at the edge of its control', async ({ page }) => {
    for (const width of [320, 390, 575, 576]) {
      await page.setViewportSize({ width, height: 800 });
      const label = await box(xsItem(page, 'beside').locator('label'));
      const input = await box(field(page, 'xs-input-beside'));
      expect(Math.abs(label.y + label.height / 2 - (input.y + input.height / 2)), `the line at ${width} px`).toBeLessThanOrEqual(2);
      expect(Math.abs(input.x - (label.x + label.width)), `the gap at ${width} px`).toBeLessThanOrEqual(9);
    }
  });

  test('ITEM-1: xs columns of the whole row put the label above, at the start of its control', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    const label = await box(xsItem(page, 'above').locator('label'));
    const input = await box(field(page, 'xs-input-above'));
    expect(label.y + label.height).toBeLessThanOrEqual(input.y + 1);
    expect(Math.abs(label.x - input.x)).toBeLessThanOrEqual(1);
  });

  test('on a narrow screen the page does not scroll sideways', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('vertical layout: the label is above the control and starts where it starts', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    const label = await box(page.getByTestId('v-item-a').locator('label'));
    const input = await box(field(page, 'v-input-a'));
    expect(label.y + label.height).toBeLessThanOrEqual(input.y);
    expect(Math.abs(label.x - input.x)).toBeLessThanOrEqual(1);
    const a = await box(page.getByTestId('v-item-a'));
    const b = await box(page.getByTestId('v-item-b'));
    expect(b.y).toBeGreaterThan(a.y + a.height);
  });

  test('inline layout: the items stand in one line', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    const a = await box(page.getByTestId('i-item-a'));
    const b = await box(page.getByTestId('i-item-b'));
    expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1);
    expect(b.x).toBeGreaterThanOrEqual(a.x + a.width);
    const label = page.getByTestId('i-item-a').locator('label');
    const labelBox = await box(label);
    const input = await box(field(page, 'i-input-a'));
    expect(input.x).toBeGreaterThanOrEqual(labelBox.x + labelBox.width - 1);
    // the room after the text (the part of the label a colon would take) is there without a colon
    const room = await label.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return element.getBoundingClientRect().width - range.getBoundingClientRect().width;
    });
    expect(room).toBeGreaterThanOrEqual(8);
  });

  test('right to left: the label is on the right of the control', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    const label = await box(page.getByTestId('r-item-a').locator('label'));
    const input = await box(field(page, 'r-input-a'));
    expect(label.x).toBeGreaterThanOrEqual(input.x + input.width - 1);
  });

  test('the error message of a right-to-left form is under the control and starts at its right edge', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.getByTestId('r-input-a').fill('x');
    await page.getByTestId('r-input-a').fill('');
    const message = page.getByTestId('r-item-a').locator('.ads-form-item-help-item');
    await expect(message).toBeVisible();
    const input = await box(field(page, 'r-input-a'));
    const text = await box(message);
    expect(text.y).toBeGreaterThanOrEqual(input.y + input.height - 1);
    expect(Math.abs(text.x + text.width - (input.x + input.width))).toBeLessThanOrEqual(1);
  });
});

test.describe('a failed submit', () => {
  test('moves focus to the first invalid control far down the page and brings it into view', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 700 });
    const submit = page.getByTestId('tall-submit');
    await submit.scrollIntoViewIfNeeded();
    await submit.click();
    const target = page.getByTestId('tall-input-38');
    await expect(target).toBeFocused();
    const rect = await box(target);
    expect(rect.y).toBeGreaterThanOrEqual(0);
    expect(rect.y + rect.height).toBeLessThanOrEqual(700);
    await expect(page.getByTestId('tall-item-38').locator('.ads-form-item-help-item')).toHaveText('Field 38 is required');
  });
});

test('FORM-12: a reset button gives the fields their initial values, and a date that is being typed goes', async ({ page }) => {
  const input = (name: string) => page.locator(`#native-reset_${name}`);
  const values = () => Promise.all(['text', 'plain', 'day', 'empty'].map((name) => input(name).inputValue()));
  for (let round = 0; round < 2; round++) {
    await input('text').fill('typed');
    await input('plain').fill('typed');
    await input('day').fill('2026-02-20');
    await input('day').press('Enter');
    await input('empty').fill('2026-0');
    expect(await values()).toEqual(['typed', 'typed', '2026-02-20', '2026-0']);
    // Without leaving the field: a press on the button would drop the unfinished date before the reset does.
    if (round === 0) await page.getByTestId('native-reset').evaluate((button: HTMLButtonElement) => button.click());
    else await page.getByTestId('native-reset').click();
    await expect.poll(values).toEqual(['start', 'start', '2026-01-15', '']);
  }
});

test('STORE-9: scrollToField focuses a text editor written with an empty or a plain-text contenteditable', async ({ page }) => {
  await page.getByTestId('to-note').click();
  await expect(page.getByTestId('editable-note')).toBeFocused();
  await page.getByTestId('to-plain').click();
  await expect(page.getByTestId('editable-plain')).toBeFocused();
});

test.describe('the status icons', () => {
  test('one icon per status, inside the box of the field, with a shape of its own', async ({ page }) => {
    const shapes: string[] = [];
    for (const status of ['success', 'warning', 'error', 'validating']) {
      const icon = page.getByTestId(`f-item-${status}`).locator('.ads-form-feedback');
      await expect(icon).toBeVisible();
      const frame = await box(field(page, `f-input-${status}`));
      const mark = await box(icon);
      expect(mark.x).toBeGreaterThanOrEqual(frame.x);
      expect(mark.x + mark.width).toBeLessThanOrEqual(frame.x + frame.width);
      expect(mark.y).toBeGreaterThanOrEqual(frame.y);
      expect(mark.y + mark.height).toBeLessThanOrEqual(frame.y + frame.height);
      shapes.push(await icon.locator('svg').innerHTML());
    }
    expect(new Set(shapes).size).toBe(4);
  });
});

test.describe('colours and generated content', () => {
  test('the error text is the danger text colour, the warning text the warning one, a neutral hint the secondary one', async ({ page }) => {
    // the accessible tokens are loaded by the lab: the danger text is #cf1322 and the warning text #874d00
    await page.getByTestId('input-user').fill('a');
    await page.getByTestId('input-user').fill('');
    await expect(item(page, 'user').locator('.ads-form-item-help-item')).toHaveCSS('color', 'rgb(207, 19, 34)');
    await expect(page.getByTestId('f-item-warning').locator('.ads-form-item-help-item')).toHaveCSS('color', 'rgb(135, 77, 0)');
    await expect(page.getByTestId('f-item-error').locator('.ads-form-item-help-item')).toHaveCSS('color', 'rgb(207, 19, 34)');
    await expect(page.getByTestId('f-item-success').locator('.ads-form-item-help-item')).toHaveCSS('color', 'rgb(102, 102, 102)');
  });

  test('the star and the colon are aria-hidden elements, so the accessible name of the control is the text only', async ({ page }) => {
    const label = item(page, 'user').locator('label');
    await expect(label.locator('.ads-form-item-mark')).toHaveText('*');
    await expect(label.locator('.ads-form-item-mark')).toHaveAttribute('aria-hidden', 'true');
    await expect(label.locator('.ads-form-item-colon')).toHaveText(':');
    await expect(label.locator('.ads-form-item-colon')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  });

  test('the star is drawn in the danger text colour', async ({ page }) => {
    await expect(item(page, 'user').locator('.ads-form-item-mark')).toHaveCSS('color', 'rgb(207, 19, 34)');
  });
});

test.describe('the tooltip of a label', () => {
  test('is reached with the keyboard and shows its text; the icon has a visible focus ring', async ({ page }) => {
    const icon = item(page, 'pass').getByRole('button', { name: 'More information' });
    await page.getByTestId('input-user').focus();
    await page.keyboard.press('Tab');
    await expect(icon).toBeFocused();
    await expect(page.getByRole('tooltip')).toContainText('Pick a strong password');
    await expect(icon).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('tooltip')).toHaveCount(0);
  });

  test('opens on hover', async ({ page }) => {
    await item(page, 'pass').getByRole('button', { name: 'More information' }).hover();
    await expect(page.getByRole('tooltip')).toContainText('Pick a strong password');
  });

  test('a click on the label focuses its control', async ({ page }) => {
    await item(page, 'user').locator('label').click();
    await expect(page.getByTestId('input-user')).toBeFocused();
  });
});

// Forms with more text than room (`/#form-tight`).
test.describe('long texts and narrow screens', () => {
  const open = async (page: Page, width: number, height = 800) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#form-tight');
    // The hash alone does not load the lab again.
    await page.reload();
    await expect(page.getByTestId('far')).toBeVisible();
  };
  const section = (page: Page, name: string) => page.getByTestId(name);

  for (const width of [320, 390, 768, 1440]) {
    test(`FORM-5, VAL-9: words without spaces stay inside the form at ${width} px`, async ({ page }) => {
      await open(page, width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      for (const layout of ['horizontal', 'vertical', 'inline']) {
        const frame = await box(section(page, `words-${layout}`));
        for (const part of ['.ads-form-item-label', '.ads-form-item-help-item', '.ads-form-item-extra']) {
          const inner = await box(section(page, `words-${layout}`).locator(part));
          expect(inner.x + inner.width, `${layout} ${part}`).toBeLessThanOrEqual(frame.x + frame.width + 0.5);
        }
      }
    });

    test(`FORM-5: a long label is cut and its marks and its field stay at ${width} px`, async ({ page }) => {
      await open(page, width);
      for (const layout of ['horizontal', 'inline']) {
        const root = section(page, `long-${layout}`);
        const text = root.locator('.ads-form-item-label-text');
        const label = await box(root.locator('.ads-form-item-label-box'));
        if (layout === 'horizontal' || width >= 400) await expect(text).toHaveCSS('text-overflow', 'ellipsis');
        for (const part of ['.ads-form-item-optional', '.ads-form-item-tooltip', '.ads-form-item-colon']) {
          const mark = await box(root.locator(part));
          expect(mark.width, `${layout} ${part}`).toBeGreaterThan(0);
          expect(mark.x + mark.width, `${layout} ${part}`).toBeLessThanOrEqual(label.x + label.width + 0.5);
        }
        expect((await box(root.locator('.ads-input').first())).width, layout).toBeGreaterThanOrEqual(80);
      }
      const star = section(page, 'star');
      expect((await box(star.locator('.ads-form-item-mark'))).width).toBeGreaterThan(0);
      const colon = await box(star.locator('.ads-form-item-colon'));
      const label = await box(star.locator('.ads-form-item-label-box'));
      expect(colon.x + colon.width).toBeLessThanOrEqual(label.x + label.width + 0.5);
    });

    test(`FORM-5: with labelWrap "(optional)" stays one word at ${width} px`, async ({ page }) => {
      await open(page, width);
      const lines = await section(page, 'wrap').locator('.ads-form-item-optional').evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
      });
      expect(lines).toBe(1);
      const text = await box(section(page, 'wrap').locator('.ads-form-item-label'));
      expect(text.width).toBeGreaterThan(60);
      if (width >= 576) {
        const right = await section(page, 'wrap').locator('.ads-form-item-label-text').evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return Math.max(...[...range.getClientRects()].map((rect) => rect.right));
        });
        expect((await box(section(page, 'wrap').locator('.ads-input').first())).x - right).toBeGreaterThanOrEqual(7);
      }
    });

    test(`FORM-5: the star stays on the line of a long word that wraps at ${width} px`, async ({ page }) => {
      await open(page, width);
      for (const label of await section(page, 'wrap-word').locator('label.ads-form-item-label').all()) {
        const [star, word] = await label.evaluate((element) => {
          const top = (selector: string) => {
            const range = document.createRange();
            range.selectNodeContents(element.querySelector(selector)!);
            return range.getClientRects()[0];
          };
          return [top('.ads-form-item-mark'), top('.ads-form-item-label-text')].map((rect) => rect.top + rect.height / 2);
        });
        expect(Math.abs(star - word)).toBeLessThanOrEqual(8);
      }
    });

    test(`ITEM-5: a long text as the icon of a tooltip is cut beside the label at ${width} px`, async ({ page }) => {
      await open(page, width);
      const root = section(page, 'icon');
      const column = await box(root.locator('.ads-form-item-label-box'));
      const icon = await box(root.locator('.ads-form-item-tooltip'));
      expect(icon.x + icon.width).toBeLessThanOrEqual(column.x + column.width + 0.5);
      const whole = await root.locator('.ads-form-item-label').evaluate((element) => {
        const text = element.querySelector('.ads-form-item-label-text') ?? element;
        return text.scrollWidth <= text.clientWidth + 1;
      });
      expect(whole).toBe(true);
    });
  }

  test('FORM-3: the lines of an inline form have room between them', async ({ page }) => {
    await open(page, 700);
    const boxes = await section(page, 'lines').locator('.ads-form-item').evaluateAll((items) =>
      items.map((element) => ({ top: element.getBoundingClientRect().top, bottom: element.getBoundingClientRect().bottom }))
    );
    const next = boxes.find((one) => one.top > boxes[0].top + 1);
    expect(next).toBeDefined();
    expect(next!.top - boxes[0].bottom).toBe(16);
  });

  test('FORM-3: the label of a vertical item in an inline form does not touch its control', async ({ page }) => {
    await open(page, 700);
    const root = section(page, 'mixed');
    const end = await root.locator('.ads-form-item-label').evaluate((element) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) if (walker.currentNode.textContent!.includes('Vertical')) range.selectNodeContents(walker.currentNode);
      return range.getBoundingClientRect().right;
    });
    expect((await box(root.locator('.ads-input').first())).x - end).toBeGreaterThanOrEqual(8);
  });

  test('FORM-11: the label stands on the line of its control in every size', async ({ page }) => {
    await open(page, 1000);
    for (const size of ['small', 'medium', 'large']) {
      for (const row of await section(page, `size-${size}`).locator('.ads-form-item').all()) {
        const label = await box(row.locator('label.ads-form-item-label'));
        const control = await box(row.locator('.ads-form-item-content > *').first());
        expect(Math.abs(label.y + label.height / 2 - control.y - control.height / 2), size).toBeLessThanOrEqual(1);
      }
    }
  });

  for (const width of [320, 390, 1000]) {
    test(`VAL-9: a message of one line moves nothing at ${width} px`, async ({ page }) => {
      await open(page, width);
      const offset = async () => (await box(page.getByTestId('shift-b'))).y - (await box(page.getByTestId('shift-a'))).y;
      const before = await offset();
      await page.getByTestId('shift-check').click();
      await expect(page.getByTestId('shift-a').locator('.ads-form-item-help-item')).toBeVisible();
      expect(await offset()).toBe(before);
      const message = await box(page.getByTestId('shift-a').locator('.ads-form-item-help'));
      const next = await box(page.getByTestId('shift-b'));
      expect(message.y + message.height).toBeLessThanOrEqual(next.y + 0.5);
    });
  }

  /** Leaves the message of two lines under the field, puts a good value in and gives the middle of the button below. */
  async function ready(page: Page, value: string) {
    const mail = page.getByTestId('press-mail');
    await mail.fill('a');
    await mail.press('Tab');
    await expect(page.getByTestId('press-item').locator('.ads-form-item-help-item')).toBeVisible();
    await mail.fill(value);
    return middle(page, 'press-send');
  }

  async function middle(page: Page, testId: string) {
    await page.getByTestId(testId).scrollIntoViewIfNeeded();
    const at = await box(page.getByTestId(testId));
    return [at.x + at.width / 2, at.y + at.height / 2] as const;
  }

  for (const width of [320, 1000]) {
    for (const hold of [0, 150]) {
      test(`VAL-1: a press of ${hold} ms on a button is a click, though the check on blur takes a message away, at ${width} px`, async ({ page }) => {
        await open(page, width);
        await page.mouse.move(...(await ready(page, 'a@b.co')));
        await page.mouse.down();
        await page.waitForTimeout(hold);
        await expect(page.getByTestId('press-item').locator('.ads-form-item-help-item')).toBeVisible();
        await page.mouse.up();
        await expect(page.getByTestId('press-item').locator('.ads-form-item-help-item')).toHaveCount(0);
        await expect(page.getByTestId('press-sent')).toHaveText('1');
      });
    }
  }

  test('VAL-1: a press on a button is a click, though the check on blur brings a message', async ({ page }) => {
    await open(page, 320);
    await page.getByTestId('press-mail').fill('a');
    await page.mouse.move(...(await middle(page, 'press-send')));
    await page.mouse.down();
    await page.waitForTimeout(150);
    await page.mouse.up();
    await expect(page.getByTestId('press-item').locator('.ads-form-item-help-item')).toBeVisible();
    await expect(page.getByTestId('press-sent')).toHaveText('1');
  });

  test('VAL-1: a press on a button is a click, though the control it takes the focus from gives its value then', async ({ page }) => {
    await open(page, 1000);
    const code = page.getByTestId('press-code');
    const message = page.getByTestId('press-code-item').locator('.ads-form-item-help-item');
    await code.fill('12');
    await code.press('Tab');
    await expect(message).toBeVisible();
    await code.fill('5678');
    await page.mouse.move(...(await middle(page, 'press-send')));
    await page.mouse.down();
    await page.waitForTimeout(150);
    await expect(message).toBeVisible();
    await page.mouse.up();
    await expect(message).toHaveCount(0);
    await expect(page.getByTestId('press-sent')).toHaveText('1');
  });

  test('VAL-1: a handler of the click finds the messages of the field that was left', async ({ page }) => {
    await open(page, 1000);
    await page.getByTestId('press-mail').fill('a');
    await page.getByTestId('press-next').click({ delay: 60 });
    await expect(page.getByTestId('press-found')).toHaveText('1');
  });

  test('VAL-1: a reset by the button that takes the focus leaves no message', async ({ page }) => {
    await open(page, 1000);
    await page.getByTestId('press-mail').fill('a');
    await page.getByTestId('press-reset').click();
    await page.waitForTimeout(200);
    await expect(page.getByTestId('press').locator('.ads-form-item-help-item')).toHaveCount(0);
  });

  test('ITEM-1: a wrapper alone in an item takes its width, everything else stays as it is', async ({ page }) => {
    await open(page, 1000);
    const width = async (testId: string) => Math.round((await box(page.getByTestId(testId))).width);
    const field = async (testId: string) =>
      Math.round((await box(page.getByTestId(testId).locator('xpath=ancestor::*[contains(@class,"ads-input")][1]'))).width);
    expect(await field('wrapped-bare')).toBe(600);
    expect(await field('wrapped-div')).toBe(600);
    expect(await width('wrapped-select')).toBe(600);
    expect(await width('wrapped-half')).toBe(300);
    expect(await field('wrapped-nested')).toBe(600);
    expect(await width('wrapped-own')).toBe(200);
    expect(await field('wrapped-beside')).toBe(560);
    expect(await width('wrapped-unit')).toBe(40);
    expect(await width('wrapped-button')).toBeLessThan(80);
    expect(await width('wrapped-space')).toBeLessThan(200);
    // Text and what stands in a wrapper without a box of its own stay on the line of the control.
    const height = async (testId: string) => (await box(page.getByTestId(testId).locator('.ads-form-item-content'))).height;
    for (const testId of ['wrapped-text', 'wrapped-own-text', 'wrapped-contents']) expect(await height(testId), testId).toBe(32);
    expect(await field('wrapped-by-text')).toBeGreaterThan(500);
    expect(await field('wrapped-by-text')).toBeLessThan(600);
  });

  for (const width of [500, 1000]) {
    test(`VAL-9: a long message of an inline item does not move what stands beside it at ${width} px`, async ({ page }) => {
      await open(page, width);
      // From the item with the message: the page scrolls to the field that is typed in.
      const place = async () => {
        const [from, to] = [await box(page.getByTestId('line-a')), await box(page.getByTestId('line-after'))];
        return { x: to.x - from.x, y: to.y - from.y };
      };
      const beside = await place();
      const control = (await box(page.getByTestId('line-a').locator('.ads-form-item-content'))).width;
      await page.getByTestId('line-a').locator('input').fill('x');
      await page.getByTestId('line-a').locator('input').fill('');
      const message = page.getByTestId('line-a').locator('.ads-form-item-help');
      await expect(message.locator('.ads-form-item-help-item')).toBeVisible();
      expect(await place()).toEqual(beside);
      expect((await box(message)).width).toBeCloseTo(control, 0);
    });
  }

  test('VAL-9: a small control of an inline form gives way to its message, up to 120 px', async ({ page }) => {
    await open(page, 1000);
    for (const testId of ['line-b', 'line-c']) {
      const row = page.getByTestId(testId);
      const width = async (part: string) => (await box(row.locator(part))).width;
      expect(await width('.ads-form-item-content')).toBe(44);
      await row.getByRole('switch').click();
      const message = row.locator('.ads-form-item-help-item');
      await expect(message).toBeVisible();
      const text = await message.evaluate((element) => {
        const probe = document.createElement('span');
        probe.style.cssText = 'position: absolute; white-space: nowrap';
        probe.textContent = element.textContent!.trim();
        element.append(probe);
        const { width } = probe.getBoundingClientRect();
        probe.remove();
        return width;
      });
      expect(text).toBeGreaterThan(44);
      expect(await width('.ads-form-item-help')).toBeCloseTo(Math.min(text, 120), 0);
    }
  });

  test('ITEM-8: a long `extra` of an inline item breaks and leaves its label whole', async ({ page }) => {
    await open(page, 1000);
    for (const [testId, name, lines] of [['hint-long', 'Name', 2], ['hint-word', 'Letters', 2], ['hint-short', 'News', 1]] as const) {
      const row = page.getByTestId(testId);
      const text = row.locator('.ads-form-item-label-text');
      await expect(text).toHaveText(name);
      expect(await text.evaluate((element) => element.scrollWidth - element.clientWidth), testId).toBeLessThanOrEqual(0);
      const hint = await box(row.locator('.ads-form-item-extra'));
      expect(Math.round(hint.width), testId).toBeLessThanOrEqual(240);
      expect(Math.round(hint.height / 24), testId).toBeGreaterThanOrEqual(lines);
      if (lines === 1) expect(hint.height).toBeLessThan(40);
    }
  });

  test('FORM-2: a failed submit goes to the first field that can be seen', async ({ page }) => {
    await open(page, 1000);
    await page.getByTestId('hidden-submit').click();
    await expect(page.getByTestId('hidden-seen')).toBeFocused();
  });

  for (const width of [390, 1000]) {
    test(`FORM-2: the field a failed submit goes to is shown with its label at ${width} px`, async ({ page }) => {
      await open(page, width, 700);
      await page.getByTestId('far-submit').click();
      const row = page.getByTestId('far-4');
      await expect(row.locator('input')).toBeFocused();
      const label = await box(row.locator('label'));
      // A scroll ends on a whole pixel, the label may start between two.
      expect(label.y).toBeGreaterThanOrEqual(-1);
      const message = await box(row.locator('.ads-form-item-help'));
      expect(message.y + message.height).toBeLessThanOrEqual(700);
    });
  }
});

test.describe('Revision S: the status reaches the fields by itself', () => {
  const ERROR = 'rgb(255, 77, 79)';

  test('S1, S7: an error that comes while typing in the middle keeps the caret, the focus, the text and the size', async ({ page }) => {
    const input = page.getByTestId('s-input');
    const border = field(page, 's-input');
    // The focus scrolls the page, so the places are read after it.
    await input.focus();
    await expect(input).toBeInViewport();
    const before = { field: await box(border), next: await box(page.getByTestId('s-item-city')) };
    await input.evaluate((element: HTMLInputElement) => element.setSelectionRange(3, 3));
    await page.keyboard.press('Backspace');
    await expect(border).toHaveClass(/ads-input-status-error/);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(border).toHaveCSS('border-top-color', ERROR);
    expect({ field: await box(border), next: await box(page.getByTestId('s-item-city')) }).toEqual(before);
    await expect(input).toBeFocused();
    // The next letter goes where the caret was, and takes the error away.
    await page.keyboard.type('X');
    await expect(input).toHaveValue('abXdef');
    await expect(border).not.toHaveClass(/ads-input-status-error/);
    await expect(border).not.toHaveCSS('border-top-color', ERROR);
    await page.keyboard.type('Y');
    await expect(input).toHaveValue('abXYdef');
  });

  test('S1, S4: a failed submit paints the Select, and not the field in its panel', async ({ page }) => {
    await page.getByTestId('s-submit').click();
    const select = page.getByTestId('s-item-city').locator('.ads-select');
    await expect(select).toHaveClass(/ads-select-status-error/);
    await page.getByTestId('s-item-city').getByRole('combobox').click();
    const inner = page.getByTestId('s-panel-input');
    await expect(inner).toBeVisible();
    await expect(inner).not.toHaveAttribute('aria-invalid');
    await expect(field(page, 's-panel-input')).not.toHaveCSS('border-top-color', ERROR);
    await page.getByRole('option', { name: 'Oslo' }).click();
    await expect(select).not.toHaveClass(/ads-select-status-error/);
  });
});
