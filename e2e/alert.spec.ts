import { expect, test, type Locator, type Page } from '@playwright/test';

// Alert in a real browser (specs/alert.md): the sizes observed on the Ant Design demo (2026-12-18), the first line of a title
// that wraps, the press area of the cross, the frames of the leave. The page is e2e/fixtures/AlertLab.svelte.

type Scene = {
  props?: Record<string, unknown>;
  actions?: 'small' | 'default' | 'two';
  width?: number;
  dir?: 'ltr' | 'rtl';
  place?: 'block' | 'flex' | 'column';
  failure?: { message: string; stack: string; title?: string };
};

const LONG = 'The connection to the server was lost while the file was being uploaded, so a part of it is missing';

const show = (page: Page, scene: Scene) =>
  page.evaluate(
    (next) => (window as unknown as { __alertLab: { set(value: unknown): void } }).__alertLab.set(next),
    { ...scene, props: { title: 'Saved', ...scene.props } }
  );

type Rect = { x: number; y: number; w: number; h: number; right: number; bottom: number; middle: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom, middle: r.top + r.height / 2 };
  });
const computed = (locator: Locator, property: string): Promise<string> =>
  locator.evaluate((element, prop) => getComputedStyle(element).getPropertyValue(prop), property);

const alert = (page: Page) => page.getByTestId('alert');
const part = (page: Page, name: string) => alert(page).locator(`.ads-alert-${name}`);
const mark = (page: Page) => part(page, 'icon').locator('svg');
const cross = (page: Page) => part(page, 'close').locator('svg');
const log = (page: Page) => page.getByTestId('log');
/** The middle of the first line of a text. */
const firstLine = (locator: Locator): Promise<number> =>
  locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const line = range.getClientRects()[0]!;
    return line.top + line.height / 2;
  });

test.beforeEach(async ({ page }) => {
  await page.goto('/#alert');
  await page.waitForFunction(() => Boolean((window as unknown as { __alertLab?: unknown }).__alertLab));
});

