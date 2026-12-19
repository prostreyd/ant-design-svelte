import { expect, test, type Page } from '@playwright/test';

// ConfigProvider in a real browser (specs/config-provider.md): the wrapper has no box (C4), and what the components move
// to the body (popups, dialogs, drawers, the layers of messages and notifications) carries the direction and the palette
// of the provider (C5), also the layers made with no host, which read the outermost provider (C12). The `ConfigProviderLab`
// page (e2e/fixtures/ConfigProviderLab.svelte) takes the scene from the test.

type Scene = {
  props?: Record<string, unknown>;
  pageDark?: boolean;
  fields?: boolean;
  menu?: boolean;
  provider?: boolean;
  layout?: 'flex' | 'grid';
  tooltip?: boolean;
  modal?: boolean;
  drawer?: boolean;
};

type LabApi = {
  set(next: Scene): void;
  message(text: string): void;
  notification(title: string): void;
  confirm(title: string): void;
};

const show = (page: Page, scene: Scene) =>
  page.evaluate((next) => (window as unknown as { __configLab: LabApi }).__configLab.set(next), scene);

const call = (page: Page, method: 'message' | 'notification' | 'confirm', text: string) =>
  page.evaluate(([name, value]) => (window as unknown as { __configLab: LabApi }).__configLab[name as 'message'](value), [method, text]);

const boxes = (page: Page) =>
  page.evaluate(() =>
    ['a', 'b', 'anchor'].map((id) => {
      const r = document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect();
      return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
    })
  );

test.beforeEach(async ({ page }) => {
  await page.goto('/#config-provider');
});

test.describe('ConfigProvider: the wrapper (C4)', () => {
  test('C4: display contents; the items of a flex row and of a grid stand where they stand without the provider', async ({ page }) => {
    for (const layout of ['flex', 'grid'] as const) {
      await show(page, { provider: false, layout });
      const without = await boxes(page);
      await show(page, { provider: true, layout, props: { componentSize: 'large', theme: { algorithm: 'dark' } } });
      await expect(page.locator('.ads-config-provider')).toHaveCSS('display', 'contents');
      expect(await boxes(page)).toEqual(without);
    }
  });

  test('C4: direction reaches the markup inside the wrapper', async ({ page }) => {
    await show(page, { props: { direction: 'rtl' } });
    await expect(page.getByTestId('a')).toHaveCSS('direction', 'rtl');
  });
});

test.describe('ConfigProvider: what is moved to the body (C5)', () => {
  test('C5: the tooltip panel carries dir and the palette mark, and reads right to left', async ({ page }) => {
    await show(page, { props: { direction: 'rtl', theme: { algorithm: 'dark' } }, tooltip: true });
    const panel = page.locator('.ads-popup').filter({ has: page.locator('.ads-tooltip') });
    await expect(panel).toHaveAttribute('dir', 'rtl');
    await expect(panel).toHaveAttribute('data-ads-theme', 'dark');
    await expect(panel.locator('.ads-tooltip')).toHaveCSS('direction', 'rtl');
    expect(await panel.evaluate((element) => element.parentElement === document.body)).toBe(true);
  });

  test('C5: Modal and Drawer layers carry dir and the palette mark', async ({ page }) => {
    await show(page, { props: { direction: 'rtl', theme: { algorithm: 'dark' } }, modal: true, drawer: true });
    for (const selector of ['.ads-modal-root', '.ads-drawer-root']) {
      const root = page.locator(selector);
      await expect(root).toHaveAttribute('dir', 'rtl');
      await expect(root).toHaveAttribute('data-ads-theme', 'dark');
    }
  });

  test('C5: with no provider setting them, the moved elements get no dir and no mark', async ({ page }) => {
    await show(page, { props: { componentSize: 'small' }, tooltip: true, modal: true });
    for (const selector of ['.ads-modal-root', '.ads-popup']) {
      await expect(page.locator(selector).first()).not.toHaveAttribute('dir', /.*/);
      await expect(page.locator(selector).first()).not.toHaveAttribute('data-ads-theme', /.*/);
    }
  });

  test('C5: a change of the provider reaches an open popup', async ({ page }) => {
    await show(page, { props: { direction: 'rtl', theme: { algorithm: 'dark', token: { borderRadius: 3 } } }, tooltip: true });
    const panel = page.locator('.ads-popup');
    await expect(panel).toHaveAttribute('dir', 'rtl');
    await expect(panel).toHaveAttribute('data-ads-theme', 'dark');
    const radius = () => panel.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--ads-radius-md'));
    await expect.poll(radius).toBe('3px');
    const original = await panel.elementHandle();
    await show(page, { props: { direction: 'ltr' }, tooltip: true });
    await expect(panel).toHaveAttribute('dir', 'ltr');
    await expect(panel).not.toHaveAttribute('data-ads-theme', /.*/);
    await expect.poll(radius).toBe('');
    await show(page, { props: {}, tooltip: true });
    await expect(panel).not.toHaveAttribute('dir', /.*/);
    expect(await panel.evaluate((el, before) => el === before, original)).toBe(true);
  });
});

test.describe('ConfigProvider: static calls with no host (C12, Q9)', () => {
  test('C12: message, notification and modal.confirm take the settings of the outermost provider', async ({ page }) => {
    await show(page, { props: { direction: 'rtl', theme: { algorithm: 'dark' } } });
    await call(page, 'message', 'Saved');
    await call(page, 'notification', 'Done');
    await call(page, 'confirm', 'Delete?');
    for (const selector of ['.ads-message-list', '.ads-notification-layer', '.ads-modal-root']) {
      const layer = page.locator(selector).first();
      await expect(layer).toHaveAttribute('dir', 'rtl');
      await expect(layer).toHaveAttribute('data-ads-theme', 'dark');
    }
  });

  test('C12: with no provider mounted the layers get nothing', async ({ page }) => {
    await show(page, { provider: false });
    await call(page, 'message', 'Saved');
    const layer = page.locator('.ads-message-list').first();
    await expect(layer).toBeVisible();
    await expect(layer).not.toHaveAttribute('dir', /.*/);
  });
});

const color = (page: Page, testId: string, property: 'color' | 'background-color') =>
  page.getByTestId(testId).evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);

test.describe('ConfigProvider: the theme (C9)', () => {
  test('C9: colorPrimary colors a primary button and a derived token inside, not outside', async ({ page }) => {
    await show(page, { props: { theme: { token: { colorPrimary: '#00b96b' } } } });
    await expect(page.getByTestId('primary')).toHaveCSS('background-color', 'rgb(0, 185, 107)');
    await expect(page.getByTestId('derived')).toHaveCSS('color', 'rgb(0, 185, 107)');
    await expect(page.getByTestId('outside')).not.toHaveCSS('color', 'rgb(0, 185, 107)');
  });

  test('C9: algorithm dark makes a dark part on a light page, default a light part on a dark page', async ({ page }) => {
    await show(page, { props: { theme: { algorithm: 'dark' } } });
    const light = await color(page, 'outside', 'background-color');
    const dark = await color(page, 'derived', 'background-color');
    expect(dark).not.toBe(light);
    await show(page, { pageDark: true, props: { theme: { algorithm: 'default' } } });
    await expect(page.getByTestId('derived')).toHaveCSS('background-color', light);
    await expect(page.getByTestId('outside')).toHaveCSS('background-color', dark);
  });

  test('C9: a theme without algorithm keeps the palette of the page (inherit), also on a dark page', async ({ page }) => {
    await show(page, { pageDark: true, props: { theme: { token: { borderRadius: 2 } } } });
    expect(await color(page, 'derived', 'background-color')).toBe(await color(page, 'outside', 'background-color'));
    await expect(page.getByTestId('primary')).toHaveCSS('border-top-left-radius', '2px');
  });

  test('C5, C9: a popup carries the values of the theme', async ({ page }) => {
    await show(page, { props: { theme: { token: { colorPrimary: '#00b96b', borderRadius: 2 } } }, tooltip: true });
    const panel = page.locator('.ads-popup').first();
    await expect(panel).toHaveAttribute('data-ads-theme', 'inherit');
    expect(await panel.evaluate((element) => getComputedStyle(element).getPropertyValue('--ads-color-primary').trim())).toBe('#00b96b');
    expect(await panel.evaluate((element) => getComputedStyle(element).getPropertyValue('--ads-radius-md').trim())).toBe('2px');
  });
});

test.describe('ConfigProvider: disabled fields', () => {
  // A placeholder of the dark theme is bright on purpose (contrast); a disabled field greys it like its text.
  for (const pageDark of [false, true]) {
    test(`C8: the placeholder of a disabled Input, TextArea, Select and DatePicker is the disabled text color (${pageDark ? 'dark' : 'light'})`, async ({ page }) => {
      await show(page, { pageDark, fields: true, props: { componentDisabled: true } });
      const disabled = await page.evaluate(() => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--ads-color-text-disabled)';
        document.body.append(probe);
        const value = getComputedStyle(probe).color;
        probe.remove();
        return value;
      });
      const colors = await page.evaluate(() => [
        getComputedStyle(document.querySelector('input[placeholder="Name"]')!, '::placeholder').color,
        getComputedStyle(document.querySelector('textarea[placeholder="Note"]')!, '::placeholder').color,
        getComputedStyle(document.querySelector('.ads-select-placeholder')!).color,
        getComputedStyle(document.querySelector('input[placeholder="Day"]')!, '::placeholder').color
      ]);
      expect(colors).toEqual([disabled, disabled, disabled, disabled]);
    });
  }
});

test.describe('ConfigProvider: the language (C6)', () => {
  test('C6: Menu names its overflow item in the language of the provider', async ({ page }) => {
    await show(page, { menu: true, props: { locale: { menu: { more: 'Ещё' } } } });
    await expect(page.getByRole('menuitem', { name: 'Ещё' })).toBeVisible();
    await show(page, { menu: true });
    await expect(page.getByRole('menuitem', { name: 'More' })).toBeVisible();
  });
});