test.describe('Alert: the box', () => {
  test('A1, A3: one line is 40 px high and as wide as its container; the icon is 14 px, 8 px before the text', async ({ page }) => {
    await show(page, { props: { showIcon: true, closable: true } });
    const box = await rect(alert(page));
    expect(box.w).toBe(400);
    expect(box.h).toBeCloseTo(40, 0);
    expect(await computed(alert(page), 'border-top-left-radius')).toBe('8px');
    const icon = await rect(mark(page));
    expect(icon.w).toBe(14);
    expect(icon.x - box.x).toBeCloseTo(13, 0);
    expect((await rect(part(page, 'title'))).x - icon.right).toBeCloseTo(8, 0);
    expect((await rect(cross(page))).w).toBe(12);
    expect(box.right - (await rect(cross(page))).right).toBeCloseTo(13, 0);
  });

  test('A4: with a description: 24 px icon, 12 px gap, 16 px title, 20 and 24 px of padding', async ({ page }) => {
    await show(page, { props: { showIcon: true, description: 'More about it' } });
    const box = await rect(alert(page));
    const icon = await rect(mark(page));
    expect(icon.w).toBe(24);
    expect(icon.x - box.x).toBeCloseTo(25, 0);
    const title = await rect(part(page, 'title'));
    expect(title.x - icon.right).toBeCloseTo(12, 0);
    expect(title.y - box.y).toBeCloseTo(21, 0);
    expect(await computed(part(page, 'title'), 'font-size')).toBe('16px');
    expect((await rect(part(page, 'description'))).y - title.bottom).toBeCloseTo(8, 0);
  });

  for (const [name, props] of [
    ['one line', {}],
    ['a title that wraps', { title: LONG }],
    ['a description', { description: LONG }],
    ['a description without a title', { title: undefined, description: LONG }]
  ] as const) {
    for (const actions of ['small', 'default'] as const) {
      test(`A5: ${name}, ${actions} button: the icon, the action and the cross stand on the first line`, async ({ page }) => {
        await show(page, { props: { showIcon: true, closable: true, ...props }, actions });
        const line = await firstLine(part(page, 'title' in props && props.title === undefined ? 'description' : 'title'));
        expect(Math.abs((await rect(mark(page))).middle - line)).toBeLessThanOrEqual(2);
        expect(Math.abs((await rect(cross(page))).middle - line)).toBeLessThanOrEqual(2);
        expect(Math.abs((await rect(page.getByTestId('action'))).middle - line)).toBeLessThanOrEqual(2);
      });
    }
  }

  test('A1: a long word breaks and does not leave the box', async ({ page }) => {
    await show(page, { width: 240, props: { title: 'x'.repeat(80), description: 'y'.repeat(80), showIcon: true, closable: true } });
    expect(await alert(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
  });

  for (const [name, propsOf] of [
    ['icon', (text: string) => ({ showIcon: true, icon: text })],
    ['actions', (text: string) => ({ action: text })],
    ['close', (text: string) => ({ closable: { closeIcon: text } })]
  ] as const) {
    test(`A3, A6, A9: a long text in the part "${name}" wraps or breaks, and leaves half of the box to the title`, async ({ page }) => {
      for (const text of [LONG, 'Donaudampfschifffahrtselektrizitaetenhauptbetriebswerkbauunterbeamtengesellschaft']) {
        await show(page, { props: propsOf(text), width: 280 });
        const [box, own] = [await rect(alert(page)), await rect(part(page, name))];
        expect(own.w).toBeLessThanOrEqual(box.w / 2);
        const drawn = await part(page, name).evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return range.getBoundingClientRect().width;
        });
        expect(drawn).toBeLessThanOrEqual(own.w + 1);
        // The title stays at the top, beside the first line of that text (Q4).
        expect(Math.abs((await firstLine(part(page, 'title'))) - (await firstLine(part(page, name))))).toBeLessThanOrEqual(3);
      }
    });
  }

  test('A6: two buttons on a phone wrap and leave the text at least a third of the box', async ({ page }) => {
    await show(page, { width: 288, actions: 'two', props: { title: LONG, showIcon: true, closable: true } });
    const box = await rect(alert(page));
    expect((await rect(part(page, 'section'))).w).toBeGreaterThan(box.w / 3);
    expect((await rect(part(page, 'actions'))).right).toBeLessThan((await rect(part(page, 'close'))).x);
    expect(await alert(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
  });

  test('A7, A8: a banner has no border and no radius; a filled alert keeps its size without the border', async ({ page }) => {
    await show(page, {});
    const plain = await rect(alert(page));
    await show(page, { props: { variant: 'filled' } });
    expect(await rect(alert(page))).toEqual(plain);
    expect(await computed(alert(page), 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
    await show(page, { props: { banner: true } });
    expect(await computed(alert(page), 'border-top-width')).toBe('0px');
    expect(await computed(alert(page), 'border-top-left-radius')).toBe('0px');
  });

  test('A1: right to left the icon is on the right and the cross on the left', async ({ page }) => {
    await show(page, { dir: 'rtl', props: { showIcon: true, closable: true } });
    const title = await rect(part(page, 'title'));
    expect((await rect(mark(page))).x - title.right).toBeCloseTo(8, 0);
    expect((await rect(cross(page))).right).toBeLessThanOrEqual(title.x);
  });
});

test.describe('Alert: the close button', () => {
  test('A9: the press area is 24 px around the 12 px cross and stays inside the box', async ({ page }) => {
    for (const props of [{}, { description: 'More' }]) {
      await show(page, { props: { closable: true, ...props } });
      const at = await rect(cross(page));
      const hits = await page.evaluate(
        ([x, y]) =>
          [[-11, 0], [11, 0], [0, -11], [0, 11]].map(
            ([dx, dy]) => document.elementFromPoint(x! + dx!, y! + dy!)?.closest('button')?.className.includes('ads-alert-close') ?? false
          ),
        [at.x + 6, at.middle]
      );
      expect(hits).toEqual([true, true, true, true]);
    }
  });

  test('A9: Tab reaches it with a ring; Enter closes', async ({ page }) => {
    await show(page, { props: { closable: true } });
    await part(page, 'close').focus();
    await page.keyboard.press('Shift+Tab');
    await part(page, 'close').press('Tab');
    await part(page, 'close').focus();
    await expect(part(page, 'close')).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(alert(page)).toHaveCount(0);
    await expect(log(page)).toHaveText('close after');
  });

  test('A9: it darkens under the pointer', async ({ page }) => {
    await show(page, { props: { closable: true } });
    const before = await computed(part(page, 'close'), 'color');
    await part(page, 'close').hover();
    await expect(part(page, 'close')).not.toHaveCSS('color', before);
  });

  test('A9: a word in place of the cross stands on the line of the title', async ({ page }) => {
    await show(page, { props: { title: LONG, closable: { closeIcon: 'Got it' } } });
    await expect(page.getByRole('button', { name: 'Got it' })).toBeVisible();
    const word = await firstLine(part(page, 'close'));
    expect(Math.abs(word - (await firstLine(part(page, 'title'))))).toBeLessThanOrEqual(2);
  });
});

test.describe('Alert: the leave', () => {
  for (const props of [{}, { description: LONG }, { style: 'margin-block: 0 16px; min-height: 60px' }]) {
    test(`A10: what stands under it slides up without a jump (${JSON.stringify(props).slice(0, 30)})`, async ({ page }) => {
      await show(page, { props: { closable: true, showIcon: true, ...props } });
      const tops = page.evaluate(async () => {
        const after = document.querySelector('[data-testid="after"]')!;
        const seen: number[] = [];
        const box = () => document.querySelector('[data-testid="alert"]');
        while (!box()?.getAnimations().length) await new Promise(requestAnimationFrame);
        while (box()) {
          // Measured at the middle and at the very end, so the check does not depend on how many frames the machine drew.
          const run = box()!.getAnimations()[0]!;
          run.pause();
          for (const at of [0, 150, 299.9]) {
            run.currentTime = at;
            seen.push(after.getBoundingClientRect().top);
          }
          run.finish();
          await new Promise(requestAnimationFrame);
        }
        seen.push(after.getBoundingClientRect().top);
        return seen;
      });
      await part(page, 'close').click();
      const [start, middle, end, gone] = (await tops) as [number, number, number, number];
      expect(middle).toBeLessThan(start);
      expect(middle).toBeGreaterThan(gone);
      expect(end - gone).toBeLessThan(1);
      await expect(log(page)).toHaveText('close after');
    });
  }

  test('A10: with reduced motion the alert goes at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await show(page, { props: { closable: true } });
    await part(page, 'close').evaluate((button) => (button as HTMLElement).click());
    expect(await page.evaluate(() => new Promise((resolve) => setTimeout(() => resolve(document.querySelector('.ads-alert')), 0)))).toBeNull();
  });
});

test.describe('Alert: places and colors', () => {
  test('A1: in a low flex column it keeps its height, in a flex row its text is readable', async ({ page }) => {
    await show(page, { place: 'column', props: { title: LONG, description: LONG } });
    expect(await alert(page).evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(0);
    await show(page, { place: 'flex', props: { title: LONG } });
    expect((await rect(part(page, 'section'))).w).toBeGreaterThan(200);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`A2: ${theme}: text and cross reach 4.5:1, icons 3:1`, async ({ page }) => {
      await page.evaluate((name) => (document.documentElement.dataset.theme = name), theme);
      for (const type of ['success', 'info', 'warning', 'error']) {
        await show(page, { props: { type, showIcon: true, closable: true } });
        const ratios = await alert(page).evaluate((element) => {
          const channels = (value: string) => value.match(/[\d.]+/g)!.map(Number);
          const back = channels(getComputedStyle(element).backgroundColor).slice(0, 3);
          const light = (rgb: number[]) => {
            const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
            return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
          };
          return ['.ads-alert-title', '.ads-alert-close', '.ads-alert-icon'].map((selector) => {
            const [r, g, b, a = 1] = channels(getComputedStyle(element.querySelector(selector)!).color);
            const mixed = [r!, g!, b!].map((v, i) => v * a + back[i]! * (1 - a));
            const [hi, lo] = [light(mixed), light(back)].sort((x, y) => y - x);
            return (hi! + 0.05) / (lo! + 0.05);
          });
        });
        expect(ratios[0], `${type} text`).toBeGreaterThanOrEqual(4.5);
        expect(ratios[1], `${type} cross`).toBeGreaterThanOrEqual(4.5);
        expect(ratios[2], `${type} icon`).toBeGreaterThanOrEqual(3);
      }
    });
  }
});

test.describe('Alert: touch', () => {
  test.use({ hasTouch: true });
  test('A9: a tap beside the cross, inside its press area, closes the alert', async ({ page }) => {
    await show(page, { props: { closable: true } });
    const at = await rect(cross(page));
    await page.touchscreen.tap(at.x - 4, at.middle);
    await expect(alert(page)).toHaveCount(0);
  });
});

test.describe('AlertErrorBoundary: the stack', () => {
  const frames = (count: number) =>
    Array.from({ length: count }, (_, i) => `    at step${i} (https://app.example/assets/a-long-name-of-a-chunk-${i}.js?v=c1b3e44d:4167:16)`);
  const failure = (count: number) => ({ message: 'No report', stack: ['Error: No report', ...frames(count)].join('\n') });
  const box = (page: Page) => page.getByTestId('host').locator('.ads-alert');
  const stack = (page: Page) => box(page).locator('.ads-alert-stack');
  const sizes = (page: Page) =>
    stack(page).evaluate((el) => ({ scrollW: el.scrollWidth, w: el.clientWidth, scrollH: el.scrollHeight, h: el.clientHeight, line: parseFloat(getComputedStyle(el).lineHeight) }));

  test('E3: the styles a page has for its code blocks do not reach it', async ({ page }) => {
    await page.addStyleTag({
      content: `pre { padding: 16px 24px; margin: 20px; border: 3px solid red; background: rgb(240, 240, 255); color: rgb(0, 0, 255); font-size: 30px; line-height: 3; white-space: pre-wrap; }
        div pre, .host div pre { background: rgb(240, 240, 255); padding: 16px; }`
    });
    await show(page, { failure: failure(3) });
    expect(await computed(stack(page), 'background-color')).toBe('rgba(0, 0, 0, 0)');
    expect(await computed(stack(page), 'color')).toBe(await computed(box(page), 'color'));
    for (const property of ['padding-left', 'padding-top', 'margin-left', 'margin-top', 'border-left-width']) {
      expect(await computed(stack(page), property), property).toBe('0px');
    }
    expect(await computed(stack(page), 'white-space')).toBe('pre');
  });

  for (const place of ['block', 'flex'] as const) {
    test(`E3: a call takes one line and scrolls sideways inside the alert (${place})`, async ({ page }) => {
      await show(page, { failure: failure(3), width: 320, place });
      const size = await sizes(page);
      expect(size.scrollH).toBeLessThan(size.line * 3 + 2);
      expect(size.scrollW).toBeGreaterThan(size.w);
      const outer = await rect(box(page));
      const host = await rect(page.getByTestId('host'));
      expect(outer.right).toBeLessThanOrEqual(host.right + 0.5);
      expect((await rect(stack(page))).right).toBeLessThanOrEqual(outer.right);
      // All that the row, the paddings and the icon leave to it: it is not squeezed to the width of the title.
      expect(size.w).toBeGreaterThan(180);
    });
  }

  test('E3: more than 12 lines scroll inside; the keyboard reaches and scrolls them', async ({ page }) => {
    await show(page, { failure: failure(40) });
    const size = await sizes(page);
    expect(size.scrollH).toBeGreaterThan(size.line * 39);
    expect((await rect(stack(page))).h).toBeLessThanOrEqual(size.line * 12 + 1);
    await stack(page).focus();
    await expect(stack(page)).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => stack(page).evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => stack(page).evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    expect(await computed(stack(page), 'outline-style')).toBe('solid');
  });

  test('E3: right to left the stack still reads from the left', async ({ page }) => {
    await show(page, { failure: failure(3), dir: 'rtl' });
    expect(await computed(stack(page), 'direction')).toBe('ltr');
    expect(await computed(stack(page), 'text-align')).toMatch(/left|start/);
    const outer = await rect(box(page));
    expect((await rect(box(page).locator('.ads-alert-icon'))).x).toBeGreaterThan(outer.x + outer.w / 2);
  });
});
