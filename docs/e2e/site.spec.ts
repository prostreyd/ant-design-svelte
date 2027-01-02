// End-to-end tests of the built documentation site (see playwright.config.ts).
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Frame, type Locator, type Page } from '@playwright/test';
import { activatePreview } from './preview';
import { demos } from '../src/docs/data/button.ts';
import { demos as checkboxDemos } from '../src/docs/data/checkbox.ts';
import { demos as dropdownDemos } from '../src/docs/data/dropdown.ts';
import { demos as popconfirmDemos } from '../src/docs/data/popconfirm.ts';
import { demos as drawerDemos } from '../src/docs/data/drawer.ts';
import { demos as formDemos } from '../src/docs/data/form.ts';
import { demos as gridDemos } from '../src/docs/data/grid.ts';
import { demos as iconDemos } from '../src/docs/data/icon.ts';
import { demos as inputDemos } from '../src/docs/data/input.ts';
import { demos as menuDemos } from '../src/docs/data/menu.ts';
import { demos as messageDemos } from '../src/docs/data/message.ts';
import { demos as notificationDemos } from '../src/docs/data/notification.ts';
import { demos as paginationDemos } from '../src/docs/data/pagination.ts';
import { demos as modalDemos } from '../src/docs/data/modal.ts';
import { demos as radioDemos } from '../src/docs/data/radio.ts';
import { demos as selectDemos } from '../src/docs/data/select.ts';
import { demos as datePickerDemos } from '../src/docs/data/date-picker.ts';
import { demos as timePickerDemos } from '../src/docs/data/time-picker.ts';
import { demos as spaceDemos } from '../src/docs/data/space.ts';
import { demos as spinDemos } from '../src/docs/data/spin.ts';
import { demos as emptyDemos } from '../src/docs/data/empty.ts';
import { demos as treeDemos } from '../src/docs/data/tree.ts';
import { demos as tableDemos } from '../src/docs/data/table.ts';
import { demos as switchDemos } from '../src/docs/data/switch.ts';
import { demos as tooltipDemos } from '../src/docs/data/tooltip.ts';
import { demos as popoverDemos } from '../src/docs/data/popover.ts';
import { demos as typographyDemos } from '../src/docs/data/typography.ts';
import { demos as tagDemos } from '../src/docs/data/tag.ts';
import { demos as alertDemos } from '../src/docs/data/alert.ts';
import { demos as dividerDemos } from '../src/docs/data/divider.ts';
import { demos as configProviderDemos } from '../src/docs/data/config-provider.ts';
import { demos as badgeDemos } from '../src/docs/data/badge.ts';
import { demos as cardDemos } from '../src/docs/data/card.ts';
import { demos as tabsDemos } from '../src/docs/data/tabs.ts';
import { demos as skeletonDemos } from '../src/docs/data/skeleton.ts';
import { allPages, componentGroups, componentsIn, localize, type SitePath } from '../src/docs/pages.ts';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const LANGS = ['en', 'ru', 'zh'] as const;
type Lang = (typeof LANGS)[number];
const HTML_LANG: Record<Lang, string> = { en: 'en', ru: 'ru', zh: 'zh-CN' };

/** The URL of a page relative to the base URL, e.g. 'ru/docs/faq/'. */
const rel = (path: SitePath, lang: Lang = 'en') => localize(path, lang).slice(1);

/** Wait for the network to settle. In WebKit hydration can still be pending. */
async function visit(page: Page, url: string) {
  return page.goto(url, { waitUntil: 'networkidle' });
}

// Playwright waits for a control to be enabled before it scrolls a control into view.
// Visit each preview for interaction tests. Loading and first-view tests use visit directly.
async function open(page: Page, url: string) {
  const response = await visit(page, url);
  if (!/^(?:ru\/|zh\/)?components\/[^/]+\/$/.test(url)) return response;
  await expect(page.locator('#svelte-announcer')).toBeAttached();
  await page.evaluate(async () => {
    const top = scrollY;
    for (const preview of document.querySelectorAll('.demo-pre[disabled]')) {
      if (!preview.hasAttribute('disabled')) continue;
      preview.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    }
    window.scrollTo({ top, behavior: 'instant' });
  });
  await expect(page.locator('.demo-pre:not([data-interactive]), .demo-pre[disabled], .demo-loading')).toHaveCount(0);
  return response;
}

async function openInteractive(page: Page, url: string) {
  await open(page, url);
  await expect(page.locator('#svelte-announcer')).toBeAttached();
}

interface Violation {
  id: string;
  impact: string | null;
  targets: string[];
}

/** The part of the axe-core result that the tests read. */
interface AxeResult {
  violations: { id: string; impact?: string | null; nodes: { target: unknown[] }[] }[];
}

/**
 * Runs axe twice. All rules run on the whole page except `color-contrast`, which runs on the page without the
 * components of the library: they use Ant Design's own colours by default, which do not reach WCAG AA for text
 * (white on the primary fill is 4.10:1). Their contrast is covered by the contrast tests of the library, which load
 * tokens-accessible.css. The site's own texts, links and chrome are still checked for contrast.
 */
async function accessibilityViolations(page: Page): Promise<Violation[]> {
  // axe cannot exchange messages with an opaque origin. Audit the sandbox in its own context.
  const preview = page.frames().find(frame => frame.parentFrame() && frame.url().endsWith('/playground/frame.html'));
  const result = await auditDocument(page.mainFrame(), !preview);
  if (preview) result.push(...await auditDocument(preview, true));
  return result;
}

async function auditDocument(page: Frame, iframes: boolean): Promise<Violation[]> {
  if (!(await page.evaluate(() => 'axe' in window))) await page.addScriptTag({ content: axeSource });
  return page.evaluate(async (iframes) => {
    const axe = (window as unknown as {
      axe: {
        run: (context: Document | HTMLElement | { exclude: string[][] }, options?: object) => Promise<AxeResult>;
      };
    }).axe;
    const library = ['.ads-btn', '.ads-switch', '.ads-checkbox', '.ads-checkbox-group', '.ads-radio', '.ads-radio-button', '.ads-radio-group', '.ads-input', '.ads-input-search', '.ads-input-otp', '.ads-select', '.ads-popup', '.ads-menu', '.ads-spin', '.ads-form', '.ads-typography', '.ads-picker', '.ads-pagination', '.ads-empty', '.ads-tabs', '.ads-tag', '.ads-tag-checkable', '.ads-badge', '.ads-badge-ribbon-strip', '.ads-skeleton', '.ads-skeleton-shape', '.ads-card', '.ads-alert'];
    // Only violations in detail: nobody reads the list of what passed, and it takes time to make.
    const resultTypes = ['violations'];
    // Check the preview inside its own main landmark, independently of the outer page.
    const context = window === window.top ? document : document.body;
    const everything = await axe.run(context, { iframes, resultTypes, rules: { 'color-contrast': { enabled: false } } });
    const contrast = await axe.run(
      { exclude: library.map((selector) => [selector]) },
      { iframes, resultTypes, runOnly: { type: 'rule', values: ['color-contrast'] } }
    );
    return [...everything.violations, ...contrast.violations].map((v) => ({
      id: v.id,
      impact: v.impact ?? null,
      targets: v.nodes.slice(0, 3).map((n) => n.target.join(' '))
    }));
  }, iframes);
}

/**
 * The browser says this of a script that it loaded in advance and that waited a few seconds for its turn: on a busy machine also of one
 * the page needs. Whether each script is needed is checked in the build, without a clock (docs/scripts/preloads.mjs).
 */
const LATE_SCRIPT = /\/_app\/immutable\/\S+\.js was preloaded using link preload but not used within a few seconds/;

function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'warning' && LATE_SCRIPT.test(m.text())) return;
    if (m.type() === 'error' || m.type() === 'warning') problems.push(`console ${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`request failed: ${r.url()}`));
  return problems;
}

// The layout changes at several widths (wide, laptop, phone); each one is checked in both themes.
const VIEWPORTS = {
  wide: { width: 1440, height: 900 },
  laptop: { width: 1100, height: 800 },
  tablet: { width: 768, height: 1024 },
  phone: { width: 390, height: 844 }
};
type Theme = 'light' | 'dark';
type View = [size: keyof typeof VIEWPORTS, theme: Theme];

/** Gives an open page another width and theme (what the theme button does), and waits until the layout and the colours stand still. */
async function showAs(page: Page, [size, theme]: View) {
  await page.setViewportSize(VIEWPORTS[size]);
  await page.evaluate(async (name) => {
    const frame = () => new Promise((done) => requestAnimationFrame(done));
    document.documentElement.dataset.theme = name;
    await frame();
    await frame();
    // The colours are read when they have arrived: a transition goes to its end at once, a third of a second for each theme.
    for (const animation of document.getAnimations()) if (animation instanceof CSSTransition) animation.finish();
    await frame();
  }, theme);
}

/**
 * What every page holds at any width: its language and theme, one heading, no accessibility violation, no scroll sideways, no error.
 * The page is opened in the first view, which `test.use` sets, and is turned into the others without another load: a load for each
 * view was a third of the time of all browser tests in CI (2026-12-26). The checks are soft, so a red view does not hide the next.
 */
async function expectSoundPage(page: Page, path: SitePath, lang: Lang, views: View[]) {
  const problems = collectProblems(page);
  // Scroll through lazy previews so axe can test keyboard access to their scrollable regions.
  await open(page, rel(path, lang));
  // SvelteKit adds this element when the page has come alive. "networkidle" comes before that in WebKit, and the checks then read
  // the page as the server sent it.
  await expect(page.locator('#svelte-announcer')).toBeAttached();
  await expect(page.locator('html')).toHaveAttribute('lang', HTML_LANG[lang]);
  await expect(page.locator('html')).toHaveAttribute('data-theme', views[0][1]);

  for (const view of views) {
    const name = view.join(', ');
    await test.step(name, async () => {
      await showAs(page, view);
      await expect.soft(page.locator('h1'), name).toHaveCount(1);
      expect.soft(await accessibilityViolations(page), name).toEqual([]);
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), name).toBeLessThanOrEqual(0);
    });
  }
  expect(problems).toEqual([]);
}

// Two loads for the six views. The phone has a load of its own, in the dark theme: what a page does only while it loads on a small
// screen or in the dark is seen there, and no style of a wider screen is left on it.
const LOADS: { name: string; views: View[] }[] = [
  { name: 'opened on a wide screen in the light theme', views: [['wide', 'light'], ['wide', 'dark'], ['laptop', 'dark'], ['laptop', 'light']] },
  { name: 'opened on a phone in the dark theme', views: [['phone', 'dark'], ['phone', 'light']] }
];

// The language is the outer loop for the parts of CI (`--shard` cuts the list in order): a wide screen takes longer than a phone,
// and every language has all the screens, so the parts are even.
for (const lang of LANGS) {
  for (const { name, views } of LOADS) {
    test.describe(`every page, ${name}`, () => {
      // Four views of a long page on a slow machine of CI.
      test.describe.configure({ timeout: 60_000 });
      test.use({ viewport: VIEWPORTS[views[0][0]], colorScheme: views[0][1] });

      for (const def of allPages) {
        test(`${localize(def.path, lang)} has no console errors, no accessibility violations and no overflow`, async ({ page }) => {
          await expectSoundPage(page, def.path, lang, views);
        });
      }
    });
  }
}

// A tablet has the menu of a phone and more room than it. One engine, one language and one theme, so that CI stays within its time.
// `@chromium` leaves a test out of the other engines (docs/playwright.config.ts). Not `test.skip`: a skipped test still counts for
// `--shard`, and one part of the CI got 178 of them while another had only slow ones.
test.describe('every page, tablet screen, light theme', { tag: '@chromium' }, () => {
  test.use({ colorScheme: 'light', viewport: VIEWPORTS.tablet });

  for (const def of allPages) {
    test(`${def.path} has no console errors, no accessibility violations and no overflow`, async ({ page }) => {
      await expectSoundPage(page, def.path, 'en', [['tablet', 'light']]);
    });
  }
});

test.describe('navigation', () => {
  test('docs and components have separate sidebars', async ({ page }) => {
    await open(page, 'docs/');
    const docsSide = page.getByRole('navigation', { name: 'Documentation sections' });
    await expect(docsSide.getByRole('menuitem', { name: 'Getting started' })).toBeVisible();
    await expect(docsSide.getByRole('menuitem', { name: 'Button' })).toHaveCount(0);

    await open(page, 'components/');
    const componentsSide = page.getByRole('navigation', { name: 'Components' });
    await expect(componentsSide.getByRole('menuitem', { name: /^Button/ })).toBeVisible();
    await expect(componentsSide.getByRole('menuitem', { name: 'Getting started' })).toHaveCount(0);
  });

  for (const lang of LANGS) {
    test(`the names of the components in the left menu are not translated (${lang})`, async ({ page }) => {
      await open(page, rel('/components/button/', lang));
      const side = page.getByRole('navigation', { name: /Components|Компоненты|组件/ });
      // Only the English name, in every language: no translated note next to it.
      await expect(side.getByRole('menuitem', { name: 'Button', exact: true })).toBeVisible();
      await expect(side.getByRole('menuitem', { name: 'Radio', exact: true })).toBeVisible();
      // A component that is not ready shows its name and the "soon" mark, but no translation.
      const planned = side.getByText('Table').first();
      await expect(planned).toBeVisible();
      for (const translated of ['Кнопка', 'Флажок', 'Радиокнопка', 'Выбор', '按钮', '多选框', '单选框', '选择器']) {
        await expect(side.getByText(translated)).toHaveCount(0);
      }
    });
  }

  test('the sidebar is the library Menu: Tab lands on the current page, the arrows move, Enter opens the page', async ({ page }) => {
    await open(page, 'components/button/');
    const side = page.getByRole('navigation', { name: 'Components' });
    const current = side.getByRole('menuitem', { name: 'Button', exact: true });
    await expect(current).toHaveAttribute('aria-current', 'page');
    // One tab stop for the whole menu: the current page holds it.
    await expect(side.locator('[tabindex="0"]')).toHaveCount(1);
    await expect(current).toHaveAttribute('tabindex', '0');
    await current.focus();
    await page.keyboard.press('ArrowDown');
    await expect(side.getByRole('menuitem', { name: 'Typography', exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/components\/typography\/$/);
    await expect(side.getByRole('menuitem', { name: 'Typography', exact: true })).toHaveAttribute('aria-current', 'page');
    await expect(current).not.toHaveAttribute('aria-current', 'page');
  });

  test('components that are not ready are listed but lead nowhere, and the ready ones are links', async ({ page }) => {
    await open(page, 'components/');
    const side = page.getByRole('navigation', { name: 'Components' });
    // From the list of the site: none may be planned (every component of the list is ready).
    for (const name of [...componentsIn('next'), ...componentsIn('later')]) {
      const item = side.getByRole('menuitem', { name: new RegExp(`^${name}\\b`) });
      await expect(item, name).toBeVisible();
      await expect(item, name).toHaveAttribute('aria-disabled', 'true');
      await expect(item, name).not.toHaveAttribute('href', /./);
    }
    for (const name of componentsIn('now')) {
      await expect(side.getByRole('menuitem', { name: new RegExp(`^${name}\\b`) }).first(), name).toHaveAttribute('href', /\/components\//);
    }
  });

  test('switching the language keeps it on every page and updates <html lang> without a reload', async ({ page }) => {
    await openInteractive(page, '');
    await page.getByRole('button', { name: /Language/ }).click();
    await page.getByRole('link', { name: 'Русский' }).click();
    await expect(page).toHaveURL(/\/ru\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');

    await page.getByRole('navigation', { name: 'Основная навигация' }).getByRole('link', { name: 'Документация' }).click();
    await expect(page).toHaveURL(/\/ru\/docs\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');

    await page.getByRole('button', { name: /Язык/ }).click();
    await page.getByRole('link', { name: '中文' }).click();
    await expect(page).toHaveURL(/\/zh\/docs\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  });

  test('copied links use the chosen language in a new tab and respect explicit language prefixes', async ({ page, context }) => {
    await openInteractive(page, 'components/');
    const copied = page.url();
    await page.locator('.langwrap button').click();
    await page.getByRole('link', { name: 'Русский' }).press('Enter');
    await expect(page).toHaveURL(/\/ru\/components\/$/);

    const next = await context.newPage();
    await openInteractive(next, copied);
    await expect(next).toHaveURL(/\/ru\/components\/$/);
    await expect(next.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(next.locator('h1')).toHaveText('Обзор компонентов');
    await openInteractive(next, 'components/button/?from=bookmark#examples');
    await expect(next).toHaveURL(/\/ru\/components\/button\/\?from=bookmark#examples$/);
    await expect(next.locator('#examples')).toHaveText('Примеры');
    await open(next, 'zh/docs/');
    await expect(next.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await open(next, 'docs/');
    await expect(next.locator('html')).toHaveAttribute('lang', 'ru');
    await openInteractive(next, '?from=bookmark#main');
    await expect(next).toHaveURL(/\/ru\/\?from=bookmark#main$/);
    await expect(next.locator('html')).toHaveAttribute('lang', 'ru');
    await next.locator('.langwrap button').click();
    await next.getByRole('link', { name: '中文' }).click();
    await expect(next.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await open(page, copied);
    await expect(page).toHaveURL(/\/zh\/components\/$/);
    await expect(page.locator('h1')).toHaveText('组件总览');
    await next.locator('.langwrap button').click();
    await next.getByRole('link', { name: 'English' }).click();
    await expect(next.locator('html')).toHaveAttribute('lang', 'en');
    await open(page, copied);
    await expect(page).toHaveURL(copied);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('switching language keeps the query and fragment even when storage is blocked', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    });
    await openInteractive(page, '?from=bookmark#main');
    await page.locator('.langwrap button').click();
    await page.getByRole('link', { name: '中文' }).click();
    await expect(page).toHaveURL(/\/zh\/\?from=bookmark#main$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    expect(errors).toEqual([]);
  });

  test('the theme toggle switches the theme and the choice survives a reload', async ({ page }) => {
    await open(page, '');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: 'Toggle theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('search: "/" focuses the field, the result opens with Enter', async ({ page }) => {
    await open(page, '');
    // The shortcut exists once the page has hydrated, and "networkidle" does not say when that is (WebKit is
    // slower to get there): press it again until it takes effect.
    await expect(async () => {
      await page.keyboard.press('/');
      await expect(page.getByRole('searchbox')).toBeFocused({ timeout: 500 });
    }).toPass();
    await page.keyboard.type('butt');
    await expect(page.getByRole('region', { name: 'Search' }).getByRole('link', { name: /Button/ })).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/components\/button\/$/);
  });

  test('search: the key of "/" focuses the field in a Cyrillic layout too, and a shortcut with Ctrl does not', async ({ page }) => {
    await open(page, 'ru/');
    const field = page.getByRole('searchbox');
    /** A press on the page with the focus nowhere; the layouts of a keyboard cannot be switched in a test. */
    const press = (init: { key: string; code: string; ctrlKey?: boolean; metaKey?: boolean; shiftKey?: boolean }) =>
      page.evaluate((options) => {
        (document.activeElement as HTMLElement | null)?.blur();
        return !document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...options }));
      }, init);
    // Retried until the page has hydrated. The Russian layout has a point on this key.
    await expect(async () => {
      expect(await press({ key: '.', code: 'Slash' })).toBe(true);
      await expect(field).toBeFocused({ timeout: 500 });
    }).toPass({ timeout: 10_000 });
    // The point of the Latin layout is another key; German types "/" with Shift and 7.
    for (const init of [{ key: '.', code: 'Period' }, { key: '/', code: 'Slash', ctrlKey: true }, { key: '/', code: 'Slash', metaKey: true }]) {
      expect(await press(init), JSON.stringify(init)).toBe(false);
      await expect(field).not.toBeFocused();
    }
    expect(await press({ key: '/', code: 'Digit7', shiftKey: true })).toBe(true);
    await expect(field).toBeFocused();
  });

  test('search: a query with no matches says so, Escape clears it', async ({ page }) => {
    await openInteractive(page, '');
    await page.getByRole('searchbox').fill('zzzz');
    await expect(page.getByText('Nothing found')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('searchbox')).toHaveValue('');
  });

  test('search: the list closes when the reader goes elsewhere, keeps the query and opens again from the field', async ({ page }) => {
    await open(page, '');
    const field = page.getByRole('searchbox');
    const list = page.locator('.sres');
    // The field answers once the page has hydrated.
    await expect(async () => {
      await field.fill('');
      await field.fill('butt');
      await expect(list).toBeVisible({ timeout: 500 });
    }).toPass();

    // A press on the list itself is not a press elsewhere.
    await list.click({ position: { x: 40, y: 3 } });
    await expect(list).toBeVisible();

    // A press on plain text, which takes no focus.
    await page.locator('.home-lead').click({ position: { x: 5, y: 5 } });
    await expect(list).toHaveCount(0);
    await expect(field).toHaveValue('butt');

    await field.click();
    await expect(list).toBeVisible();

    // The keyboard: from the field to the results the list stays, past them it closes.
    await page.keyboard.press('ArrowDown');
    await expect(list.getByRole('link').first()).toBeFocused();
    await expect(list).toBeVisible();
    await page.locator('.hdr .nav a').first().focus();
    await expect(list).toHaveCount(0);

    // The focus of the field opens it as well.
    await field.focus();
    await expect(list.getByRole('link', { name: /Button/ })).toBeVisible();
  });

  test('the skip link is the first tab stop and leads to the main content', async ({ page }) => {
    await open(page, 'docs/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('an unknown URL shows the 404 page in the language of the URL', async ({ page }) => {
    const response = await open(page, 'no-such-page/');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute('href', /\/$/);

    await open(page, 'ru/no-such-page/');
    await expect(page.getByRole('heading', { level: 1, name: 'Страница не найдена' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test('the on-page contents list links to the headings of the page', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 }); // narrower screens have no contents column
    await open(page, 'docs/getting-started/');
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await expect(toc.getByRole('link')).toHaveCount(await page.locator('.art h2[id]').count());
    await toc.getByRole('link', { name: 'Usage' }).click();
    await expect(page).toHaveURL(/#use$/);
  });
});

const EXAMPLES = [
  ['button', demos],
  ['typography', typographyDemos],
  ['icon', iconDemos],
  ['grid', gridDemos],
  ['space', spaceDemos],
  ['menu', menuDemos],
  ['dropdown', dropdownDemos],
  ['pagination', paginationDemos],
  ['input', inputDemos],
  ['checkbox', checkboxDemos],
  ['radio', radioDemos],
  ['switch', switchDemos],
  ['select', selectDemos],
  ['date-picker', datePickerDemos],
  ['time-picker', timePickerDemos],
  ['form', formDemos],
  ['table', tableDemos],
  ['empty', emptyDemos],
  ['tooltip', tooltipDemos],
  ['popconfirm', popconfirmDemos],
  ['popover', popoverDemos],
  ['tree', treeDemos],
  ['tag', tagDemos],
  ['alert', alertDemos],
  ['divider', dividerDemos],
  ['config-provider', configProviderDemos],
  ['badge', badgeDemos],
  ['skeleton', skeletonDemos],
  ['tabs', tabsDemos],
  ['card', cardDemos],
  ['spin', spinDemos],
  ['modal', modalDemos],
  ['drawer', drawerDemos],
  ['message', messageDemos],
  ['notification', notificationDemos]
] as const;

test.describe('the table of contents lists the examples', () => {
  // Narrower screens have no contents column.
  test.use({ viewport: VIEWPORTS.wide });

  const contents = (page: Page) => page.locator('nav.toc');
  const current = (page: Page) => contents(page).locator('a[aria-current="location"]');
  const topOf = (page: Page, id: string) => page.locator(`#${id}`).evaluate((element) => Math.round(element.getBoundingClientRect().top));
  /** Scrolls the page, without animation, until the element is `from` pixels under the top edge. */
  const scrollTo = (page: Page, id: string, from: number) =>
    page.locator(`#${id}`).evaluate((element, gap) => window.scrollBy({ top: element.getBoundingClientRect().top - gap, behavior: 'instant' }), from);

  test('every component page with examples is in the list of these tests', async () => {
    const paths = allPages.map((entry) => entry.path).filter((path) => path.startsWith('/components/') && path !== '/components/');
    expect(EXAMPLES.map(([slug]) => `/components/${slug}/`).sort()).toEqual(paths.sort());
  });

  for (const [slug, list] of EXAMPLES) {
    test(`${slug}: under "Examples" there is one link for each example, in the order of the page, in every language`, async ({ page }) => {
      // The Table page is the heaviest of the site (25 tables, one of 10 000 rows): three loads took WebKit over 30 s.
      test.slow(slug === 'table');
      for (const lang of LANGS) {
        await visit(page, rel(`/components/${slug}/`, lang));
        const links = contents(page).locator('li:has(> a[href="#examples"]) li a');
        await expect(links, lang).toHaveText(list.map((demo) => demo.title[lang]));
        expect(await links.evaluateAll((all) => all.map((link) => link.getAttribute('href'))), lang).toEqual(list.map((demo) => `#example-${demo.slug}`));
        // No other entry has entries of its own, and each link has exactly one block to go to.
        await expect(contents(page).locator('li li a'), lang).toHaveCount(list.length);
        for (const demo of list) await expect(page.locator(`#example-${demo.slug}`), `${lang} ${demo.slug}`).toHaveCount(1);
        // A long name wraps inside the column.
        expect(await contents(page).evaluate((nav) => nav.scrollWidth - nav.clientWidth), lang).toBeLessThanOrEqual(0);
      }
    });
  }

  test('a link of an example brings its block to the top and marks it, in the right column too', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/select/');
    // The first two examples stand side by side: this is the case where the position alone cannot tell them apart.
    expect(await topOf(page, `example-${selectDemos[1].slug}`)).toBe(await topOf(page, `example-${selectDemos[0].slug}`));
    for (const demo of [selectDemos[1], selectDemos[2], selectDemos[0], selectDemos[selectDemos.length - 1]]) {
      const id = `example-${demo.slug}`;
      await contents(page).locator(`a[href="#${id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect.poll(() => topOf(page, id), demo.slug).toBeLessThan(48);
      expect(await topOf(page, id), demo.slug).toBeGreaterThanOrEqual(0);
      await expect(current(page)).toHaveText(demo.title.en);
      await expect(current(page)).toHaveClass(/active/);
    }
    // The heading of the examples keeps the mark, although the first example is close under it.
    await contents(page).locator('a[href="#examples"]').click();
    await expect.poll(() => topOf(page, 'examples')).toBeLessThan(48);
    await expect(current(page)).toHaveText('Examples');
  });

  test('the mark follows the scrolling, and the last entry has it at the end of the page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/button/');
    await expect(current(page)).toHaveText('When to use');
    await scrollTo(page, 'examples', 60);
    await expect(current(page)).toHaveText('Examples');
    // The fourth example is the right one of the second row: by scrolling, the row is the left one.
    await scrollTo(page, `example-${demos[3].slug}`, 24);
    await expect(current(page)).toHaveText(demos[2].title.en);
    await scrollTo(page, 'api', 24);
    await expect(current(page)).toHaveText('API');
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(current(page)).toHaveText('Accessibility');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(current(page)).toHaveText('When to use');
  });

  test('a visit of an address with the fragment of an example shows it and marks it', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/button/#example-disabled');
    await expect.poll(() => topOf(page, 'example-disabled')).toBeLessThan(48);
    await expect(current(page)).toHaveText('Disabled');
  });

  test('a list longer than the window scrolls by itself to the current entry, and the page arrives where the link leads', async ({ page }) => {
    // With the smooth scrolling of the page: the list moves while the page is still on its way.
    await page.setViewportSize({ width: 1440, height: 420 });
    await open(page, 'components/select/');
    const last = selectDemos[selectDemos.length - 1];
    const id = `example-${last.slug}`;
    expect(await contents(page).evaluate((nav) => nav.scrollHeight - nav.clientHeight)).toBeGreaterThan(0);
    await contents(page).locator(`a[href="#${id}"]`).click();
    await expect.poll(() => topOf(page, id)).toBeLessThan(48);
    await expect(current(page)).toHaveText(last.title.en);

    // By hand, far down and back: the current link is inside the visible part of the list each time.
    const hidden = () =>
      contents(page).evaluate((nav) => {
        const view = nav.getBoundingClientRect();
        const box = nav.querySelector('a.active')!.getBoundingClientRect();
        return Math.max(view.top - box.top, box.bottom - view.bottom, 0);
      });
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(current(page)).toHaveText('Accessibility');
    await expect.poll(hidden).toBeLessThan(1);
    expect(await contents(page).evaluate((nav) => nav.scrollTop)).toBeGreaterThan(0);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(current(page)).toHaveText('When to use');
    await expect.poll(() => contents(page).evaluate((nav) => nav.scrollTop)).toBe(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
});

test.describe('the logo in the header', () => {
  const logo = (page: Page) => page.locator('.hdr a.logo');

  for (const [width, size] of [[1440, 36], [1100, 36], [1024, 40], [961, 40]] as const) {
    test(`at ${width} px the home link has a name, the mark is ${size} px, and there is no burger`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await open(page, 'docs/');
      await expect(logo(page)).toBeVisible();
      await expect(logo(page)).toHaveAccessibleName('svelte-ant-design');
      await expect(logo(page).locator('span')).toBeVisible({ visible: width > 1080 });
      const box = (await logo(page).locator('svg').boundingBox())!;
      expect(Math.round(box.width)).toBe(size);
      await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();
    });
  }

  for (const width of [960, 768, 390, 320]) {
    test(`at ${width} px the burger is there and the logo with the name is not; the menu links home first`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await open(page, 'docs/faq/');
      await expect(logo(page)).toBeHidden();
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      const first = page.locator('#mobile-nav .primary-links a').first();
      await expect(first).toHaveText('Home');
      await first.click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator('.home-hero')).toBeVisible();
    });
  }

  test('the phone menu marks Home as the current page on the home page, in every language', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [lang, name] of [['en', 'Home'], ['ru', 'Главная'], ['zh', '首页']] as const) {
      await open(page, rel('/', lang));
      await page.getByRole('button', { name: /^(Menu|Меню|菜单)$/ }).click();
      await expect(page.locator('#mobile-nav .primary-links a').first()).toHaveText(name);
      await expect(page.locator('#mobile-nav .primary-links a').first()).toHaveAttribute('aria-current', 'page');
    }
  });
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('the menu opens, shows the pages of the section, and closes with Escape', async ({ page }) => {
    await open(page, 'docs/faq/');
    const menu = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(menu).toBeHidden();
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('menuitem', { name: 'Getting started' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  });

  for (const lang of LANGS) {
    test(`the menu on a phone shows the names of the components without translation (${lang})`, async ({ page }) => {
      await open(page, rel('/components/button/', lang));
      await page.getByRole('button', { name: /^(Menu|Меню|菜单)$/ }).click();
      const menu = page.locator('#mobile-nav');
      await expect(menu).toBeVisible();
      await expect(menu.getByRole('menuitem', { name: 'Radio', exact: true })).toBeVisible();
      for (const translated of ['Кнопка', 'Флажок', 'Радиокнопка', 'Выбор', '按钮', '多选框', '单选框', '选择器']) {
        await expect(menu.getByText(translated)).toHaveCount(0);
      }
    });
  }

  test('the menu fills the screen under the header, and every link in it can really be pressed', async ({ page }) => {
    // A link that is "visible" can still be cut off by a panel that is too short: what counts is that the point in
    // the middle of the link belongs to the link, and that the panel reaches the bottom of the screen.
    for (const path of ['', 'docs/faq/', 'components/', 'components/select/']) {
      await open(page, path);
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      const menu = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(menu).toBeVisible();
      const reach = await menu.evaluate((nav) => ({
        bottom: Math.round(nav.getBoundingClientRect().bottom),
        viewport: window.innerHeight,
        links: [...nav.querySelectorAll('a')].map((link) => {
          // The panel scrolls (a long list of components): a link below the screen is reached by scrolling to it.
          link.scrollIntoView({ block: 'nearest' });
          const box = link.getBoundingClientRect();
          return { name: link.textContent!.trim(), pressed: link.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)) };
        })
      }));
      expect(reach.bottom, `${path} the panel reaches the bottom of the screen`).toBe(reach.viewport);
      for (const link of reach.links) expect(link.pressed, `${path} ${link.name}`).toBe(true);
      expect(reach.links.map((link) => link.name.replace(/\d.*$/, '').trim()).slice(0, 5), path).toEqual(['Home', 'Docs', 'Components', 'Playground', 'Changelog']);
    }
  });

  test('the menu has the link to the page with the list of components, and it opens that page', async ({ page }) => {
    await open(page, '');
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('menuitem', { name: 'Components', exact: true }).click();
    await expect(page).toHaveURL(/components\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Components overview');
  });
});

for (const [label, viewport] of [['a phone', { width: 390, height: 844 }], ['a desktop', { width: 1280, height: 900 }]] as const) {
  test.describe(`components overview on ${label}`, () => {
    test.use({ viewport });

    const READY = ['Button', 'Typography', 'Icon', 'Grid', 'Space', 'Divider', 'Menu', 'Dropdown', 'Pagination', 'Tabs', 'Input', 'Checkbox', 'Radio', 'Switch', 'Select', 'DatePicker', 'TimePicker', 'Form', 'Table', 'Empty', 'Tooltip', 'Popover', 'Tree', 'Tag', 'Badge', 'Card', 'Alert', 'Spin', 'Skeleton', 'Modal', 'Popconfirm', 'Drawer', 'Message', 'Notification', 'ConfigProvider'];
    // From the list of the site; it may be empty, when every component is ready.
    const PLANNED = [...componentsIn('next'), ...componentsIn('later')];

    test('a ready card is a link with a blue silhouette and its name, and nothing else is written on it', async ({ page }) => {
      await open(page, 'components/');
      for (const name of READY) {
        const card = page.locator(`a.card[data-component="${name}"]`);
        // The address of a name of two words has a hyphen between them: DatePicker is at date-picker.
        await expect(card, name).toHaveAttribute('href', new RegExp(`/components/${name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}/$`));
        await expect(card.locator('.nm'), name).toHaveText(name);
        const picture = card.locator('svg.wire');
        await expect(picture, name).toBeVisible();
        await expect(picture, name).toHaveClass(/ready/);
        expect(await picture.locator('> *').count(), name).toBeGreaterThan(1);
        // The silhouette is decorative; no description, no tag, no live component (the page showed two buttons on every card).
        await expect(card.locator('.pic'), name).toHaveAttribute('aria-hidden', 'true');
        await expect(card.locator('.tag, .ov-blurb, .ads-btn, .ads-input, .ads-select, .ads-switch, .ads-checkbox, .ads-radio, .ads-radio-group'), name).toHaveCount(0);
      }
    });

    test('a planned card is not a link: a grey dashed silhouette and its name', async ({ page }) => {
      await open(page, 'components/');
      await expect(page.locator('div.card.soon')).toHaveCount(PLANNED.length);
      for (const name of PLANNED) {
        const card = page.locator(`div.card.soon[data-component="${name}"]`);
        await expect(card.locator('.nm'), name).toHaveText(name);
        const picture = card.locator('svg.wire');
        await expect(picture, name).toBeVisible();
        await expect(picture, name).toHaveClass(/planned/);
        expect(await picture.locator('> *').count(), name).toBeGreaterThan(1);
        await expect(card.locator('a'), name).toHaveCount(0);
        await expect(card.locator('.go'), name).toHaveCount(0);
      }
    });

    test('the state is told to a screen reader only: the name of a link ends with Ready, a planned card says Planned', async ({ page }) => {
      await open(page, 'components/');
      for (const name of READY) await expect(page.getByRole('link', { name: `${name} Ready`, exact: true })).toHaveCount(1);
      for (const name of PLANNED) await expect(page.locator(`div.card.soon[data-component="${name}"] .sr`), name).toHaveText('Planned');
      // Not drawn: the words are clipped to a point.
      const box = await page.locator('a.card[data-component="Select"] .sr').evaluate((element) => element.getBoundingClientRect().width);
      expect(box).toBeLessThanOrEqual(1);
    });

    test('the whole card is the link: a press on its picture opens the page, and the page does not scroll sideways', async ({ page }) => {
      await open(page, 'components/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      const picture = page.locator('a.card[data-component="Select"] .pic');
      await picture.scrollIntoViewIfNeeded();
      const box = (await picture.boundingBox())!;
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      await expect(page).toHaveURL(/\/components\/select\/$/);
    });

    test('the cards lie in a grid: two in a row on a phone, at least four on a wide screen, none cut off', async ({ page }) => {
      await open(page, 'components/');
      const perRow = await page.locator('h2#g-entry + .ov').evaluate((grid) => {
        const tops = [...grid.querySelectorAll('.card')].map((card) => Math.round(card.getBoundingClientRect().top));
        return tops.filter((top) => top === tops[0]).length;
      });
      if (viewport.width < 600) expect(perRow).toBe(2);
      else expect(perRow).toBeGreaterThanOrEqual(4);
      const cut = await page.locator('.ov .card').evaluateAll((cards) => cards.filter((card) => card.scrollWidth > card.clientWidth + 1).length);
      expect(cut).toBe(0);
    });
  });
}

for (const [size, viewport] of Object.entries(VIEWPORTS)) {
  test.describe(`the header is an ordinary block (${size})`, () => {
    test.use({ viewport });

    const bottomOfHeader = (page: Page) => page.locator('header.hdr').evaluate((header) => Math.round(header.getBoundingClientRect().bottom));

    test('it scrolls away with the page, bit by bit, and is back at the top', async ({ page }) => {
      await open(page, 'components/select/');
      const header = page.locator('header.hdr');
      expect(await header.evaluate((element) => getComputedStyle(element).position)).not.toMatch(/sticky|fixed/);
      const full = await bottomOfHeader(page);
      expect(full).toBeGreaterThan(40);
      // Part of the way: the header is cut by the top edge of the screen, as an ordinary block is.
      await page.evaluate(() => window.scrollTo(0, 30));
      await expect.poll(() => bottomOfHeader(page)).toBe(full - 30);
      // Far down: it is out of view.
      await page.evaluate(() => window.scrollTo(0, 900));
      await expect.poll(() => bottomOfHeader(page)).toBeLessThanOrEqual(0);
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect.poll(() => bottomOfHeader(page)).toBe(full);
    });

    test('a link to a heading lands near the top, with no room left for a header that is not there', async ({ page }) => {
      // Without the smooth scrolling of the page, which is still under way when the position is read.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, 'components/select/');
      const id = (await page.locator('.art h2[id]').nth(2).getAttribute('id')) ?? '';
      expect(id).not.toBe('');
      await page.evaluate((hash) => (location.hash = hash), id);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
      await page.waitForTimeout(300);
      const top = await page.locator(`.art h2[id="${id}"]`).evaluate((heading) => Math.round(heading.getBoundingClientRect().top));
      expect(top).toBeGreaterThanOrEqual(0);
      expect(top).toBeLessThan(48);
    });
  });
}

test.describe('component navigation', () => {
  /**
   * Waits for something that a starting page has yet to draw. Not `expect(...).toBeVisible()`: while the element is missing, each
   * look of it describes the whole page for the report, and on the page of Table that holds a busy Firefox for seconds, just when
   * the page needs the time to start.
   */
  const appears = (locator: Locator) => locator.waitFor({ timeout: 15_000 });

  test('the Russian Popconfirm heading fits a 320 px screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'ru/components/');
    await page.locator('a.card[data-component="Popconfirm"]').click();
    await expect(page.locator('.component-article h1 small')).toHaveText('Подтверждение');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('a delayed article shows progress under its own heading and clears both indicators on arrival', async ({ page }) => {
    await open(page, 'ru/components/');
    const card = page.locator('a.card[data-component="Checkbox"]');
    const progress = page.locator('.nav-progress');
    const spinners = page.locator('.article-loading .ads-spin');
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    await page.route('**/components/checkbox/article.bin', async (route) => {
      await gate;
      await route.continue();
    });
    try {
      await card.hover();
      await expect(progress).toHaveCount(0);
      await expect(spinners).toHaveCount(0);
      await card.press('Enter');
      await expect(progress).toBeVisible();
      await expect(page.getByRole('status').filter({ hasText: 'Загрузка страницы' })).toBeAttached();
      await expect(page.locator('h1')).toContainText('Checkbox');
      await expect(page.locator('.component-article')).toHaveAttribute('aria-busy', 'true');
      await expect(spinners).toBeVisible();
      await expect(spinners).toHaveCount(1);
    } finally {
      release();
    }
    await expect(page).toHaveURL(/\/ru\/components\/checkbox\/$/);
    await expect(progress).toHaveCount(0);
    await expect(page.locator('.demo-pre .ads-checkbox').first()).toBeVisible();
    await page.goBack();
    await expect(card).toBeVisible();
    await expect(page.locator('.nav-progress')).toHaveCount(0);
    await expect(spinners).toHaveCount(0);
  });

  test('Back puts the catalogue at once where it was: a card does not move away under the pointer', async ({ page }) => {
    await open(page, 'components/');
    const card = page.locator('a.card[data-component="Divider"]');
    await card.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const left = await page.evaluate(() => Math.round(window.scrollY));
    expect(left).toBeGreaterThan(50);
    for (let visit = 0; visit < 2; visit += 1) {
      await card.click();
      await expect(page.locator('.demo').first()).toBeVisible();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      // The position in every frame that shows the catalogue, for longer than a smooth scroll takes.
      const seen = await page.evaluate(() => new Promise<number[]>((resolve) => {
        const positions = new Set<number>();
        const start = performance.now();
        const look = () => {
          if (document.querySelector('a.card')) positions.add(Math.round(window.scrollY));
          if (performance.now() - start < 1000) requestAnimationFrame(look);
          else resolve([...positions]);
        };
        history.back();
        requestAnimationFrame(look);
      }));
      expect(seen).toEqual([left]);
    }
    // Forward opens the article at its top, just as directly, and Back works after it too.
    await page.goForward();
    await expect(page.locator('.demo').first()).toBeVisible();
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
    await page.goBack();
    await expect(card).toBeVisible();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(left);
    // The links within a page keep their smooth scrolling.
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  });

  for (const group of componentGroups) {
    test(`all available cards in ${group.title} open interactive articles without a new document`, async ({ page }) => {
      test.slow();
      await open(page, 'components/');
      await expect(page.getByRole('searchbox', { name: 'Find a component' })).toBeFocused();
      const header = await page.locator('header.hdr').elementHandle();
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('request', (request) => { if (request.isNavigationRequest()) errors.push(request.url()); });
      for (const item of group.items) {
        if (!item.path) continue;
        const slug = item.path.split('/')[2];
        const card = page.locator(`a.card[data-component="${item.name}"]`);
        await card.click();
        await expect(page.locator('h1')).toContainText(item.name);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(item.path + '$'));
        const first = page.locator('.demo').first();
        await first.locator('.demo-act [aria-expanded]').click();
        const key = (await first.getAttribute('id'))!.slice('example-'.length);
        const file = new URL(`../src/docs/examples/${slug}/01-${key}.svelte`, import.meta.url);
        expect(await first.locator('.demo-code pre').textContent()).toBe(readFileSync(file, 'utf8'));
        await expect(first.locator('.demo-pre')).toHaveAttribute('data-interactive', '');
        await expect(first.locator('.demo-act a')).toHaveAttribute('href', new RegExp('example=' + slug + '/' + key + '$'));
        expect(await header!.evaluate((el) => el === document.querySelector('header.hdr'))).toBe(true);
        await page.goBack();
        await expect(card).toBeVisible();
      }
      expect(errors).toEqual([]);
    });
  }

  for (const [name, list] of [['Button', demos], ['Table', tableDemos], ['Form', formDemos]] as const) {
    test(`${name} opens in the same shell with working source disclosures before scripts and activates distant examples`, async ({ page }) => {
      await open(page, 'components/');
      const slug = name.toLowerCase();
      await expect(page.getByRole('searchbox', { name: 'Find a component' })).toBeFocused();
      const header = await page.locator('header.hdr').elementHandle();
      const sidebar = await page.locator('nav.side').elementHandle();
      const documents: string[] = [];
      page.on('request', (req) => { if (req.isNavigationRequest()) documents.push(req.url()); });
      let send!: () => void;
      const html = new Promise<void>((resolve) => { send = resolve; });
      await page.route(`**/components/${slug}/article.bin`, async (route) => {
        await html;
        await route.continue();
      });
      let release!: () => void;
      const gate = new Promise<void>((resolve) => { release = resolve; });
      await page.route('**/_app/immutable/**', async (route) => {
        if (['script', 'stylesheet'].includes(route.request().resourceType())) await gate;
        await route.continue();
      });
      const first = page.locator('.demo').first();
      const last = page.locator('.demo-pre').last();
      const icons = first.locator('.icon-btn:visible');
      const positions = () => icons.evaluateAll((buttons) => {
        const origin = buttons[0].getBoundingClientRect();
        return buttons.map((button) => {
          const box = button.getBoundingClientRect();
          return [box.x - origin.x, box.y - origin.y, box.width, box.height];
        });
      });
      let initial: number[][];
      const source = readFileSync(new URL(`../src/docs/examples/${slug}/01-${list[0].slug}.svelte`, import.meta.url), 'utf8');
      try {
        await page.locator(`a.card[data-component="${name}"]`).click();
        await expect(page).toHaveURL(new RegExp('/components/' + slug + '/$'));
        await expect(page.locator('h1')).toContainText(name);
        await expect(page.locator('.nav-progress')).toBeVisible();
        expect(documents).toEqual([]);
        send();
        await expect(page.locator('.demo-pre > :first-child')).toHaveCount(list.length);
        await expect(page.locator('code[data-source]')).toHaveCount(list.length);
        await expect(page.locator('.demo-pre .ads-btn').first()).toHaveCSS('border-radius', '6px');
        // The fifth preview uses a separate module. Its layout must be ready while that module is blocked.
        if (name !== 'Button') await expect(page.locator('.demo-pre').nth(4).locator(':scope > :first-child')).toHaveCSS('display', 'grid');
        await expect(icons).toHaveCount(3);
        initial = await positions();
        await expect(icons.nth(0)).toHaveAccessibleName('Copy code');
        await expect(icons.nth(1)).toHaveAttribute('href', new RegExp('playground/\\?example=' + slug + '/'));
        await expect(icons.nth(2)).toHaveAccessibleName('Show code');
        await expect(first.locator('summary svg:visible')).toHaveCount(1);
        await page.evaluate(() => {
          Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
            writeText: async (text: string) => { document.body.dataset.copied = text; }
          } });
        });
        await icons.first().click();
        expect(await page.locator('body').getAttribute('data-copied')).toBe(source);
        await first.locator('summary').click();
        await expect(first.locator('summary')).toHaveAccessibleName('Hide code');
        await expect(first.locator('pre')).toBeVisible();
        expect(await first.locator('pre').textContent()).toBe(source);
      } finally {
        send();
        release();
      }
      await appears(first.locator('.demo-code pre .hl-key').first());
      expect(await positions()).toEqual(initial);
      expect(await first.locator('.demo-code pre').textContent()).toBe(source);
      await expect(first.locator('.demo-pre')).toHaveAttribute('data-interactive', '');
      if (slug === 'button') await last.scrollIntoViewIfNeeded();
      await expect(last).toHaveAttribute('data-interactive', '');
      expect(await header!.evaluate((el) => el === document.querySelector('header.hdr'))).toBe(true);
      expect(await sidebar!.evaluate((el) => el === document.querySelector('nav.side'))).toBe(true);
      await page.goBack();
      await expect(page.locator('a.card[data-component="Button"]')).toBeVisible();
      await page.goForward();
      await appears(first.locator('.demo-act button[aria-expanded]'));
      expect(documents).toEqual([]);
    });
  }

  test('Back cancels a slow article and Enter opens the next result without reloading', async ({ page }) => {
    await open(page, 'components/');
    const search = page.getByRole('searchbox', { name: 'Find a component' });
    await expect(search).toBeFocused();
    const header = await page.locator('header.hdr').elementHandle();
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    await page.route('**/components/table/article.bin', async (route) => {
      await gate;
      await route.continue();
    });
    try {
      await page.locator('a.card[data-component="Table"]').click();
      await expect(page.locator('h1')).toContainText('Table');
      await expect(page.locator('.nav-progress')).toBeVisible();
      await page.goBack();
      await expect(search).toBeVisible();
      await search.fill('button');
      await search.press('Enter');
      await expect(page.locator('h1')).toContainText('Button');
    } finally {
      release();
    }
    await expect(page.locator('.demo-pre[data-interactive]').first()).toBeVisible();
    await expect(page.locator('.nav-progress')).toHaveCount(0);
    await expect(page).toHaveURL(/\/components\/button\/$/);
    expect(await header!.evaluate((el) => el === document.querySelector('header.hdr'))).toBe(true);
  });

  /** The Table entry of the header search. The search works once the page is hydrated. */
  async function findTable(page: Page) {
    const result = page.locator('.sres a[href$="/components/table/"]');
    await expect(async () => {
      await page.locator('.search input').fill('');
      await page.locator('.search input').fill('table');
      await expect(result).toBeVisible({ timeout: 500 });
    }).toPass();
    return result;
  }

  /** Waits until the scripts of a page that was opened by its address run. */
  const hydrated = (page: Page) => appears(page.locator('.demo-pre[data-interactive]').first());

  test('switching language while the original article is in flight shows only the new translation', async ({ page }) => {
    await openInteractive(page, 'components/');
    const requests: string[] = [];
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/components/checkbox/article.bin', async route => {
      requests.push(route.request().url());
      await gate;
      await route.continue();
    });
    try {
      await page.locator('a.card[data-component="Checkbox"]').click();
      await expect(page.locator('.component-article')).toHaveAttribute('aria-busy', 'true');
      await page.locator('.langwrap button').click();
      await page.getByRole('link', { name: 'Русский' }).click();
      await expect(page.locator('h1 small')).toHaveText('Флажок');
    } finally {
      release();
    }
    await hydrated(page);
    await expect(page.locator('#demo-basic')).toHaveText('Базовый пример');
    expect(requests).toHaveLength(1);
    await expect(page.locator('.nav-progress')).toHaveCount(0);
  });

  test('switching language after opening a second component does not wait for its example scripts', async ({ page, baseURL }) => {
    await openInteractive(page, 'components/button/');
    const choose = async (lang: string) => {
      await page.locator('.langwrap button').click();
      await page.locator(`#lang-menu a[hreflang="${lang}"]`).click();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
    };
    await choose('ru');
    await choose('zh-CN');
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/_app/immutable/**', async route => {
      if (route.request().resourceType() === 'script') await gate;
      await route.continue();
    });
    try {
      await page.locator('nav.side a[data-ads-key="/components/table/"]').click();
      await expect(page.locator('#examples')).toHaveText('代码演示');
      await expect(page.locator('.demo-pre[data-interactive]')).toHaveCount(0);
      await choose('en');
      await expect(page).toHaveURL(new URL('components/table/', baseURL).href);
      await expect(page.locator('#examples')).toHaveText('Examples');
      await expect(page.locator('.toc a[href="#examples"]')).toHaveText('Examples');
      await expect(page.locator('nav.side a[data-ads-key="/components/button/"]')).toHaveAttribute('href', new URL('components/button/', baseURL).pathname);
    } finally {
      release();
    }
    await hydrated(page);
    await expect(page.locator('#examples')).toHaveText('Examples');
    await page.goBack();
    await expect(page.locator('#examples')).toHaveText('代码演示');
    await page.goForward();
    await expect(page.locator('#examples')).toHaveText('Examples');
  });

  for (const start of ['components/checkbox/', 'components/', 'docs/']) {
    test(`switching language preserves live examples from ${start} and translates the article in place`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await openInteractive(page, start);
      if (start === 'components/') await page.locator('a.card[data-component="Checkbox"]').click();
      if (start === 'docs/') {
        await page.locator('.search input').fill('checkbox');
        await page.locator('.sres a[href$="/components/checkbox/"]').click();
      }
      await hydrated(page);
      const basic = page.locator('#example-basic');
      const checkbox = basic.getByRole('checkbox', { name: 'Remember me' });
      await checkbox.uncheck();
      const original = await checkbox.elementHandle();
      for (const [lang, title] of [['ru', 'Базовый пример'], ['zh-CN', '基本用法']] as const) {
        await page.locator('.langwrap button').click();
        await page.locator(`#lang-menu a[hreflang="${lang}"]`).click();
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(basic.locator('.demo-title')).toHaveText(title);
        await expect(page.locator('.toc a[href="#example-basic"]')).toHaveText(title);
        await expect(basic.locator('.demo-pre').getByRole('status')).toHaveText('onchange(false)');
        expect(await original!.evaluate(el => el.isConnected)).toBe(true);
      }
      await page.goBack();
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
      await expect(checkbox).not.toBeChecked();
      await checkbox.check();
      await expect(basic.locator('.demo-pre').getByRole('status')).toHaveText('onchange(true)');
      await page.locator('nav.side a[data-ads-key="/components/button/"]').click();
      await expect(page).toHaveURL(/\/ru\/components\/button\/$/);
    });
  }

  for (const way of ['the sidebar', 'the search', 'the pager', 'the phone menu'] as const) {
    test(`from one component to another by ${way}: the address and the heading do not wait for the page`, async ({ page }) => {
      if (way === 'the phone menu') await page.setViewportSize({ width: 390, height: 844 });
      const [from, slug, name] = way === 'the pager' ? ['tree', 'table', 'Table'] : ['button', 'table', 'Table'];
      await open(page, `components/${from}/`);
      await hydrated(page);
      const header = await page.locator('header.hdr').elementHandle();
      const documents: string[] = [];
      page.on('request', (request) => { if (request.isNavigationRequest()) documents.push(request.url()); });
      let release!: () => void;
      const gate = new Promise<void>((resolve) => { release = resolve; });
      // Neither the article nor any code arrives until the address and the heading have been seen.
      await page.route(`**/components/${slug}/article.bin`, async (route) => { await gate; await route.continue(); });
      await page.route('**/_app/immutable/**', async (route) => { await gate; await route.continue(); });
      try {
        if (way === 'the sidebar') await page.locator(`nav.side a[data-ads-key="/components/${slug}/"]`).click();
        if (way === 'the search') await (await findTable(page)).click();
        if (way === 'the pager') await page.locator('.pager a.next').click();
        if (way === 'the phone menu') {
          await page.locator('.menu-btn').click();
          await page.locator(`#mobile-nav a[data-ads-key="/components/${slug}/"]`).click();
          await expect(page.locator('#mobile-nav')).toBeHidden();
        }
        await expect(page).toHaveURL(new RegExp(`/components/${slug}/$`));
        await expect(page.locator('h1')).toHaveText(name);
        await expect(page.locator('.article-loading .ads-spin')).toBeVisible();
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      } finally {
        release();
      }
      await hydrated(page);
      await expect(page.locator('.nav-progress')).toHaveCount(0);
      await expect(page).toHaveTitle(/^Table/);
      expect(await header!.evaluate((el) => el === document.querySelector('header.hdr'))).toBe(true);
      expect(documents).toEqual([]);
    });
  }

  test('Back and Forward between components return to the place where each was left', async ({ page }) => {
    await open(page, 'components/button/');
    await hydrated(page);
    const side = (slug: string) => page.locator(`nav.side a[data-ads-key="/components/${slug}/"]`);
    // The example at the top of the window, and how far it is from the edge.
    const place = () => page.evaluate(() => {
      const demo = [...document.querySelectorAll('.demo')].find((el) => el.getBoundingClientRect().bottom > 0);
      return demo ? `${demo.id} ${Math.round(demo.getBoundingClientRect().top / 4)}` : '';
    });
    const scrollTo = async (index: number) => {
      await page.locator('.demo').nth(index).evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.waitForTimeout(500);
      return place();
    };
    const button = await scrollTo(4);
    await side('table').dispatchEvent('click');
    await expect(page.locator('h1')).toHaveText('Table');
    await hydrated(page);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const table = await scrollTo(6);
    await side('tag').dispatchEvent('click');
    await expect(page.locator('h1')).toHaveText('Tag');
    await hydrated(page);
    await page.goBack();
    await expect(page.locator('h1')).toHaveText('Table');
    await expect.poll(place).toBe(table);
    await page.goBack();
    await expect(page.locator('h1')).toHaveText('Button');
    await expect(page).toHaveURL(/\/components\/button\/$/);
    await expect.poll(place).toBe(button);
    await page.goForward();
    await expect(page.locator('h1')).toHaveText('Table');
    await expect.poll(place).toBe(table);
  });

  test('a move between components puts the page at its place at once: it does not slide to the top', async ({ page }) => {
    await open(page, 'components/button/');
    await hydrated(page);
    const down = () => page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
    // Every position the page is drawn at under the new heading, for longer than a smooth scroll takes. The position is
    // read only in a frame: a read right before the router scrolls would bring the styles up to date and hide the fault.
    const positions = (name: string, slug: string | null) => page.evaluate(([name, slug]) => new Promise<number[]>((resolve) => {
      const seen: number[] = [];
      const start = performance.now();
      const look = () => {
        if (document.querySelector('h1')?.textContent?.trim() === name) seen.push(Math.round(window.scrollY));
        if (performance.now() - start < 1000) requestAnimationFrame(look);
        else resolve([...new Set(seen)]);
      };
      if (slug) document.querySelector<HTMLElement>(`nav.side a[data-ads-key="/components/${slug}/"]`)!.click();
      else history.back();
      requestAnimationFrame(look);
    }), [name, slug] as const);
    // The first frame may still show the old place, cut to the height of the new page. Nothing may lie between it and the top.
    const between = (seen: number[]) => seen.slice(1).filter((y) => y !== 0);

    for (const [name, slug] of [['Table', 'table'], ['Tag', 'tag'], ['Table', 'table'], ['Tag', 'tag']] as const) {
      await down();
      const seen = await positions(name, slug);
      expect(seen.at(-1), `${name}: the top`).toBe(0);
      expect(between(seen), `${name}: on the way to the top`).toEqual([]);
      await hydrated(page);
    }
    // Back to a page that was left at its top.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await positions('Table', 'table');
    await hydrated(page);
    await down();
    const back = await positions('Tag', null);
    expect(back.at(-1), 'Back: the top').toBe(0);
    expect(between(back), 'Back: on the way to the top').toEqual([]);
  });

  test('after a move between components the language, the overview and the current page still work', async ({ page }) => {
    await open(page, 'components/button/');
    await hydrated(page);
    const table = page.locator('nav.side a[data-ads-key="/components/table/"]');
    await table.click();
    await expect(page.locator('h1')).toHaveText('Table');
    await hydrated(page);
    // The page that is open already: its top, and no second entry in the history.
    const entries = await page.evaluate(() => history.length);
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await table.dispatchEvent('click');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.evaluate(() => history.length)).toBe(entries);
    // Back to the first page by its link, not by the history.
    await page.locator('nav.side a[data-ads-key="/components/button/"]').click();
    await expect(page.locator('h1')).toHaveText('Button');
    await hydrated(page);
    await table.click();
    await expect(page.locator('h1')).toHaveText('Table');
    await page.getByRole('button', { name: /Language/ }).click();
    await page.getByRole('link', { name: 'Русский' }).click();
    await expect(page).toHaveURL(/\/ru\/components\/table\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('h1 small')).toHaveText('Таблица');
    await page.locator('nav.side a[data-ads-key="/components/"]').click();
    await expect(page).toHaveURL(/\/ru\/components\/$/);
    await expect(page.locator('a.card').first()).toBeVisible();
  });

  // Whatever page the reader is on: the rule stands in one place, not at every link.
  for (const [name, from] of [['the home page', ''], ['the documentation', 'docs/theme/'], ['the playground', 'playground/?example=button/types'], ['a Russian page', 'ru/docs/faq/']] as const) {
    for (const link of ['the search', 'a plain link'] as const) {
      test(`from ${name} to a component by ${link}: the address and the heading do not wait, and Back returns to the same place`, async ({ page }) => {
        await open(page, from);
        const start = page.url();
        const found = await findTable(page);
        const heading = await page.locator('h1').first().textContent();
        await page.evaluate(() => window.scrollTo({ top: 250, behavior: 'instant' }));
        const left = await page.evaluate(() => Math.round(window.scrollY));
        let release!: () => void;
        const gate = new Promise<void>((resolve) => { release = resolve; });
        await page.route('**/components/table/article.bin', async (route) => { await gate; await route.continue(); });
        await page.route('**/_app/immutable/**', async (route) => { await gate; await route.continue(); });
        try {
          if (link === 'the search') await found.dispatchEvent('click');
          else {
            // A link nobody has prepared, as one added to a text later.
            await found.evaluate((el) => {
              const plain = document.createElement('a');
              plain.href = (el as HTMLAnchorElement).href;
              document.querySelector('#main')!.append(plain);
              plain.click();
            });
          }
          await expect(page).toHaveURL(/\/components\/table\/$/);
          await expect(page.locator('h1')).toContainText('Table');
          await expect(page.locator('nav.side [aria-current="page"]')).toHaveText('Table');
          await expect(page.locator('header .nav a.active')).toHaveAttribute('href', /\/components\/$/);
          await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
        } finally {
          release();
        }
        await hydrated(page);
        await expect(page).toHaveTitle(/^Table/);
        await expect(page.locator('main')).toHaveCount(1);
        await page.goBack();
        await expect(page).toHaveURL(start);
        await expect(page.locator('h1').first()).toHaveText(heading!);
        await expect(page.locator('.component-article')).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(left);
        await page.goForward();
        await expect(page.locator('h1')).toContainText('Table');
        await hydrated(page);
        // The same link as the page under the article: it opens that page, not the article.
        if (from === 'docs/theme/') {
          await page.locator('header .nav a').first().click();
          await expect(page).toHaveURL(/\/docs\/$/);
          await expect(page.locator('.component-article')).toHaveCount(0);
        }
      });
    }
  }

  test('a link to a heading of a component lands on it, and Back walks through the headings of the article', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'docs/');
    const found = await findTable(page);
    await found.evaluate((el) => {
      const plain = document.createElement('a');
      plain.href = `${(el as HTMLAnchorElement).href}#api`;
      document.querySelector('#main')!.append(plain);
      plain.click();
    });
    const top = (id: string) => page.locator(id).evaluate((el) => Math.abs(el.getBoundingClientRect().top - 24));
    // The columns are in place: the article has its scripts, and the heading stays where it was brought.
    await expect(page.locator('.demos.packed')).toBeVisible({ timeout: 15_000 });
    await expect.poll(() => top('#api')).toBeLessThan(2);
    const id = `#example-${tableDemos[2].slug}`;
    await page.locator(`.toc a[href="${id}"]`).click();
    await expect.poll(() => top(id)).toBeLessThan(2);
    await page.goBack();
    await expect(page).toHaveURL(/\/components\/table\/#api$/);
    await expect.poll(() => top('#api')).toBeLessThan(2);
    await page.goBack();
    await expect(page).toHaveURL(/\/docs\/$/);
    await expect(page.locator('.component-article')).toHaveCount(0);
  });

  test('a link to the page itself with another query keeps the place and the example when it asks for it', async ({ page }) => {
    await open(page, 'docs/');
    await page.locator('.search input').click();
    await expect(async () => {
      await page.locator('.search input').fill('');
      await page.locator('.search input').fill('pagination');
      await page.locator('.sres a').first().click({ timeout: 500 });
    }).toPass();
    await hydrated(page);
    const pages = page.getByRole('navigation', { name: 'Pagination with links' });
    await pages.scrollIntoViewIfNeeded();
    await expect(pages.locator('xpath=ancestor::*[contains(@class, "demo-pre")]')).toHaveAttribute('data-interactive', '');
    await page.waitForTimeout(500);
    const before = await page.evaluate(() => Math.round(window.scrollY));
    expect(before).toBeGreaterThan(100);
    await pages.locator('a[href="?page=3"]').click();
    await expect(page).toHaveURL(/\/components\/pagination\/\?page=3$/);
    await expect(pages.locator('xpath=ancestor::*[contains(@class, "field")]').getByRole('status')).toHaveText('Page 3');
    expect(Math.abs(await page.evaluate(() => Math.round(window.scrollY)) - before)).toBeLessThan(3);
    await page.goBack();
    await expect(page).toHaveURL(/\/components\/pagination\/$/);
    await expect(page.locator('h1')).toContainText('Pagination');
  });

  /** A link that changes the language as well: such a page is mounted by the router, not taken from its ready HTML. */
  async function mountedTable(page: Page) {
    await open(page, 'ru/docs/');
    // The search answers once the page is hydrated.
    await findTable(page);
    await page.locator('.search input').fill('');
    const link = page.locator('#lang-menu a[hreflang="en"]');
    await link.evaluate((el) => { (el as HTMLAnchorElement).href = (el as HTMLAnchorElement).href.replace(/docs\/$/, 'components/table/'); });
    return link;
  }

  for (const way of ['as ready HTML', 'by the router'] as const) test(`an immediate jump to the last example lands there while previews are still mounting (${way})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (way === 'as ready HTML') await open(page, 'docs/');
    const result = way === 'as ready HTML' ? await findTable(page) : await mountedTable(page);
    const id = `example-${tableDemos[tableDemos.length - 1].slug}`;
    await result.evaluate((found, id) => new Promise<void>((resolve) => {
      (found as HTMLAnchorElement).click();
      function jump() {
        const link = document.querySelector<HTMLAnchorElement>(`.toc a[href="#${id}"]`);
        if (!link) return requestAnimationFrame(jump);
        link.click();
        resolve();
      }
      requestAnimationFrame(jump);
    }), id);
    await expect(page.locator('.demo-pre > :first-child')).toHaveCount(tableDemos.length);
    await expect.poll(() => page.locator(`#${id}`).evaluate((el) => Math.abs(el.getBoundingClientRect().top - 24))).toBeLessThan(2);
  });

  test('an empty preview shows a bounded spinner and recovers when the script arrives late', async ({ page }) => {
    await page.clock.install();
    const link = await mountedTable(page);
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    const manifest = JSON.parse(readFileSync(new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url), 'utf8'));
    await page.route(`**/${manifest['src/docs/examples/table/04-radio.svelte'].file}`, async route => {
      await gate;
      await route.continue();
    });
    const example = page.locator('#example-radio');
    try {
      await link.evaluate(el => (el as HTMLAnchorElement).click());
      await expect(example.locator('.demo-loading .ads-spin')).toBeVisible();
      await expect(page.locator('.demo-pre').last()).toHaveAttribute('data-interactive', '');
      await page.clock.fastForward(31000);
      await expect(example.getByRole('alert')).toBeVisible();
      await expect(example.locator('.ads-spin')).toHaveCount(0);
    } finally {
      release();
    }
    await expect(example.locator('.demo-pre')).toHaveAttribute('data-interactive', '');
    await expect(example.locator('.demo-loading')).toHaveCount(0);
  });

  test('the first screen is ready before distant tables and all previews finish without scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const result = await mountedTable(page);
    await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
    const firstPaint = await result.evaluate((found) => {
      (found as HTMLAnchorElement).click();
      return new Promise<{ top: number; visible: number; empty: number; deferred: number }>((resolve) => {
        function sample() {
          const previews = [...document.querySelectorAll('.demos.packed .demo-pre')];
          if (!previews.length) return requestAnimationFrame(sample);
          const visible = previews.filter((el) => el.getBoundingClientRect().top < innerHeight);
          resolve({
            top: scrollY,
            visible: visible.length,
            empty: visible.filter((el) => !el.childElementCount).length,
            deferred: previews.filter((el) => !el.childElementCount).length
          });
        }
        requestAnimationFrame(sample);
      });
    });
    expect(firstPaint.top).toBe(0);
    expect(firstPaint.visible).toBeGreaterThan(0);
    expect(firstPaint.empty).toBe(0);
    expect(firstPaint.deferred).toBeGreaterThan(0);
    await expect(page.locator('.demo-pre > :first-child')).toHaveCount(tableDemos.length);
    await expect(page.locator('.demo-code pre')).toHaveCount(0);
    await page.locator('.demo').first().getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('.demo-code pre')).toHaveCount(1);
    await expect(page.locator('.demo-code pre .hl-key').first()).toBeVisible();
  });
});

test.describe('a page whose scripts are still on the way', () => {
  /** Opens the page and holds its scripts back; the function that is returned lets them go and waits for the hydration. */
  async function openHeld(page: Page, url: string): Promise<() => Promise<void>> {
    let release = () => {};
    const gate = new Promise<void>((resolve) => (release = resolve));
    await page.route(/\.js(\?|$)/, async (route) => {
      await gate;
      await route.continue();
    });
    await page.goto(url, { waitUntil: 'commit' });
    await page.locator('#svelte-announcer, main h1').first().waitFor({ state: 'attached' });
    return async () => {
      release();
      // The router of SvelteKit adds its announcer when the page is hydrated.
      await page.locator('#svelte-announcer').waitFor({ state: 'attached' });
      await page.waitForLoadState('networkidle');
    };
  }

  /** The scripts of an example start when it comes into view. */
  async function awake(control: Locator): Promise<void> {
    await activatePreview(control.locator('xpath=ancestor::fieldset[contains(concat(" ", normalize-space(@class), " "), " demo-pre ")][1]'));
  }

  test('a text typed into the search of the overview stays there and filters the cards', async ({ page }) => {
    const go = await openHeld(page, 'components/');
    const search = page.getByRole('searchbox', { name: 'Find a component' });
    await search.click();
    await page.keyboard.type('pick');
    await go();
    await expect(search).toHaveValue('pick');
    await expect(page.locator('.ov .card')).toHaveCount(2);
    // The caret stays at the end of the text, and the typing goes on.
    await page.keyboard.type('er');
    await expect(search).toHaveValue('picker');
  });

  test('a virtual Table scrolled before that shows the rows of its place', async ({ page }) => {
    const go = await openHeld(page, 'components/table/');
    const area = page.locator('#example-virtual .ads-table-content').last();
    await area.evaluate((element) => (element.scrollTop = 200_000));
    await go();
    await awake(area);
    // Not the blank room kept for the rows that are not drawn.
    await expect
      .poll(() =>
        area.evaluate((element) => {
          const { top, height } = element.getBoundingClientRect();
          return [...element.querySelectorAll('.ads-table-row')].some((row) => {
            const place = row.getBoundingClientRect();
            return place.top <= top + height / 2 && place.bottom >= top + height / 2;
          });
        })
      )
      .toBe(true);
    expect(await area.evaluate((element) => element.scrollTop)).toBeGreaterThan(100_000);
  });

  for (const [slug, selector] of [
    ['input', 'input[type=text]'], ['select', '.ads-select input'],
    ['date-picker', '.ads-picker-range input'], ['time-picker', '.ads-picker input'],
    ['pagination', '.ads-pagination-quick-jumper input']
  ]) {
    test(`the site blocks ${slug} until the example is ready`, async ({ page }) => {
      const go = await openHeld(page, `components/${slug}/`);
      const field = page.locator(`.demo-pre ${selector}:not([readonly]):not([disabled])`).first();
      try {
        await expect(field).toBeDisabled();
        await field.evaluate(el => (el as HTMLElement).focus());
        await expect(field).not.toBeFocused();
      } finally {
        await go();
      }
      await awake(field);
      await expect(field).toBeEnabled();
    });
  }

  // Exercise the library as it is used outside the site. Keep the actual SSR nodes and
  // hydration code. Only the documentation wrapper's lock and overlay are removed.
  async function openEditable(page: Page, url: string) {
    const go = await openHeld(page, url);
    await page.waitForFunction(() => document.readyState !== 'loading');
    await expect(page.locator('.demo-pre[disabled]').first()).toBeAttached();
    await page.addStyleTag({ content: '.demo-loading { display: none !important }' });
    await page.locator('.demo-pre').evaluateAll(blocks => {
      for (const block of blocks) block.removeAttribute('disabled');
    });
    return async () => {
      // This assertion runs after the edit and before any application script is released.
      await expect(page.locator('#svelte-announcer, .demo-pre[data-interactive]')).toHaveCount(0);
      await go();
    };
  }

  test.describe('library edits before hydration', () => {
    test('Input, InputPassword, InputSearch, InputTextArea and InputOTP keep what was typed', async ({ page }) => {
      const go = await openEditable(page, 'components/input/');
      const fields = ['input[type="text"].ads-input-input:not(.ads-input-otp *)', 'input[type="password"]', '.ads-input-search input', 'textarea'].map((selector) =>
        page.locator(`.demo-pre ${selector}:not([disabled]):not([readonly])`).first()
      );
      for (const [index, field] of fields.entries()) {
        await field.click();
        await page.keyboard.type(`my ${index}`);
      }
      const typed = await Promise.all(fields.map((field) => field.inputValue()));
      const cells = page.locator('.demo-pre .ads-input-otp').first().locator('input');
      await cells.first().click();
      await page.keyboard.type('7');
      await go();
      await awake(cells.first());
      await expect(cells.first()).toHaveValue('7');
      await expect(cells.nth(1)).toBeFocused();
      for (const [index, field] of fields.entries()) {
        await awake(field);
        await expect(field).toHaveValue(typed[index]!);
      }
      expect(typed.every((text, index) => text.includes(`my ${index}`))).toBe(true);
    });

    for (const name of ['Input', 'InputTextArea']) {
      test(`${name}: the selection stays in a text nobody changed`, async ({ page }) => {
        const go = await openEditable(page, 'components/input/');
        const field = page.locator(name === 'Input' ? '#example-clear input' : '#example-autosize textarea').first();
        await field.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => {
          element.focus({ preventScroll: true });
          element.setSelectionRange(2, 5);
        });
        await go();
        await awake(field);
        await expect(field).toBeFocused();
        expect(await field.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => [element.selectionStart, element.selectionEnd])).toEqual([2, 5]);
      });
    }

    test('a Checkbox, alone and in a group, keeps the mark, and its box shows it', async ({ page }) => {
      const go = await openEditable(page, 'components/checkbox/');
      const labels = [
        page.locator('.demo-pre .ads-checkbox:not(.ads-checkbox-disabled)').first(),
        page.locator('.demo-pre .ads-checkbox-group .ads-checkbox:not(.ads-checkbox-disabled)').first()
      ];
      const were = [];
      for (const label of labels) {
        were.push(await label.locator('input').isChecked());
        await label.click();
      }
      await go();
      for (const [index, label] of labels.entries()) {
        await awake(label);
        await expect(label.locator('input')).toBeChecked({ checked: !were[index] });
        await expect(label).toHaveClass(were[index] ? /^(?!.*ads-checkbox-checked)/ : /ads-checkbox-checked/);
      }
    });

    test('a Radio, alone, in a group and as a button, keeps the choice', async ({ page }) => {
      const go = await openEditable(page, 'components/radio/');
      const kinds = ['.ads-radio-group label.ads-radio', 'label.ads-radio-button'];
      for (const [index, kind] of kinds.entries()) {
        const labels = page.locator(`.demo-pre ${kind}`);
        const at = await labels.evaluateAll((all) => all.findIndex((label) => !label.querySelector('input')!.checked && !label.querySelector('input')!.disabled));
        await labels.nth(at).click();
        await labels.nth(at).evaluate((label, id) => label.setAttribute('data-chosen', String(id)), index);
      }
      await go();
      for (const index of kinds.keys()) {
        const label = page.locator(`[data-chosen="${index}"]`);
        await awake(label);
        await expect(label.locator('input')).toBeChecked();
        await expect(label).toHaveClass(/-checked/);
        // The one that was chosen before has lost it.
        expect(await label.locator('input').evaluate((input: HTMLInputElement) => [...document.getElementsByName(input.name)].filter((one) => (one as HTMLInputElement).checked).length)).toBe(1);
      }
    });

    /** The first field of a page that can be typed into, with the text typed before the scripts came; `leaves`: the user has gone on. */
    async function early(page: Page, url: string, selector: string, text: string, leaves: boolean): Promise<Locator> {
      const go = await openEditable(page, url);
      const field = page.locator(`.demo-pre ${selector}:not([disabled]):not([readonly])`).first();
      await field.click();
      await field.fill('');
      await page.keyboard.type(text);
      if (leaves) await page.locator('main h1').first().click();
      await go();
      await awake(field);
      return field;
    }

    for (const [name, url, selector, text] of [
      ['Select', 'components/select/', '.ads-select input', 'Lu'],
      ['DatePicker', 'components/date-picker/', '.ads-picker:not(.ads-picker-range) input', '2026-05-05'],
      ['TimePicker', 'components/time-picker/', '.ads-picker:not(.ads-picker-range) input', '10:20:30']
    ] as const) {
      test(`${name}: the text stays in the field and its panel opens, as when it is typed`, async ({ page }) => {
        const field = await early(page, url, selector, text, false);
        await expect(field).toHaveValue(text);
        await expect(field).toBeFocused();
        await expect(field).toHaveAttribute('aria-expanded', 'true');
      });
    }

    test('DatePicker: a date is taken when the user has left the field, and no panel stays open', async ({ page }) => {
      const field = await early(page, 'components/date-picker/', '.ads-picker:not(.ads-picker-range) input', '2026-05-05', true);
      await expect(field).toHaveValue('2026-05-05');
      await expect(field).toHaveAttribute('aria-expanded', 'false');
      await expect(page.locator('.ads-popup:visible')).toHaveCount(0);
    });

    test('DateRangePicker: both ends are taken', async ({ page }) => {
      const go = await openEditable(page, 'components/date-picker/');
      const ends = page.locator('.demo-pre .ads-picker-range').first().locator('input');
      await ends.nth(0).fill('2026-05-05');
      await ends.nth(1).fill('2026-05-09');
      await page.locator('main h1').first().click();
      await go();
      await awake(ends.first());
      await expect(ends.nth(0)).toHaveValue('2026-05-05');
      await expect(ends.nth(1)).toHaveValue('2026-05-09');
    });

    test('Pagination: a number in the jumper stays, and leads to its page when the user has left', async ({ page }) => {
      const selector = '.ads-pagination-quick-jumper input';
      const field = await early(page, 'components/pagination/', selector, '3', false);
      const current = field.locator('xpath=ancestor::nav').locator('[aria-current="page"]');
      await expect(field).toHaveValue('3');
      await expect(current).not.toHaveText('3');
      await page.locator('main h1').first().click();
      await expect(current).toHaveText('3');
    });
  });
});

test.describe('the icons of a pile', () => {
  /** How many dark (colored) pixels the icon has: less than a whole one when a part of it is cut off. */
  async function area(page: Page, index: number, icon = '.ads-notification-icon'): Promise<number> {
    const png = (await page.locator(icon).nth(index).screenshot()).toString('base64');
    return page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      return pixels.filter((value, at) => at % 4 === 0 && value < 128).length;
    }, png);
  }

  // WebKit kept the mask of an icon at the size it had in the pile, so an open pile showed icons with a cut edge.
  test('Notification: they are whole after the pile has opened', async ({ page }) => {
    await open(page, 'components/notification/');
    const button = page.locator('#example-stack').getByRole('button', { name: 'Open', exact: true });
    // All at once: the older ones are first drawn when they are in the pile already.
    await button.evaluate((element: HTMLElement) => {
      for (let count = 0; count < 5; count++) element.click();
    });
    await expect(page.locator('.ads-notification-piled')).toHaveCount(1);
    await page.waitForTimeout(600);
    await page.locator('.ads-notification').first().hover();
    await expect(page.locator('.ads-notification-piled')).toHaveCount(0);
    await page.waitForTimeout(600);
    // The newest one never was smaller.
    const whole = await area(page, 0);
    expect(whole).toBeGreaterThan(200);
    for (let index = 1; index < 5; index++) expect(await area(page, index), `icon ${index}`).toBeGreaterThan(whole * 0.95);
  });

  test('Message: they are whole after the pile has opened', async ({ page }) => {
    await open(page, 'components/message/');
    const example = page.locator('#example-stack');
    await example.getByRole('switch').click();
    await example.getByRole('button', { name: 'Open', exact: true }).evaluate((element: HTMLElement) => {
      for (let count = 0; count < 5; count++) element.click();
    });
    await expect(page.locator('.ads-message-piled')).toHaveCount(1);
    await page.waitForTimeout(600);
    await page.locator('.ads-message').first().hover();
    await expect(page.locator('.ads-message-piled')).toHaveCount(0);
    await page.waitForTimeout(600);
    const whole = await area(page, 0, '.ads-message-icon');
    expect(whole).toBeGreaterThan(80);
    for (let index = 1; index < 5; index++) expect(await area(page, index, '.ads-message-icon'), `icon ${index}`).toBeGreaterThan(whole * 0.95);
  });
});

test.describe('components overview search', () => {
  const field = (page: Page, name = 'Find a component') => page.getByRole('searchbox', { name });

  /** The page takes the focus to the field once it has hydrated. */
  async function ready(page: Page, name?: string) {
    await expect(field(page, name)).toBeFocused();
    return field(page, name);
  }

  test('the field has the focus on arrival, so typing filters the cards at once', async ({ page }) => {
    await open(page, 'components/');
    await expect(field(page)).toBeFocused();
    await page.keyboard.type('pick');
    await expect(page.locator('.ov .card')).toHaveCount(2);
    await expect(page.locator('a.card[data-component="DatePicker"]')).toBeVisible();
    await expect(page.locator('a.card[data-component="TimePicker"]')).toBeVisible();
    // A group with no match is hidden with its title.
    await expect(page.locator('.art h2')).toHaveText(['Data entry']);
  });

  test('Enter opens the first match; spaces, hyphens and case do not matter', async ({ page }) => {
    await open(page, 'components/');
    await (await ready(page)).fill('date-PICK');
    await field(page).press('Enter');
    await expect(page).toHaveURL(/\/components\/date-picker\/$/);
  });

  test('the translated name finds the component too', async ({ page }) => {
    await open(page, 'ru/components/');
    await (await ready(page, 'Найти компонент')).fill('таблица');
    await expect(page.locator('.ov .card')).toHaveCount(1);
    await expect(page.locator('a.card[data-component="Table"]')).toBeVisible();
  });

  test('no match says so, and Escape brings every card back', async ({ page }) => {
    await open(page, 'components/');
    const all = await page.locator('.ov .card').count();
    await (await ready(page)).fill('zzz');
    await expect(page.locator('.ov .card')).toHaveCount(0);
    await expect(page.getByRole('status').filter({ hasText: 'No component matches.' })).toHaveCount(1);
    await field(page).press('Escape');
    await expect(field(page)).toHaveValue('');
    await expect(page.locator('.ov .card')).toHaveCount(all);
  });
});

test.describe('the sidebar and the table of contents, with a header that scrolls away', () => {
  test.use({ viewport: VIEWPORTS.wide });

  test('they stay in view under the top edge once the header has gone, and still scroll inside', async ({ page }) => {
    await open(page, 'components/select/');
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(250);
    const side = page.locator('aside.side, .side').first();
    const toc = page.locator('.toc').first();
    const sideBox = (await side.boundingBox())!;
    expect(sideBox.y).toBeGreaterThanOrEqual(0);
    expect(sideBox.y).toBeLessThan(40);
    // It fills the screen: nothing is left above it for a header, and nothing is cut at the bottom.
    expect(Math.round(sideBox.y + sideBox.height)).toBeLessThanOrEqual(VIEWPORTS.wide.height);
    expect(sideBox.height).toBeGreaterThan(VIEWPORTS.wide.height - 80);
    const tocBox = (await toc.boundingBox())!;
    expect(tocBox.y).toBeGreaterThanOrEqual(0);
    expect(tocBox.y).toBeLessThan(48);
    expect(Math.round(tocBox.y + tocBox.height)).toBeLessThanOrEqual(VIEWPORTS.wide.height);
  });
});

test.describe('home page', () => {
  const START = { en: 'Get Started', ru: 'Начать работу', zh: '快速开始' };
  const INSTALL = { en: 'Installation', ru: 'Установка', zh: '安装' };
  for (const lang of LANGS) {
    test(`Get Started opens the component catalogue (${lang})`, async ({ page }) => {
      await open(page, rel('/', lang));
      const actions = page.locator('.home-hero .home-cta').getByRole('link');
      await expect(actions).toHaveText([START[lang], INSTALL[lang]]);
      await actions.first().click();
      await expect(page).toHaveURL(new RegExp(`/${rel('/components/', lang)}$`));
      await expect(page.locator('a.card[data-component="Button"]')).toBeVisible();
    });

    test(`Installation and quick start lead to the same guide (${lang})`, async ({ page }) => {
      await open(page, rel('/', lang));
      const guide = new RegExp(`/${rel('/docs/getting-started/', lang)}$`);
      await expect(page.locator('.home-qs-cta a')).toHaveAttribute('href', guide);
      await page.locator('.home-hero').getByRole('link', { name: INSTALL[lang], exact: true }).click();
      await expect(page).toHaveURL(guide);
      await expect(page.locator('#install')).toHaveText(INSTALL[lang]);
    });
  }

  test('the catalogue links every ready component to its page, in the order of the sidebar', async ({ page }) => {
    await open(page, '');
    const links = page.locator('.home-catalog a');
    const ready = componentGroups.flatMap((group) => group.items).filter((item) => item.phase === 'now' && item.path);
    await expect(links).toHaveText(ready.map((item) => item.name));
    for (const [i, item] of ready.entries()) await expect(links.nth(i)).toHaveAttribute('href', new RegExp(`${item.path}$`));
    // The number in the title and in the version pill is the number of ready components.
    await expect(page.locator('.home-pill')).toContainText(`${ready.length} components`);
    await expect(page.getByRole('heading', { level: 2, name: `${ready.length} components, ready to use` })).toBeVisible();
    // A version number such as 0.1.0-alpha.2 is not a label; only the word on its own counts.
    await expect(page.locator('body')).not.toContainText(/alpha(?!\.\d)/i);
  });

  test('on a 320 px phone nothing pushes the page sideways (the facts strip did, by 2 px)', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const lang of LANGS) {
      await open(page, rel('/', lang));
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), lang).toBeLessThanOrEqual(0);
    }
  });

  test('the example screen is live: the search and the status filter narrow the table, and its controls are independent', async ({ page }) => {
    await open(page, '');
    const example = page.getByRole('region', { name: /orders screen/ });
    const rows = example.locator('tbody tr');
    await expect(rows).toHaveCount(5);
    await expect(example).toContainText('8 of 8');

    await example.getByRole('textbox', { name: 'Search orders' }).fill('mei');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('Mei Chen');
    await expect(example).toContainText('1 of 8');
    // The menu keeps its own state.
    await expect(example.getByRole('menuitemradio', { name: 'Orders' })).toBeChecked();

    await example.getByRole('textbox', { name: 'Search orders' }).fill('');
    await example.getByRole('combobox', { name: 'Status' }).click();
    await page.getByRole('option', { name: 'Pending' }).click();
    await expect(rows).toHaveCount(2);
    await expect(example).toContainText('2 of 8');
  });

  test('the example screen goes back to the first page when the search or the status changes', async ({ page }) => {
    await open(page, '');
    const example = page.getByRole('region', { name: /orders screen/ });
    const rows = example.locator('tbody tr');
    const search = example.getByRole('textbox', { name: 'Search orders' });
    const active = example.locator('.ads-pagination [aria-current="page"]');
    const toSecond = async () => {
      await example.locator('.ads-pagination').getByText('2', { exact: true }).click();
      await expect(active).toHaveText('2');
      await expect(rows.first()).toContainText('Daniyar Abenov');
    };
    await expect(rows).toHaveCount(5);

    // Seven orders match, so there still is a second page to stay on by mistake.
    await toSecond();
    await search.fill('a');
    await expect(example).toContainText('7 of 8');
    await expect(active).toHaveText('1');
    await expect(rows.first()).toContainText('Aigerim Sadykova');

    // One page of matches, then all the orders again: the second page does not come back.
    await search.fill('');
    await toSecond();
    await example.getByRole('combobox', { name: 'Status' }).click();
    await page.getByRole('option', { name: 'Pending' }).click();
    await expect(rows).toHaveCount(2);
    await example.locator('.ads-select').first().hover();
    await example.locator('.ads-select-clear').first().click();
    await expect(example).toContainText('8 of 8');
    await expect(active).toHaveText('1');
  });
});

test.describe('ConfigProvider page', () => {
  test('disabled: the Name placeholder follows the disabled text colour in the dark theme (B4)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
    await open(page, 'components/config-provider/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    const demo = page.locator('#example-disabled .demo-pre');
    const name = demo.getByRole('textbox', { name: 'Name' });
    const toggle = demo.getByRole('switch');
    const placeholder = () => name.evaluate((el) => getComputedStyle(el, '::placeholder').color);
    await expect(name).toBeDisabled();
    await expect(name).toHaveAttribute('placeholder', 'Name');
    const disabled = await name.evaluate((el) => getComputedStyle(el).color);
    await expect.poll(placeholder).toBe(disabled);
    await toggle.click();
    await expect(name).toBeEnabled();
    await expect.poll(placeholder).not.toBe(disabled);
    await toggle.click();
    await expect(name).toBeDisabled();
    await expect.poll(placeholder).toBe(disabled);
  });

  test('container: both options fit inside the scroll box when the Select opens (B2)', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/config-provider/');
    const box = page.locator('#example-container .box');
    await activatePreview(page.locator('#example-container .demo-pre'));
    await box.getByRole('combobox', { name: 'Region' }).click();
    const options = box.getByRole('option');
    await expect(options).toHaveCount(2);
    await expect.poll(() => box.evaluate((element) => {
      const frame = element.getBoundingClientRect();
      return [...element.querySelectorAll('[role="option"]')].every((option) => {
        const rect = option.getBoundingClientRect();
        return rect.height > 0 && rect.top >= frame.top && rect.bottom <= frame.bottom;
      });
    })).toBe(true);
    await options.last().click();
    await expect(box.getByRole('combobox', { name: 'Region' })).toHaveAttribute('aria-expanded', 'false');
  });

  test('container: the whole tooltip is visible inside the scroll box (B3)', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await open(page, 'components/config-provider/');
    const box = page.locator('#example-container .box');
    await activatePreview(page.locator('#example-container .demo-pre'));
    await box.getByRole('button', { name: 'Hint' }).hover();
    const tip = box.getByRole('tooltip');
    await expect(tip).toBeVisible();
    await expect.poll(() => tip.evaluate((element) => {
      const frame = element.closest('.box')!.getBoundingClientRect();
      const rect = element.getBoundingClientRect();
      return rect.left >= frame.left && rect.right <= frame.right && rect.top >= frame.top && rect.bottom <= frame.bottom;
    })).toBe(true);
  });
});

test.describe('Button page', () => {
  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/button/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(demos.length);

    for (let i = 0; i < demos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library buttons, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre .ads-btn').first()).toBeVisible();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      // The open code lies over the other column: closed again, so that it covers no toggle of the next demos.
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/button/${String(i + 1).padStart(2, '0')}-${demos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the code toggle looks different when the code is shown: another glyph and a tinted background', async ({ page }) => {
    await open(page, 'components/button/');
    const demo = page.locator('section.demo').first();
    const toggle = demo.locator('.demo-act button[aria-expanded]');
    const glyph = () => toggle.locator('svg path').evaluateAll((paths) => paths.map((path) => path.getAttribute('d')).join('|'));

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    const closedGlyph = await glyph();
    // Not hovered or focused: the background of a closed toggle is plain.
    await page.mouse.move(0, 0);
    await expect(toggle).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(demo.locator('.demo-code')).toBeVisible();
    // The glyph changes (brackets with a slash), and the button stays tinted when the pointer leaves it.
    expect(await glyph()).not.toBe(closedGlyph);
    await page.mouse.move(0, 0);
    await expect(toggle).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(toggle).toHaveAccessibleName('Hide code');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(await glyph()).toBe(closedGlyph);
    await page.mouse.move(0, 0);
    await expect(toggle).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(toggle).toHaveAccessibleName('Show code');
  });

  test('the buttons of an example: copy, the playground, then the code on the right, each named by a Tooltip on hover and focus', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/button/');
    const act = page.locator('section.demo').first().locator('.demo-act');
    const controls = act.locator('button, a');
    await expect(controls).toHaveCount(3);
    await expect(controls.nth(0)).toHaveAccessibleName('Copy code');
    await expect(controls.nth(1)).toHaveAccessibleName('Edit in the playground (opens in a new tab)');
    await expect(controls.nth(2)).toHaveAccessibleName('Show code');
    // The order on the screen is the order in the document (and for Tab).
    const xs = await controls.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().x));
    expect([...xs].sort((a, b) => a - b)).toEqual(xs);
    // A Tooltip of the library, not the title of the browser.
    for (const [i, text] of [[0, 'Copy code'], [1, 'Edit in the playground'], [2, 'Show code']] as const) {
      await expect(controls.nth(i)).not.toHaveAttribute('title');
      await controls.nth(i).hover();
      await expect(page.getByRole('tooltip')).toHaveText(text);
      await page.mouse.move(0, 0);
      await expect(page.getByRole('tooltip')).toHaveCount(0);
    }
    await controls.nth(2).focus();
    await expect(page.getByRole('tooltip')).toHaveText('Show code');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('tooltip')).toHaveText('Hide code');
  });

  test('copy puts the source of the example on the clipboard', async ({ page, context, browserName }) => {
    // The permission names are Chromium's: Firefox and WebKit have nothing to grant and let a click write to the
    // clipboard. The page's own call is recorded in every engine (and passed on, so a refusal would show up as
    // "Copy failed"); Chromium also reads the real clipboard back.
    if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(() => {
      const written: string[] = [];
      (window as unknown as { __written: string[] }).__written = written;
      const original = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = (text: string) => {
        written.push(text);
        return original(text);
      };
    });
    await open(page, 'components/button/');
    const first = page.locator('section.demo').first();
    await first.getByRole('button', { name: 'Copy code' }).click();
    await expect(first.getByRole('status')).toHaveText('Copied');
    const written = await page.evaluate(() => (window as unknown as { __written: string[] }).__written);
    expect(written).toHaveLength(1);
    expect(written[0]).toContain("import { Button } from 'svelte-ant-design'");
    if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(written[0]);
  });

  test('copy: when the clipboard refuses, the page says so and does not announce a copy', async ({ page }) => {
    await page.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.reject(new Error('refused'));
    });
    await open(page, 'components/button/');
    const first = page.locator('section.demo').first();
    await first.getByRole('button', { name: 'Copy code' }).click();
    await expect(first.getByRole('status')).toHaveText('Copy failed');
    await expect(first.getByRole('status')).not.toHaveText('Copied');
  });

  test('loading demo: the button keeps focus while it loads and is announced as busy', async ({ page }) => {
    await open(page, 'components/button/');
    const button = page.getByRole('button', { name: 'Click me' });
    await button.click();
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).not.toHaveAttribute('aria-busy', 'true', { timeout: 4000 });
  });

  test('forms demo: the pressed button name and value reach the form, reset clears the result', async ({ page }) => {
    await open(page, 'components/button/');
    const demo = page.locator('section.demo').filter({ hasText: 'Forms and native attributes' });
    const result = demo.locator('.demo-pre [role="status"]');

    await demo.getByRole('button', { name: 'Save' }).click(); // the empty required field blocks the submit
    await expect(result).toHaveText('');
    await demo.getByRole('textbox', { name: 'Title' }).fill('Hello');
    await demo.getByRole('button', { name: 'Save' }).click();
    await expect(result).toHaveText('Submitted: save');
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(result).toHaveText('');
    await expect(demo.getByRole('link', { name: 'Download' })).toHaveAttribute('download', 'hello.txt');
  });

  test('the API table lists the properties and the tokens table the design tokens', async ({ page }) => {
    await open(page, 'components/button/');
    const api = page.getByRole('table', { name: /API/ });
    await expect(api.getByRole('rowheader', { name: 'iconPlacement' })).toBeVisible();
    const tokens = page.getByRole('table', { name: /tokens/i });
    await expect(tokens.getByRole('rowheader', { name: '--ads-control-height', exact: true })).toBeVisible();
  });
});


test.describe('Switch page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/switch/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(switchDemos.length);

    for (let i = 0; i < switchDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library switches, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre button.ads-switch[role="switch"]').first()).toBeVisible();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/switch/${String(i + 1).padStart(2, '0')}-${switchDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic demo: a click and the keyboard toggle the switch and report the new value', async ({ page }) => {
    await open(page, 'components/switch/');
    const demo = demoOf(page, 'Basic');
    const toggle = demo.getByRole('switch', { name: 'Notifications' });
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('onchange(false)');
    await expect(demo).toContainText('Notifications are off');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('onchange(true)');
  });

  test('text demo: toggling a switch does not move anything around it', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/switch/');
    const demo = demoOf(page, 'Text and icons');
    const layout = () =>
      demo.locator('.demo-pre > *').evaluateAll((elements) =>
        elements.map((element) => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return [x + scrollX, y + scrollY, width, height].map((value) => Math.round(value * 100) / 100);
        })
      );
    const before = await layout();
    expect(before).toHaveLength(7);
    for (const name of ['Power', 'Power, off', 'Mood', 'Approved', 'Approved, off', 'Small power']) {
      const toggle = demo.getByRole('switch', { name, exact: true });
      const checked = await toggle.getAttribute('aria-checked');
      await toggle.click();
      await expect(toggle).not.toHaveAttribute('aria-checked', checked!);
      expect(await layout(), name).toEqual(before);
      await toggle.click();
      expect(await layout(), `${name} back`).toEqual(before);
    }
  });

  test('disabled demo: the switches cannot be used until they are enabled', async ({ page }) => {
    await open(page, 'components/switch/');
    const demo = demoOf(page, 'Disabled');
    await expect(demo.getByRole('switch', { name: 'Disabled and on' })).toBeDisabled();
    await demo.getByRole('button', { name: 'Toggle disabled' }).click();
    await expect(demo.getByRole('switch', { name: 'Disabled and on' })).toBeEnabled();
    await demo.getByRole('switch', { name: 'Disabled and off' }).click();
    await expect(demo.getByRole('switch', { name: 'Disabled and off' })).toHaveAttribute('aria-checked', 'true');
  });

  test('loading demo: the switch keeps focus while it loads and is announced as busy', async ({ page }) => {
    await open(page, 'components/switch/');
    const toggle = demoOf(page, 'Loading').getByRole('switch', { name: 'Auto-save' });
    await toggle.click();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-busy', 'true');
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Space'); // ignored while loading
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await expect(toggle).not.toHaveAttribute('aria-busy', 'true', { timeout: 4000 });
  });

  test('control demo: the parent refuses a change until the terms are accepted', async ({ page }) => {
    await open(page, 'components/switch/');
    const demo = demoOf(page, 'Control by the parent');
    const feature = demo.getByRole('switch', { name: 'Enable the feature' });
    const lock = demo.getByRole('switch', { name: 'Lock the setting' });

    await feature.click();
    await lock.click();
    await expect(feature).toHaveAttribute('aria-checked', 'false');
    await expect(lock).toHaveAttribute('aria-checked', 'false');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('disabled, refused 1 times');

    await demo.getByRole('checkbox', { name: 'I accept the terms' }).check();
    await feature.click();
    await lock.click();
    await expect(feature).toHaveAttribute('aria-checked', 'true');
    await expect(lock).toHaveAttribute('aria-checked', 'true');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('enabled, refused 1 times');
  });

  test('labels demo: a click on the label text toggles its switch', async ({ page }) => {
    await open(page, 'components/switch/');
    const demo = demoOf(page, 'Accessible name');
    const wifi = demo.getByRole('switch', { name: 'Wi-Fi' });
    await expect(wifi).toHaveAttribute('aria-checked', 'true');
    await demo.locator('label[for="wifi"]').click();
    await expect(wifi).toHaveAttribute('aria-checked', 'false');
    await expect(demo.getByRole('switch', { name: 'Bluetooth' })).toHaveAccessibleDescription('Needed for headphones');
  });

  test('the API table lists the properties, the methods table the methods and the tokens table the design tokens', async ({ page }) => {
    await open(page, 'components/switch/');
    await expect(page.getByRole('table', { name: /API/ }).getByRole('rowheader', { name: 'unCheckedChildren' })).toBeVisible();
    await expect(page.getByRole('table', { name: /Methods/ }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-switch-track-on', exact: true })).toBeVisible();
  });

  test('is listed in the components menu', async ({ page }) => {
    await open(page, 'components/');
    await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('menuitem', { name: /^Switch/ })).toBeVisible();
  });
});

test.describe('Drawer page, the sizes', () => {
  test('every panel of the size example can be read on a phone', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/drawer/');
    const buttons = page.locator('#example-size .demo-pre .row button');
    await expect(buttons).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      await buttons.nth(i).click();
      const title = page.locator('.ads-drawer-title:visible');
      expect((await title.boundingBox())!.width).toBeGreaterThan(60);
      await page.keyboard.press('Escape');
      await expect(title).toHaveCount(0);
    }
  });
});

test.describe('Examples in narrow columns', () => {
  /** How far the text of each element goes past the element, and how many lines it takes. */
  const fit = (texts: Locator) =>
    texts.evaluateAll((all) =>
      all.map((one) => {
        const range = document.createRange();
        range.selectNodeContents(one);
        const text = range.getBoundingClientRect();
        const box = one.getBoundingClientRect();
        return { past: Math.max(0, Math.round(text.right - box.right), Math.round(box.left - text.left)), lines: Math.round(text.height / 22) };
      })
    );

  for (const width of [320, 768, 1100]) {
    test(`the days of the Checkbox layout are not broken at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'components/checkbox/');
      const label = page.locator('#example-layout .demo-pre label', { hasText: 'Wednesday' }).locator('.ads-checkbox-label');
      expect(await fit(label)).toEqual([{ past: 0, lines: 1 }]);
    });
  }

  for (const width of [320, 1024, 1440]) {
    test(`every box of the Checkbox names stands in the line of its own name at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'components/checkbox/');
      const demo = page.locator('#example-labels .demo-pre');
      const middle = async (part: Locator) => {
        const box = (await part.boundingBox())!;
        return box.y + box.height / 2;
      };
      const lines = [await middle(demo.getByRole('checkbox', { name: 'Airplane mode' }))];
      for (const name of ['Bluetooth', 'Sound']) {
        const line = await middle(demo.getByText(name, { exact: true }));
        expect(Math.abs(line - (await middle(demo.getByRole('checkbox', { name }))))).toBeLessThan(6);
        expect(line - lines.at(-1)!).toBeGreaterThan(15);
        lines.push(line);
      }
    });
  }

  test('the columns of the responsive Grid hold their text on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await open(page, 'components/grid/');
    const boxes = await fit(page.locator('#example-responsive .demo-pre .box'));
    expect(boxes.map((box) => box.past)).toEqual([0, 0, 0]);
  });
});

test.describe('TimePicker page', () => {
  test('the TimePicker panel example counts in words that fit the number', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const demo = page.locator('#example-panel .demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByLabel('Controlled panel').click();
    await expect(demo.getByRole('status')).toHaveText('Opened by the field 1 time');
  });
});

test.describe('Grid page', () => {
  test('the playground of Grid keeps twelve columns on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'components/grid/');
    const demo = page.locator('#example-playground .demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('radiogroup', { name: 'Columns in a row' }).getByRole('radio', { name: '12' }).check();
    await expect(demo.getByText('Column', { exact: true })).toHaveCount(24);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
});

test.describe('Input page', () => {
  test('a long value without spaces wraps in the output of the examples and does not widen the page', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/input/');
    const long = 'x'.repeat(200);
    for (const slug of ['basic', 'controlled', 'search', 'native']) {
      const demo = page.locator(`#example-${slug} .demo-pre`);
      await demo.scrollIntoViewIfNeeded();
      const field = demo.locator('input').nth(slug === 'controlled' ? 1 : 0);
      if (slug === 'native') {
        await field.fill(`${'x'.repeat(60)}@example.com`);
        await demo.locator('input').nth(1).fill(long);
        await demo.getByRole('button', { name: 'Save' }).click();
      } else {
        await field.fill(long);
        await field.press('Enter');
      }
      await expect(demo.getByRole('status')).toContainText('x'.repeat(60));
      expect(await demo.evaluate((element) => element.scrollWidth - element.clientWidth), slug).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });

  test('forms demo: Reset empties every field, the age too', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = page.locator('#example-native .demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByLabel('Age').fill('42');
    await demo.getByLabel('Email').fill('a@b.co');
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(demo.getByLabel('Email')).toHaveValue('');
    await expect(demo.getByLabel('Age')).toHaveValue('');
  });

  test('the InputOTP table does not scroll sideways because of the default of autocomplete', async ({ page }) => {
    for (const width of [768, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'components/input/');
      const table = page.locator('.tbl-wrap').filter({ hasText: "'one-time-code'" });
      await expect.poll(() => table.evaluate((box) => box.scrollWidth - box.clientWidth), `at ${width} px`).toBe(0);
    }
  });

  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  // The site styles native inputs in the examples of other components; that must not reach the library fields
  // (the field once showed a second border and padding inside its own box).
  for (const theme of ['light', 'dark'] as const) {
    test(`a field has exactly one border: the native control inside it has none (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await open(page, 'components/input/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const fields = await page.evaluate(() => {
        const sides = ['Top', 'Right', 'Bottom', 'Left'] as const;
        const bordered = (element: Element) => sides.some((side) => parseFloat(getComputedStyle(element)[`border${side}Width`]) > 0);
        return [...document.querySelectorAll('.demo-pre .ads-input-input, .demo-pre .ads-input-textarea')].map((control) => {
          const own = getComputedStyle(control);
          let borders = 0;
          for (let element: Element | null = control; element && !element.classList.contains('demo-pre'); element = element.parentElement) {
            if (bordered(element)) borders += 1;
          }
          return { borders, padding: own.paddingLeft, background: own.backgroundColor, control: control.className.toString() };
        });
      });
      expect(fields.length).toBeGreaterThan(30);
      for (const field of fields) {
        expect(field.borders, field.control).toBe(1);
        expect(field.background, field.control).toBe('rgba(0, 0, 0, 0)');
      }
    });
  }

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/input/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(inputDemos.length);

    for (let i = 0; i < inputDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library fields, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre .ads-input input, .demo-pre .ads-input textarea').first()).toBeVisible();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/input/${String(i + 1).padStart(2, '0')}-${inputDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the API tables list the properties of the five components, the methods table the methods and the tokens table the design tokens', async ({ page }) => {
    await open(page, 'components/input/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'allowClear' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'InputTextArea API' }).getByRole('rowheader', { name: 'autoSize' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'InputPassword API' }).getByRole('rowheader', { name: 'visibilityToggle' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'InputSearch API' }).getByRole('rowheader', { name: 'enterButton' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'InputOTP API' }).getByRole('rowheader', { name: 'separator' })).toBeVisible();
    await expect(page.getByRole('table', { name: /Methods/ }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-input-border', exact: true })).toBeVisible();
  });

  test('is listed in the components menu', async ({ page }) => {
    await open(page, 'components/');
    await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('menuitem', { name: /^Input/ })).toBeVisible();
  });

  test('basic demo: typing updates the bound text and onchange reports each edit', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Basic');
    const field = demo.getByRole('textbox', { name: 'Name' });
    const status = demo.locator('.demo-pre').getByRole('status');
    // Typed key by key: `fill()` in Firefox acts like the end of an IME composition, which ends with a
    // `compositionend` event before the `input` one (the text and the number of calls are the same).
    await field.pressSequentially('Ada');
    await expect(demo).toContainText('The name is "Ada"');
    await expect(status).toHaveText('onchange("Ada", input)');
  });

  test('clear demo: the button empties the field, keeps focus in it and calls onclear', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Clear button');
    const field = demo.getByRole('textbox', { name: 'Clearable', exact: true });
    await expect(field).toHaveValue('Clear me');
    await field.locator('xpath=..').getByRole('button', { name: 'Clear' }).click();
    await expect(field).toHaveValue('');
    await expect(field).toBeFocused();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('onclear called 1 times');
  });

  test('count demo: the count follows the text and the browser stops it at maxlength', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Character count');
    const field = demo.getByRole('textbox', { name: 'Limited to 20' });
    await field.fill('x'.repeat(30));
    await expect(field).toHaveValue('x'.repeat(20));
    await expect(field.locator('xpath=..').locator('.ads-input-count')).toHaveText('20 / 20');
  });

  test('controlled demo: a refused edit puts the text back, Enter is reported', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Controlled input and Enter');
    const digits = demo.getByRole('textbox', { name: 'Digits only' });
    await digits.pressSequentially('12a3');
    await expect(digits).toHaveValue('123');
    const enter = demo.getByRole('textbox', { name: 'Press Enter' });
    await enter.fill('hello');
    await enter.press('Enter');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('Entered: hello');
  });

  test('password demo: the toggle shows the text and the controlled field follows its state', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Password');
    const field = demo.getByLabel('Password', { exact: true }).and(demo.locator('input'));
    await expect(field).toHaveAttribute('type', 'password');
    await field.locator('xpath=..').getByRole('button', { name: 'Show password' }).click();
    await expect(field).toHaveAttribute('type', 'text');
    await expect(demo.locator('.demo-pre').getByRole('status')).toContainText('toggled 1 times');
    const controlled = demo.getByLabel('Controlled password');
    await controlled.locator('xpath=..').getByRole('button', { name: 'Show password' }).click();
    await expect(controlled).toHaveAttribute('type', 'text');
    await expect(demo.locator('.demo-pre').getByRole('status')).toContainText('The password is shown');
  });

  test('search demo: Enter reports the text and the source; the spinner ignores a second search', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Search');
    const field = demo.getByRole('searchbox', { name: 'Search', exact: true });
    const status = demo.locator('.demo-pre').getByRole('status').first();
    const spinner = field.locator('xpath=..').locator('.ads-input-icon-loading');
    await field.fill('cats');
    // The demo "searches" for 1.5 seconds. Both Enter presses go in one round trip, so the second one lands inside
    // that time in every engine (WebKit needs about 300 ms per command and the test used to miss the window).
    const spinnerShown = await field.evaluate(async (element) => {
      const input = element as HTMLInputElement;
      const frame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));
      const enter = () => input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true }));
      enter();
      await frame();
      const shown = input.parentElement!.querySelector('.ads-input-icon-loading') !== null;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, 'dogs');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await frame();
      enter();
      return shown;
    });
    expect(spinnerShown).toBe(true);
    await expect(status).toHaveText('onsearch("cats", source: input)');
    await expect(spinner).toBeHidden({ timeout: 4000 });
    await expect(status).toHaveText('onsearch("cats", source: input)');
  });

  test('one-time code demo: typing fills the cells and onchange reports the whole code', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'One-time code');
    const group = demo.getByRole('group', { name: 'Verification code' });
    await group.getByRole('textbox').first().click();
    await page.keyboard.type('123456');
    await expect(demo).toContainText('The code is "123456"');
    await expect(demo.locator('.demo-pre').getByRole('status')).toContainText('onchange (all filled): "123456"');
  });

  test('autosize demo: the field grows with the text', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Auto size');
    const field = demo.getByRole('textbox', { name: 'Grows with the text' });
    const before = (await field.boundingBox())!.height;
    await field.fill('1\n2\n3\n4\n5\n6');
    await expect.poll(async () => (await field.boundingBox())!.height).toBeGreaterThan(before + 40);
  });

  test('native demo: a form submits the text of its fields and reset clears them', async ({ page }) => {
    await open(page, 'components/input/');
    const demo = demoOf(page, 'Forms and native attributes');
    await demo.getByRole('textbox', { name: 'Email' }).fill('ada@example.com');
    await demo.getByLabel('New password').fill('secret');
    await demo.getByRole('textbox', { name: 'About you' }).fill('Hello');
    await demo.getByRole('button', { name: 'Save' }).click();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText(
      'Submitted: [["email","ada@example.com"],["password","secret"],["about","Hello"],["age",""]]'
    );
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(demo.getByRole('textbox', { name: 'Email' })).toHaveValue('');
    await expect(demo.getByRole('textbox', { name: 'About you' })).toHaveValue('');
  });
});

test.describe('Space page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/space/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(spaceDemos.length);
    for (let i = 0; i < spaceDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre :is(.ads-space, .ads-space-compact)').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/space/${String(i + 1).padStart(2, '0')}-${spaceDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the API tables of the four components and the tokens table are on the page', async ({ page }) => {
    await open(page, 'components/space/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'separator' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'SpaceCompact API' }).getByRole('rowheader', { name: 'block' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'SpaceItem API' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'SpaceAddon API' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-space-gap-sm', exact: true })).toBeVisible();
  });

  for (const [label, viewport] of [['a desktop', { width: 1280, height: 900 }], ['a phone', { width: 390, height: 844 }]] as const) {
    test(`on ${label} no block sticks out of its example, and the joined controls overlap`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, 'components/space/');
      const wide = await page.locator('.demo-pre').evaluateAll((boxes) =>
        boxes.flatMap((box) => {
          const end = box.getBoundingClientRect().right;
          return Array.from(box.querySelectorAll('.ads-space, .ads-space-compact'))
            .filter((row) => row.getBoundingClientRect().right > end + 0.5)
            .map((row) => `${box.closest('section')?.id}: ${row.className}`);
        })
      );
      expect(wide).toEqual([]);
      const joined = demoOf(page, 'Compact').locator('.ads-space-compact').first();
      const field = await joined.locator('.ads-input').boundingBox();
      const button = await joined.getByRole('button', { name: 'Shorten' }).boundingBox();
      expect(button!.x).toBeCloseTo(field!.x + field!.width - 1, 0);
    });
  }

  test('the examples keep their own state, and the separator follows the added link', async ({ page }) => {
    await open(page, 'components/space/');
    const separator = demoOf(page, 'Separator');
    const first = separator.locator('.ads-space').first();
    await expect(first.locator('.ads-space-separator:visible')).toHaveCount(2);
    await separator.getByRole('checkbox', { name: 'Show the archive link' }).check();
    await expect(first.locator('.ads-space-separator:visible')).toHaveCount(3);
    await expect(separator.locator('.ads-space').nth(1).locator('.ads-space-separator:visible')).toHaveCount(2);
    // The preview of an example: the code block under it has a status of its own.
    const addon = demoOf(page, 'Addon').locator('.demo-pre');
    await addon.getByRole('textbox', { name: 'Site name' }).fill('shop');
    await expect(addon.getByRole('status')).toHaveText('https://shop.example.com');
    await expect(addon.getByRole('textbox', { name: 'Amount' })).toHaveValue('');
    const nested = demoOf(page, 'Nested and wrapped').locator('.demo-pre');
    await nested.getByRole('button', { name: 'More' }).click();
    await page.getByRole('menuitem', { name: 'Save a copy' }).click();
    await expect(nested.getByRole('status')).toHaveText('copy');
  });
});

test.describe('DatePicker page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const panel = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
  /** A day of the shown month, by its number. */
  const day = (page: Page, number: number) =>
    panel(page).locator('.ads-picker-cell-in-view').filter({ hasText: new RegExp(`^${number}$`) }).first();

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/date-picker/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(datePickerDemos.length);
    for (let i = 0; i < datePickerDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-picker').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/date-picker/${String(i + 1).padStart(2, '0')}-${datePickerDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the API tables, the methods and the tokens are on the page', async ({ page }) => {
    await open(page, 'components/date-picker/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'needConfirm', exact: true })).toBeVisible();
    await expect(page.getByRole('table', { name: 'DateRangePicker' }).getByRole('rowheader', { name: 'allowEmpty' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'TimeOptions' }).getByRole('rowheader', { name: 'use12Hours' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'DatePickerLocale' }).getByRole('rowheader', { name: 'patterns' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'Methods' }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-picker-panel-width' })).toBeVisible();
  });

  for (const [label, viewport] of [['a desktop', { width: 1280, height: 900 }], ['a phone', { width: 390, height: 844 }]] as const) {
    test(`on ${label} no field sticks out of its example`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, 'components/date-picker/');
      const wide = await page.locator('.demo-pre').evaluateAll((boxes) =>
        boxes.flatMap((box) => {
          const end = box.getBoundingClientRect().right;
          return Array.from(box.querySelectorAll('.ads-picker, .ads-space-compact, .row'))
            .filter((item) => item.getBoundingClientRect().right > end + 0.5)
            .map((item) => `${box.closest('section')?.id}: ${item.className}`);
        })
      );
      expect(wide).toEqual([]);
    });
  }

  // The site styles the native inputs of its examples; that must not draw a second frame inside a picker.
  test('the inputs of the pickers keep the look the library gives them', async ({ page }) => {
    await open(page, 'components/date-picker/');
    const inputs = page.locator('.demo-pre input.ads-picker-input');
    expect(await inputs.count()).toBeGreaterThan(20);
    const framed = await inputs.evaluateAll((all) =>
      all.filter((input) => getComputedStyle(input).borderTopWidth !== '0px' || getComputedStyle(input).paddingLeft !== '0px').map((input) => input.closest('section')?.id)
    );
    expect(framed).toEqual([]);
  });

  test('a date chosen in one example changes only that one', async ({ page }) => {
    await open(page, 'components/date-picker/');
    const basic = demoOf(page, 'Basic').locator('.demo-pre');
    await basic.getByRole('combobox').click();
    await day(page, 15).click();
    await expect(basic.getByRole('status')).not.toHaveText('Chosen: nothing');
    await expect(basic.getByRole('combobox')).toHaveValue(/-15$/);
    for (const field of await demoOf(page, 'Week, month, quarter, year').locator('.demo-pre').getByRole('combobox').all()) await expect(field).toHaveValue('');
    await expect(demoOf(page, 'Quick choices').locator('.demo-pre').getByRole('status')).toHaveText('Due: not set');
  });

  test('a range chosen in its example shows both ends and the last one chosen', async ({ page }) => {
    await page.goto('components/date-picker/');
    const range = demoOf(page, 'Range').locator('.demo-pre');
    await activatePreview(range);
    const [start, end] = [range.getByRole('combobox').first(), range.getByRole('combobox').last()];
    await start.click();
    await day(page, 10).click();
    await expect(end).toBeFocused();
    await day(page, 20).click();
    await expect(start).toHaveValue(/-10$/);
    await expect(end).toHaveValue(/-20$/);
    await expect(range.getByRole('status').first()).toContainText(' – ');
    await expect(range.getByRole('status').last()).toContainText('Last end chosen, end:');
    const contract = demoOf(page, 'The ends of a range').locator('.demo-pre').getByRole('group', { name: 'Contract' });
    for (const field of await contract.getByRole('combobox').all()) await expect(field).toHaveValue('');
  });

  test('the seven days of the short trip hold, also when one end of a chosen range is changed', async ({ page }) => {
    await page.goto('components/date-picker/');
    const preview = demoOf(page, 'The ends of a range').locator('.demo-pre');
    await activatePreview(preview);
    const trip = preview.getByRole('group', { name: 'Short trip' });
    const [start, end] = [trip.getByRole('combobox').first(), trip.getByRole('combobox').last()];
    const cellOf = (number: number) => day(page, number);
    await start.click();
    await cellOf(10).click();
    // Seven days with both ends: the sixth day after the start is the last one.
    await expect(cellOf(16)).not.toHaveAttribute('aria-disabled', 'true');
    await expect(cellOf(17)).toHaveAttribute('aria-disabled', 'true');
    await cellOf(14).click();
    await expect(end).toHaveValue(/-14$/);
    // A new end far from the start kept from before: the start is asked again, and leaving brings the old range back.
    await end.click();
    await cellOf(28).click();
    await expect(start).toBeFocused();
    await expect(start).toHaveValue('');
    await expect(cellOf(21)).toHaveAttribute('aria-disabled', 'true');
    await page.getByRole('heading', { level: 1 }).click();
    await expect(start).toHaveValue(/-10$/);
    await expect(end).toHaveValue(/-14$/);
  });

  test('the several dates of one unit are not the ones of another', async ({ page }) => {
    await open(page, 'components/date-picker/');
    const many = demoOf(page, 'Several dates').locator('.demo-pre');
    await expect(many.getByRole('status')).toHaveText('2 chosen');
    const second = many.locator('.field').nth(1);
    const before = await second.innerText();
    await many.getByRole('combobox', { name: 'Training days' }).click();
    await day(page, 28).click();
    await expect(many.getByRole('status')).toHaveText('3 chosen');
    expect(await second.innerText()).toBe(before);
  });

  test('the language example speaks Russian and Chinese', async ({ page }) => {
    await open(page, 'components/date-picker/');
    const language = demoOf(page, 'Language').locator('.demo-pre');
    await expect(language.getByRole('combobox', { name: 'Дата начала' })).toBeVisible();
    await language.getByRole('combobox', { name: 'Дата' , exact: true }).click();
    await expect(panel(page).getByRole('columnheader').first()).toHaveText('пн');
    await page.keyboard.press('Escape');
    await language.getByRole('combobox', { name: '日期' }).click();
    await expect(panel(page).getByRole('button', { name: '今天' })).toBeVisible();
  });
});

test.describe('TimePicker page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const panel = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
  const option = (page: Page, column: string, text: string) =>
    panel(page).getByRole('listbox', { name: column, exact: true }).getByRole('option', { name: text, exact: true });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/time-picker/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(timePickerDemos.length);
    for (let i = 0; i < timePickerDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-time-picker').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/time-picker/${String(i + 1).padStart(2, '0')}-${timePickerDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the API tables, the methods and the tokens are on the page', async ({ page }) => {
    await open(page, 'components/time-picker/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'changeOnScroll', exact: true })).toBeVisible();
    await expect(page.getByRole('table', { name: 'TimeRangePicker' }).getByRole('rowheader', { name: 'allowEmpty' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'Methods' }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-time-picker-column-height' })).toBeVisible();
  });

  for (const [label, viewport] of [['a desktop', { width: 1280, height: 900 }], ['a phone', { width: 390, height: 844 }]] as const) {
    test(`on ${label} no field sticks out of its example`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, 'components/time-picker/');
      const wide = await page.locator('.demo-pre').evaluateAll((boxes) =>
        boxes.flatMap((box) => {
          const end = box.getBoundingClientRect().right;
          return Array.from(box.querySelectorAll('.ads-picker, .ads-space-compact'))
            .filter((item) => item.getBoundingClientRect().right > end + 0.5)
            .map((item) => `${box.closest('section')?.id}: ${item.className}`);
        })
      );
      expect(wide).toEqual([]);
    });
  }

  test('the inputs of the pickers keep the look the library gives them', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const inputs = page.locator('.demo-pre input.ads-picker-input');
    expect(await inputs.count()).toBeGreaterThan(20);
    const framed = await inputs.evaluateAll((all) =>
      all.filter((input) => getComputedStyle(input).borderTopWidth !== '0px' || getComputedStyle(input).paddingLeft !== '0px').map((input) => input.closest('section')?.id)
    );
    expect(framed).toEqual([]);
  });

  test('a time chosen in one example changes only that one', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const basic = demoOf(page, 'Basic').locator('.demo-pre');
    await basic.getByRole('combobox').click();
    await option(page, 'Hour', '07').click();
    await panel(page).getByRole('button', { name: 'OK' }).click();
    await expect(basic.getByRole('status')).toHaveText('Value: 07:00:00');
    for (const field of await demoOf(page, 'Steps').locator('.demo-pre').getByRole('combobox').all()) await expect(field).toHaveValue('');
    await expect(demoOf(page, 'OK and Now').locator('.demo-pre').getByRole('status')).toHaveText('Value: nothing');
    await expect(demoOf(page, 'Change on scroll').locator('.demo-pre').getByRole('status')).toHaveText('Value: nothing');
  });

  test('the column the wheel brought to rest chooses in the example of changeOnScroll', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const demo = demoOf(page, 'Change on scroll').locator('.demo-pre');
    await demo.getByRole('combobox', { name: 'Scrolled', exact: true }).click();
    await panel(page).getByRole('listbox', { name: 'Hour' }).hover();
    await page.mouse.wheel(0, 150);
    await expect(demo.getByRole('status')).not.toHaveText('Value: nothing');
    await expect(demo.getByRole('combobox', { name: 'Scrolled and confirmed' })).toHaveValue('');
  });

  test('a range chosen in its example shows both ends, and the other ranges stay empty', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const range = demoOf(page, 'Range').locator('.demo-pre');
    const [start, end] = [range.getByRole('combobox').first(), range.getByRole('combobox').last()];
    await start.click();
    await option(page, 'Hour', '09').click();
    await panel(page).getByRole('button', { name: 'OK' }).click();
    await expect(end).toBeFocused();
    await option(page, 'Hour', '17').click();
    await panel(page).getByRole('button', { name: 'OK' }).click();
    await expect(range.getByRole('status').first()).toHaveText('09:00 – 17:00');
    await expect(range.getByRole('status').last()).toContainText('Last end chosen, end:');
    for (const field of await demoOf(page, 'Quick choices of a range').locator('.demo-pre').getByRole('combobox').all()) await expect(field).toHaveValue('');
  });

  test('the language example speaks Russian and Chinese', async ({ page }) => {
    await open(page, 'components/time-picker/');
    const language = demoOf(page, 'Language').locator('.demo-pre');
    await expect(language.getByRole('combobox', { name: 'Время начала' })).toBeVisible();
    await expect(language.getByRole('combobox', { name: 'Время', exact: true })).toHaveValue('9:05 утра');
    await language.getByRole('combobox', { name: '时间' }).click();
    await expect(panel(page).getByRole('button', { name: '此刻' })).toBeVisible();
  });
});

test.describe('Select page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const panel = (page: Page) => page.locator('.ads-popup:not([hidden])').last();

  // The site styles native inputs in the examples of other components; that must not reach the search field of a Select.
  for (const theme of ['light', 'dark'] as const) {
    test(`the search input of a Select has no border, padding or background of its own (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await open(page, 'components/select/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const inputs = await page.evaluate(() =>
        [...document.querySelectorAll('.demo-pre input.ads-select-input')].map((control) => {
          const own = getComputedStyle(control);
          return { border: own.borderTopWidth, padding: own.paddingLeft, background: own.backgroundColor };
        })
      );
      expect(inputs.length).toBeGreaterThan(5);
      for (const input of inputs) expect(input).toEqual({ border: '0px', padding: '0px', background: 'rgba(0, 0, 0, 0)' });
    });
  }

  test('the list example: the button of the page opens the list, a press elsewhere closes it and is reported', async ({ page }) => {
    await page.goto('components/select/');
    const demo = demoOf(page, 'The list').locator('.demo-pre');
    await activatePreview(demo);
    const button = demo.getByRole('button', { name: 'Open from the page' });
    const field = demo.getByRole('combobox', { name: 'Controlled list' });
    await button.click();
    await expect(field).toHaveAttribute('aria-expanded', 'true');
    await expect(demo.getByRole('status')).toHaveText('nothing yet');
    await page.locator('h1').click();
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await expect(demo.getByRole('status')).toHaveText('onopenchange(false)');
    await button.click();
    await expect(field).toHaveAttribute('aria-expanded', 'true');
    await button.click();
    await expect(field).toHaveAttribute('aria-expanded', 'true');
  });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/select/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(selectDemos.length);

    for (let i = 0; i < selectDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library fields, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre .ads-select [role=combobox]').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/select/${String(i + 1).padStart(2, '0')}-${selectDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the API tables list the properties of Select, SelectOption and SelectOptGroup, the methods table the methods and the tokens table the design tokens', async ({ page }) => {
    await open(page, 'components/select/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'popupMatchSelectWidth' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'SelectOption API' }).getByRole('rowheader', { name: 'value' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'SelectOptGroup API' }).getByRole('rowheader', { name: 'label' })).toBeVisible();
    await expect(page.getByRole('table', { name: /Methods/ }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-select-option-height', exact: true })).toBeVisible();
  });

  test('is listed in the components menu', async ({ page }) => {
    await open(page, 'components/');
    await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('menuitem', { name: /^Select/ })).toBeVisible();
  });

  test('the responsive tags example: one row that follows the width of the field, on a desktop and a phone', async ({ page }) => {
    const demo = demoOf(page, 'Responsive tags');
    const fields = demo.locator('.ads-select');
    const heights = () => fields.evaluateAll((all) => all.map((field) => field.getBoundingClientRect().height));
    const shown = (name: string) => demo.getByRole('combobox', { name }).locator('xpath=ancestor::div[contains(@class, "ads-select-content")]').locator('[data-ads-tag]:not([data-ads-hidden])');
    // Below 400 px a medium field is 28 px high (specs/narrow-screens.md, N2).
    for (const [viewport, high] of [[{ width: 1280, height: 800 }, 32], [{ width: 390, height: 800 }, 28]] as const) {
      await page.setViewportSize(viewport);
      await open(page, 'components/select/');
      await activatePreview(demo.locator('.demo-pre'));
      await expect.poll(heights, `${viewport.width}px`).toEqual([high, high]);
      // Eight names do not fit: the rest of them wait in the last tag, and nothing leaves the screen.
      await expect(demo.locator('[data-ads-rest]:not([data-ads-hidden])')).toHaveCount(2);
      const right = await demo.locator('.demo-pre').evaluate((box) => box.getBoundingClientRect().right);
      for (const field of await fields.all()) expect((await field.boundingBox())!.x + (await field.boundingBox())!.width).toBeLessThanOrEqual(right + 0.5);
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    // The box that can be resized by hand: wider, more tags; narrower, none.
    const box = demo.locator('.resizable');
    await box.evaluate((element: HTMLElement) => (element.style.width = '140px'));
    await expect(shown('Team')).toHaveCount(0);
    await expect.poll(heights).toEqual([32, 32]);
    // As wide as the demo allows: tags come back.
    await box.evaluate((element: HTMLElement) => (element.style.width = '600px'));
    await expect.poll(() => shown('Team').count()).toBeGreaterThan(0);
    await expect.poll(heights).toEqual([32, 32]);
    // The two fields have a state of their own.
    await demo.getByRole('button', { name: 'Clear' }).first().click({ force: true });
    await expect(shown('Reviewers').first()).toBeAttached();
  });

  test('the basic example: opening, choosing an option and the callback', async ({ page }) => {
    await open(page, 'components/select/');
    const demo = demoOf(page, 'Basic');
    await demo.getByRole('combobox', { name: 'City' }).click();
    await expect(panel(page)).toBeVisible();
    await panel(page).getByRole('option', { name: 'Tashkent' }).click();
    await expect(demo.getByRole('combobox', { name: 'City' })).toContainText('Tashkent');
    await expect(demo.locator('.demo-pre [role=status]')).toHaveText('onchange("tashkent", {"value":"tashkent","label":"Tashkent"})');
  });

  test('the search example filters the list and reports the number of matches', async ({ page }) => {
    await open(page, 'components/select/');
    const demo = demoOf(page, 'Search');
    const field = demo.getByRole('combobox', { name: 'Person' });
    await field.click();
    await page.keyboard.type('comp');
    await expect(panel(page).getByRole('option')).toHaveCount(2);
    await expect(panel(page).locator('.ads-select-sr')).toHaveText('2 found');
    await page.keyboard.press('Enter');
    await expect(field).toHaveValue('');
    await expect(demo.locator('.demo-pre [role=status]')).toHaveText('onsearch("")');
  });

  test('the panel is not cut off by the example around it, and the field keeps its size while it is open', async ({ page }) => {
    await open(page, 'components/select/');
    const field = demoOf(page, 'Basic').getByRole('combobox', { name: 'City' });
    const root = field.locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " ads-select ")][1]');
    const before = await root.boundingBox();
    await field.click();
    await expect(panel(page)).toBeVisible();
    const panelBox = await panel(page).boundingBox();
    expect(await root.boundingBox()).toEqual(before);
    // The panel is a child of the body, so the overflow of the example does not clip it.
    expect(await panel(page).evaluate((element) => element.parentElement === document.body)).toBe(true);
    expect(panelBox!.height).toBeGreaterThan(100);
  });

  test('the custom content example: a press in the footer of the list keeps the list open and the focus in the field', async ({ page }) => {
    await open(page, 'components/select/');
    const demo = demoOf(page, 'Custom content');
    const field = demo.getByRole('combobox', { name: 'With a footer' });
    await field.click();
    await panel(page).getByRole('button', { name: /Add a person/ }).click();
    await expect(panel(page).getByRole('button', { name: 'Add a person (1)' })).toBeVisible();
    expect(await field.evaluate((element) => element === document.activeElement)).toBe(true);
  });

  test('the markup example: an inserted option appears in its place and the group can be reversed', async ({ page }) => {
    await open(page, 'components/select/');
    const demo = demoOf(page, 'Options as children');
    await demo.getByRole('button', { name: 'Insert an option' }).click();
    await demo.getByRole('button', { name: 'Reverse the group' }).click();
    await demo.getByRole('combobox', { name: 'Options as markup' }).click();
    const texts = (await panel(page).getByRole('option').allTextContents()).map((text) => text.trim());
    expect(texts.slice(0, 5)).toEqual(['Option A', 'Inserted in the middle', 'Option D', 'Option C', 'Option B']);
  });
});

test.describe('Checkbox page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/checkbox/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(checkboxDemos.length);

    for (let i = 0; i < checkboxDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library checkboxes, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre label.ads-checkbox').first()).toBeVisible();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/checkbox/${String(i + 1).padStart(2, '0')}-${checkboxDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic demo: a click, a click on the text and the keyboard toggle the checkbox and report the new value', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Basic');
    const box = demo.getByRole('checkbox', { name: 'Remember me' });
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(box).toBeChecked();
    await box.click();
    await expect(box).not.toBeChecked();
    await expect(status).toHaveText('onchange(false)');
    await expect(demo).toContainText('The box is unchecked');
    await demo.locator('.ads-checkbox-label').click();
    await expect(box).toBeChecked();
    await page.keyboard.press('Space');
    await expect(box).not.toBeChecked();
    await expect(status).toHaveText('onchange(false)');
  });

  test('disabled demo: the checkboxes cannot be used until they are enabled', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Disabled');
    const named = (name: string) => demo.getByRole('checkbox', { name, exact: true });
    await expect(named('Checked')).toBeDisabled();
    await expect(named('Checked')).toBeChecked();
    await demo.getByRole('button', { name: 'Toggle disabled' }).click();
    await expect(named('Checked')).toBeEnabled();
    await named('Unchecked').click();
    await expect(named('Unchecked')).toBeChecked();
    expect(await named('Indeterminate').ariaSnapshot()).toContain('[checked=mixed]');
  });

  test('control demo: the parent refuses a change until the terms are accepted, and the box goes back', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Control by the parent');
    const feature = demo.getByRole('checkbox', { name: 'Enable the feature' });
    const lock = demo.getByRole('checkbox', { name: 'Lock the setting' });

    await feature.click();
    await lock.click();
    await expect(feature).not.toBeChecked();
    await expect(lock).not.toBeChecked();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('disabled, refused: 1');

    await demo.getByRole('checkbox', { name: 'I accept the terms' }).check();
    await feature.click();
    await lock.click();
    await expect(feature).toBeChecked();
    await expect(lock).toBeChecked();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('enabled, refused: 1');
  });

  test('check all demo: the first control is indeterminate, checks everything, then clears everything', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Check all');
    const all = demo.getByRole('checkbox', { name: 'Check all' });
    const status = demo.locator('.demo-pre').getByRole('status');
    expect(await all.ariaSnapshot()).toContain('[checked=mixed]');
    await expect(status).toHaveText('Selected: Apple');
    await all.click();
    await expect(status).toHaveText('Selected: Apple, Pear, Orange');
    await expect(all).toBeChecked();
    await demo.getByRole('checkbox', { name: 'Pear' }).click();
    await expect(status).toHaveText('Selected: Apple, Orange');
    expect(await all.ariaSnapshot()).toContain('[checked=mixed]');
    await all.click();
    await all.click();
    await expect(status).toHaveText('Selected: nothing');
    await expect(all).not.toBeChecked();
  });

  test('group demo: a click toggles an option, the group reports the array and a disabled option stays off', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Checkbox group');
    const fruits = demo.getByRole('group', { name: 'Fruits', exact: true });
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(fruits.getByRole('checkbox', { name: 'Apple' })).toBeChecked();
    await fruits.getByRole('checkbox', { name: 'Orange' }).click();
    await expect(status).toHaveText('onchange([Apple, Orange])');
    await fruits.getByRole('checkbox', { name: 'Pear' }).click();
    await expect(status).toHaveText('onchange([Apple, Pear, Orange])');

    const extras = demo.getByRole('group', { name: 'Extras' });
    await expect(extras.getByRole('checkbox', { name: 'Plum' })).toBeDisabled();
    await extras.getByRole('checkbox', { name: 'Pear' }).click();
    await expect(status).toHaveText('pear: true');
    await expect(extras.locator('label[title="Juicy"]')).toHaveCount(1);
    for (const input of await demo.getByRole('group', { name: 'Disabled fruits' }).getByRole('checkbox').all()) {
      await expect(input).toBeDisabled();
    }
  });

  test('layout demo: checkboxes in a grid share the group state', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Custom layout');
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(status).toHaveText('Selected: mon, wed');
    await demo.getByRole('checkbox', { name: 'Tuesday' }).click();
    await expect(status).toHaveText('Selected: mon, tue, wed');
    await expect(demo.getByRole('checkbox', { name: 'Friday (closed)' })).toBeDisabled();
  });

  test('labels demo: a click on the label text or on an external label toggles the checkbox', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Accessible name');
    const sound = demo.getByRole('checkbox', { name: 'Sound' });
    await expect(sound).toBeChecked();
    await demo.locator('label[for="sound"]').click();
    await expect(sound).not.toBeChecked();
    await demo.locator('.demo-pre').getByText('Wi-Fi', { exact: true }).click();
    await expect(demo.getByRole('checkbox', { name: 'Wi-Fi' })).toBeChecked();
    await expect(demo.getByRole('checkbox', { name: 'Bluetooth' })).toHaveAccessibleDescription('Needed for headphones');
  });

  test('forms demo: the required box blocks the submit, only the checked ones are sent, reset clears the state', async ({ page }) => {
    await open(page, 'components/checkbox/');
    const demo = demoOf(page, 'Forms and native attributes');
    const result = demo.locator('.demo-pre').getByRole('status');
    const terms = demo.getByRole('checkbox', { name: 'I accept the terms' });

    await demo.getByRole('button', { name: 'Save' }).click(); // the unchecked required box blocks the submit
    await expect(result).toHaveText('');
    await terms.check();
    await demo.getByRole('button', { name: 'Save' }).click();
    await expect(result).toHaveText('Submitted: [["terms","accepted"]]');
    await demo.getByRole('checkbox', { name: 'news' }).check();
    await demo.getByRole('button', { name: 'Save' }).click();
    await expect(result).toHaveText('Submitted: [["terms","accepted"],["topic","news"]]');

    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(result).toHaveText('');
    await expect(terms).not.toBeChecked();
    await expect(demo.getByRole('checkbox', { name: 'news' })).not.toBeChecked();
    // The state and the view still agree after a reset: one click checks the box again.
    await terms.click();
    await expect(terms).toBeChecked();
  });

  test('the API tables list the properties of both components, the methods table the methods and the tokens table the design tokens', async ({ page }) => {
    await open(page, 'components/checkbox/');
    await expect(page.getByRole('table', { name: 'API', exact: true }).getByRole('rowheader', { name: 'indeterminate' })).toBeVisible();
    await expect(page.getByRole('table', { name: 'CheckboxGroup API' }).getByRole('rowheader', { name: 'options' })).toBeVisible();
    await expect(page.getByRole('table', { name: /Methods/ }).getByRole('rowheader', { name: 'focus' })).toBeVisible();
    await expect(page.getByRole('table', { name: /tokens/i }).getByRole('rowheader', { name: '--ads-checkbox-checked-bg', exact: true })).toBeVisible();
  });

  test('is listed in the components menu', async ({ page }) => {
    await open(page, 'components/');
    await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('menuitem', { name: /^Checkbox/ })).toBeVisible();
  });
});

test.describe('Radio page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/radio/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(radioDemos.length);

    for (let i = 0; i < radioDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library radios, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre label.ads-radio, .demo-pre label.ads-radio-button').first()).toBeVisible();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/radio/${String(i + 1).padStart(2, '0')}-${radioDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic demo: a click and a click on the text select the radio and report true, and a second click calls nothing', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Basic');
    const radio = demo.getByRole('radio', { name: 'Send me the newsletter' });
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(radio).not.toBeChecked();
    await expect(status).toHaveText('no change yet');
    await radio.click();
    await expect(radio).toBeChecked();
    await expect(status).toHaveText('onchange(true)');
    await expect(demo).toContainText('The radio is selected');
    await demo.locator('.ads-radio-label').click();
    await expect(radio).toBeChecked();
    await expect(status).toHaveText('onchange(true)');
  });

  test('disabled demo: the radios cannot be used until they are enabled', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Disabled');
    const named = (name: string) => demo.getByRole('radio', { name, exact: true });
    await expect(named('Not selected')).toBeDisabled();
    await expect(named('Selected')).toBeChecked();
    await expect(named('Pear (out of stock)')).toBeDisabled();
    await expect(named('Orange')).toBeEnabled();
    await demo.getByRole('button', { name: 'Enable' }).click();
    await expect(named('Not selected')).toBeEnabled();
    await named('Not selected').click();
    await expect(named('Not selected')).toBeChecked();
  });

  test('group demo: a click selects one radio and moves the selection; the arrow keys move and select', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Radio group');
    const group = demo.getByRole('radiogroup', { name: 'Fruit' });
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(group.getByRole('radio', { name: 'Apple' })).toBeChecked();
    await group.getByRole('radio', { name: 'Pear' }).click();
    await expect(group.getByRole('radio', { name: 'Pear' })).toBeChecked();
    await expect(group.getByRole('radio', { name: 'Apple' })).not.toBeChecked();
    await expect(status).toHaveText('onchange(Pear)');
    await expect(demo).toContainText('The value is Pear');
    await page.keyboard.press('ArrowDown');
    await expect(group.getByRole('radio', { name: 'Orange' })).toBeChecked();
    await expect(group.getByRole('radio', { name: 'Orange' })).toBeFocused();
    // Up from the last radio, with no wrap around: the ends of a group are the platform's, and WebKit stops there.
    await page.keyboard.press('ArrowUp');
    await expect(group.getByRole('radio', { name: 'Pear' })).toBeChecked();
    await expect(status).toHaveText('onchange(Pear)');
  });

  test('options demo: a boolean value stays a boolean and the option onchange runs', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Options');
    await expect(demo.getByRole('radio', { name: 'No' })).toBeChecked();
    await demo.getByRole('radio', { name: 'Yes' }).click();
    await expect(demo.getByRole('radio', { name: 'Yes' })).toBeChecked();
    await expect(demo.getByRole('radio', { name: 'Plum' })).toBeDisabled();
    const extras = demo.getByRole('radiogroup', { name: 'Extras' });
    await extras.getByRole('radio', { name: 'Pear' }).click();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('pear: true');
    await expect(extras.getByRole('radio', { name: 'Pear' })).toHaveAttribute('required', '');
  });

  test('button demo: a click selects a button, a disabled one stays off, and the solid group fills the checked button', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Radio button');
    const outline = demo.getByRole('radiogroup', { name: 'City', exact: true });
    await expect(outline.getByRole('radio', { name: 'Hangzhou' })).toBeChecked();
    await outline.getByRole('radio', { name: 'Shanghai' }).click();
    await expect(outline.getByRole('radio', { name: 'Shanghai' })).toBeChecked();
    await expect(outline.getByRole('radio', { name: 'Beijing' })).toBeDisabled();
    // The groups do not share a value: the solid group keeps its own selection (Shanghai), drawn with a fill.
    const solid = demo.getByRole('radiogroup', { name: 'City, solid' });
    await expect(solid.getByRole('radio', { name: 'Shanghai' })).toBeChecked();
    await solid.getByRole('radio', { name: 'Chengdu' }).click({ force: true });
    await expect(solid.getByRole('radio', { name: 'Chengdu' })).toBeChecked();
    await expect(outline.getByRole('radio', { name: 'Shanghai' })).toBeChecked();
    // The fill changes over 0.2 s after the click, and the first frame still has the old color (white in WebKit): wait for the final
    // color instead of reading it once.
    const checked = solid.locator('label.ads-radio-button-checked');
    await expect(checked).toHaveCount(1);
    await expect(checked).not.toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(checked).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  });

  test('size demo: the buttons are 40, 32 and 24 px high, and the aliases are the medium size', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Size');
    const height = async (name: string) => (await demo.getByRole('radiogroup', { name, exact: true }).locator('label').first().boundingBox())!.height;
    expect(await height('Large')).toBe(40);
    expect(await height('Medium')).toBe(32);
    expect(await height('Small')).toBe(24);
    expect(await height('Default (medium)')).toBe(32);
    // Each group has its own selection: choosing in one leaves the others alone.
    await demo.getByRole('radiogroup', { name: 'Large', exact: true }).getByRole('radio', { name: 'Beijing' }).click({ force: true });
    await expect(demo.getByRole('radiogroup', { name: 'Large', exact: true }).getByRole('radio', { name: 'Beijing' })).toBeChecked();
    await expect(demo.getByRole('radiogroup', { name: 'Medium', exact: true }).getByRole('radio', { name: 'Hangzhou' })).toBeChecked();
    await expect(demo.getByRole('radiogroup', { name: 'Small', exact: true }).getByRole('radio', { name: 'Hangzhou' })).toBeChecked();
  });

  test('layout demo: the vertical groups stack their items, block fills the width, and the grid shares one group', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Layout');
    const vertical = demo.getByRole('radiogroup', { name: 'Vertical', exact: true }).locator('label');
    const [first, second] = [await vertical.nth(0).boundingBox(), await vertical.nth(1).boundingBox()];
    expect(second!.y).toBeGreaterThan(first!.y + first!.height - 1);
    expect(Math.abs(second!.x - first!.x)).toBeLessThan(1);
    const shorthand = demo.getByRole('radiogroup', { name: 'Vertical buttons' }).locator('label');
    expect((await shorthand.nth(1).boundingBox())!.y).toBeGreaterThan((await shorthand.nth(0).boundingBox())!.y + 20);
    const block = demo.getByRole('radiogroup', { name: 'Block' });
    const [group, parent] = [await block.boundingBox(), await demo.locator('.demo-pre').boundingBox()];
    expect(group!.width).toBeGreaterThan(parent!.width - 60);
    await demo.getByRole('radio', { name: 'Bottom right' }).click();
    await expect(demo.getByRole('radio', { name: 'Bottom right' })).toBeChecked();
    await expect(demo.getByRole('radio', { name: 'Top left' })).not.toBeChecked();
  });

  test('controlled demo: the parent refuses a choice and the previous radio is put back; the plan can be cleared', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Controlled');
    const plan = demo.getByRole('radiogroup', { name: 'Plan' });
    const status = demo.locator('.demo-pre').getByRole('status');
    await expect(plan.getByRole('radio', { name: 'Free' })).toBeChecked();
    await plan.getByRole('radio', { name: 'Team (needs the terms)' }).click();
    await expect(plan.getByRole('radio', { name: 'Free' })).toBeChecked();
    await expect(plan.getByRole('radio', { name: 'Team (needs the terms)' })).not.toBeChecked();
    await expect(status).toHaveText('Plan: free, refused 1 times');
    await demo.getByRole('radio', { name: 'I accept the terms' }).check();
    await plan.getByRole('radio', { name: 'Team (needs the terms)' }).click();
    await expect(plan.getByRole('radio', { name: 'Team (needs the terms)' })).toBeChecked();
    await expect(status).toHaveText('Plan: team, refused 1 times');
    await demo.getByRole('button', { name: 'Clear the plan' }).click();
    await expect(plan.getByRole('radio', { name: 'Free' })).not.toBeChecked();
    await expect(plan.getByRole('radio', { name: 'Team (needs the terms)' })).not.toBeChecked();
    await expect(status).toHaveText('Plan: none, refused 1 times');
  });

  test('labels demo: every way of naming a radio and a group works', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Names and labels');
    for (const name of ['Visible text', 'Hidden label', 'Named by a heading', 'External label', 'Wi-Fi']) {
      await expect(demo.getByRole('radio', { name, exact: true }), name).toBeVisible();
    }
    await demo.locator('.demo-pre').getByText('External label').click();
    await expect(demo.getByRole('radio', { name: 'External label' })).toBeChecked();
    await expect(demo.getByRole('radiogroup', { name: 'Pick a colour' })).toBeVisible();
  });

  test('native demo: the named group and the radio are submitted, the unnamed group is not, and reset clears the state', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Forms and native attributes');
    const status = demo.locator('.demo-pre').getByRole('status');
    await demo.getByRole('radio', { name: 'M', exact: true }).click();
    await demo.getByRole('radio', { name: 'Gift wrap' }).check();
    await demo.getByRole('radio', { name: 'b', exact: true }).click();
    await demo.getByRole('button', { name: 'Save' }).click();
    await expect(status).toHaveText('Submitted: [["size","M"],["gift","yes"]]');
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(status).toHaveText('');
    await expect(demo.getByRole('radio', { name: 'M', exact: true })).not.toBeChecked();
    await expect(demo.getByRole('radio', { name: 'Gift wrap' })).not.toBeChecked();
  });

  test('keyboard demo: a group is one Tab stop on the selected radio, and two groups never trade focus', async ({ page }) => {
    await open(page, 'components/radio/');
    const demo = demoOf(page, 'Keyboard');
    const first = demo.getByRole('radiogroup', { name: 'First group' });
    const second = demo.getByRole('radiogroup', { name: 'Second group' });
    await demo.getByLabel('Before the groups').focus();
    await page.keyboard.press('Tab');
    await expect(first.getByRole('radio', { name: 'Apple' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(first.getByRole('radio', { name: 'Pear' })).toBeChecked();
    // The single Tab stop: the next Tab leaves the first group (nothing is checked in the second, so its first radio gets it).
    await page.keyboard.press('Tab');
    await expect(second.getByRole('radio', { name: 'Red' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(second.getByRole('radio', { name: 'Green' })).toBeChecked();
    await expect(first.getByRole('radio', { name: 'Pear' })).toBeChecked();
    // Back into the first group with Shift+Tab: the focus lands on the checked radio, not on the first.
    await page.keyboard.press('Shift+Tab');
    await expect(first.getByRole('radio', { name: 'Pear' })).toBeFocused();
  });
});

test.describe('Popover page', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/popover/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(popoverDemos.length);

    for (let i = 0; i < popoverDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-popover-trigger').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/popover/${String(i + 1).padStart(2, '0')}-${popoverDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('keyboard example: Enter puts focus in the field, Escape gives it back, Save reports and closes', async ({ page }) => {
    await open(page, 'components/popover/');
    const demo = demoOf(page, 'Keyboard and focus').locator('.demo-pre');
    const rename = demo.getByRole('button', { name: 'Rename' });
    await rename.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Rename' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'New name' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(rename).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.type('Draft');
    await dialog.getByRole('button', { name: 'Save' }).click();
    await expect(dialog).toBeHidden();
    await expect(demo.getByRole('status')).toHaveText('saved: Draft');
  });

  test('controlled example: the Close button in the card closes it, and the status shows only the changes of the user', async ({ page }) => {
    await open(page, 'components/popover/');
    const demo = demoOf(page, 'Controlling the close').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Click me' }).click();
    const dialog = page.getByRole('dialog', { name: 'Title' });
    await expect(dialog).toBeVisible();
    await expect(demo.getByRole('status')).toHaveText('onopenchange(true)');
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
    await expect(demo.getByRole('status')).toHaveText('onopenchange(true)');
  });

  test('the pointer activates a distant popup before the first mouseenter', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 480 });
    await visit(page, 'components/popover/');
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    const preview = demoOf(page, 'Arrow').locator('.demo-pre');
    await expect(preview).not.toHaveAttribute('data-interactive', '');
    // Dispatch without scrolling so IntersectionObserver cannot activate the preview first.
    await preview.getByRole('button', { name: 'A wide trigger' }).first().dispatchEvent('pointerover');
    await expect(preview).toHaveAttribute('data-interactive', '');
  });

  // The example is about one thing: with an edge placement the card stays, and only the arrow moves to the middle of the trigger.
  test('arrow example: the two cards stand alike, and only pointAtCenter points the arrow at the middle of the trigger', async ({ page }) => {
    await open(page, 'components/popover/');
    const triggers = demoOf(page, 'Arrow').locator('.demo-pre').getByRole('button', { name: 'A wide trigger' });
    const measure = async (index: number) => {
      const trigger = triggers.nth(index);
      await trigger.hover();
      const card = page.locator('.ads-popup:not([hidden])').filter({ has: page.getByRole('dialog') });
      await expect(card).toBeVisible();
      const box = (await trigger.boundingBox())!;
      const arrow = (await card.locator('.ads-popup-arrow').boundingBox())!;
      const frame = (await card.locator('.ads-popover').boundingBox())!;
      await page.mouse.move(2, 2);
      await expect(card).toBeHidden();
      return { offset: frame.x - box.x, arrow: arrow.x + arrow.width / 2 - (box.x + box.width / 2) };
    };
    const plain = await measure(0);
    const centered = await measure(1);
    expect(Math.abs(plain.offset)).toBeLessThan(1);
    expect(Math.abs(centered.offset)).toBeLessThan(1);
    expect(plain.arrow).toBeLessThan(-60);
    expect(Math.abs(centered.arrow)).toBeLessThan(1);
  });

  // The outline of the classNames example was an outline of the card: the arrow, next to the card, had none. It is drawn on the
  // root now, through the shadow token, and goes round the arrow (a class cannot change the filter: it is an inline style).
  test('parts example: the outline set by classNames goes round the arrow too', async ({ page }) => {
    await open(page, 'components/popover/');
    await demoOf(page, 'Parts: classNames and styles').locator('.demo-pre').getByRole('button', { name: 'classNames' }).hover();
    const root = page.locator('.ads-popup.po-demo-root');
    await expect(root).toBeVisible();
    // The wrapper of the arrow has no box; the square inside it is what is drawn.
    const arrow = (await root.locator('.ads-popup-arrow > span').boundingBox())!;
    // The lower half of the arrow and a little below it: no part of the card is there.
    const shot = await page.screenshot({ clip: { x: arrow.x - 3, y: arrow.y + arrow.height / 2, width: arrow.width + 6, height: arrow.height / 2 + 4 } });
    const yellow = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, image.width, image.height).data;
      let count = 0;
      for (let i = 0; i < pixels.length; i += 4) if (pixels[i] > 220 && pixels[i + 1] > 140 && pixels[i + 1] < 200 && pixels[i + 2] < 80) count++;
      return count;
    }, shot.toString('base64'));
    expect(yellow).toBeGreaterThan(10);
  });

  // The button of the anchor example is outside the card: a press on it is an outside press. A toggle there closed the card
  // on the press and opened it again on the click, so "Hide" never hid it.
  test('anchor example: the button shows and hides the card at the tag; with trigger={[]} a press outside leaves it', async ({ page }) => {
    await open(page, 'components/popover/');
    const demo = demoOf(page, 'Behavior').locator('.demo-pre');
    const button = demo.getByRole('button', { name: /at the tag/ });
    const dialog = page.getByRole('dialog', { name: 'Anchored' });
    await button.click();
    await expect(dialog).toBeVisible();
    await button.click();
    await expect(dialog).toBeHidden();
    await button.click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  // On a phone the card of the anchor example covered the tag it points at and the button next to it: at the side of the
  // tag there is no room for it, on either side.
  test('anchor example on a phone: the card covers neither the tag nor the button', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await open(page, 'components/popover/');
    const demo = demoOf(page, 'Behavior').locator('.demo-pre');
    const button = demo.getByRole('button', { name: /at the tag/ });
    await button.click();
    const card = page.getByRole('dialog', { name: 'Anchored' });
    await expect(card).toBeVisible();
    const box = (await card.boundingBox())!;
    for (const other of [button, demo.locator('.tag')]) {
      const b = (await other.boundingBox())!;
      const overlaps = box.x < b.x + b.width && b.x < box.x + box.width && box.y < b.y + b.height && b.y < box.y + box.height;
      expect(overlaps).toBe(false);
    }
  });
});

test.describe('Popover page on a touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  // A tap also sends the mouse events of a hover. The second tap closed the card of actions and opened the hint in its place.
  test('hover with click example: a tap opens the actions only, the next tap leaves both closed', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/popover/');
    const button = page.locator('section.demo').filter({ has: page.getByRole('heading', { name: 'Hover with click popover', exact: true }) }).getByRole('button', { name: 'Hover and click' });
    const actions = page.getByRole('dialog', { name: 'Click title' });
    const hint = page.getByRole('dialog', { name: 'Hover title' });
    await button.tap();
    await expect(actions).toBeVisible();
    await page.waitForTimeout(300);
    await expect(hint).toBeHidden();
    await button.tap();
    await expect(actions).toBeHidden();
    await page.waitForTimeout(300);
    await expect(hint).toBeHidden();
  });
});

test.describe('Tag page', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/tag/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(tagDemos.length);
    for (let i = 0; i < tagDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre').locator('.ads-tag, .ads-tag-checkable').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/tag/${String(i + 1).padStart(2, '0')}-${tagDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic example: the cross removes the tag and reports it; preventDefault keeps the other', async ({ page }) => {
    await open(page, 'components/tag/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.locator('.ads-tag', { hasText: 'Tag 2' }).getByRole('button', { name: 'Close' }).click();
    await expect(demo.locator('.ads-tag', { hasText: 'Tag 2' })).toHaveCount(0);
    await expect(demo.getByRole('status')).toHaveText('onclose: Tag 2');
    await demo.locator('.ads-tag', { hasText: 'Prevent Default' }).getByRole('button', { name: 'Close' }).click();
    await expect(demo.locator('.ads-tag', { hasText: 'Prevent Default' })).toHaveCount(1);
  });

  test('add and remove example: removing a tag by keyboard gives the focus to the next cross, then to the button', async ({ page }) => {
    await open(page, 'components/tag/');
    const demo = demoOf(page, 'Add and remove').locator('.demo-pre');
    const field = demo.getByRole('textbox', { name: 'New tag' });
    await field.fill('Books');
    await field.press('Enter');
    await expect(demo.getByRole('status')).toHaveText('Tags: 4');
    await demo.getByRole('button', { name: 'Remove Tag 2' }).focus();
    await page.keyboard.press('Enter');
    await expect(demo.getByRole('button', { name: 'Remove Tag 3' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(demo.getByRole('button', { name: 'Remove Books' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(demo.getByRole('button', { name: 'Add' })).toBeFocused();
    await expect(demo.getByRole('status')).toHaveText('Tags: 1');
  });

  test('add and remove example: the Enter that confirms a word of an IME adds nothing, the next one adds the word', { tag: '@chromium' }, async ({ page, context }) => {
    await open(page, 'components/tag/');
    const demo = demoOf(page, 'Add and remove').locator('.demo-pre');
    const field = demo.getByRole('textbox', { name: 'New tag' });
    const names = () => demo.locator('.ads-tag').allInnerTexts();
    const session = await context.newCDPSession(page);
    await field.focus();
    await session.send('Input.imeSetComposition', { text: 'ni', selectionStart: 2, selectionEnd: 2 });
    await expect(field).toHaveValue('ni');
    await page.keyboard.press('Enter');
    await session.send('Input.insertText', { text: '你' });
    await expect(field).toHaveValue('你');
    expect(await names()).toEqual(['Unremovable', 'Tag 2', 'Tag 3']);
    await page.keyboard.press('Enter');
    await expect(field).toHaveValue('');
    expect(await names()).toEqual(['Unremovable', 'Tag 2', 'Tag 3', '你']);
  });

  test('group example: the two groups keep their own values', async ({ page }) => {
    await open(page, 'components/tag/');
    const demo = demoOf(page, 'Checkable group').locator('.demo-pre');
    const one = demo.getByRole('group', { name: 'Favorite' });
    const many = demo.getByRole('group', { name: 'Interests' });
    await one.getByRole('button', { name: 'Music' }).click();
    await expect(demo.getByRole('status').first()).toHaveText('value: "Music"');
    await expect(demo.getByRole('status').nth(1)).toHaveText('value: ["Movies","Music"]');
    await many.getByRole('button', { name: 'Sports' }).click();
    await expect(demo.getByRole('status').nth(1)).toHaveText('value: ["Movies","Music","Sports"]');
    await expect(demo.getByRole('status').first()).toHaveText('value: "Music"');
  });

  test('long text example: the tags stay inside their boxes', async ({ page }) => {
    await open(page, 'components/tag/');
    const boxes = demoOf(page, 'Long text').locator('.box');
    await expect(boxes).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const fits = await boxes.nth(i).evaluate((box) => {
        const tag = box.querySelector('.ads-tag')!.getBoundingClientRect();
        const outer = box.getBoundingClientRect();
        return tag.right <= outer.right && tag.left >= outer.left;
      });
      expect(fits).toBe(true);
    }
  });

  test('the Colors example shows the 13 presets it speaks of in every variant', async ({ page }) => {
    await open(page, 'components/tag/');
    const rows = page.locator('#example-colorful .demo-pre .field').filter({ hasText: 'Presets' });
    await expect(rows).toHaveCount(3);
    for (const row of await rows.all()) {
      const names = (await row.locator('.ads-tag').allInnerTexts()).map((name) => name.trim()).sort();
      expect(names).toEqual([
        'blue', 'cyan', 'geekblue', 'gold', 'green', 'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'volcano', 'yellow'
      ]);
    }
  });
});

test.describe('Badge page', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) =>
    page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).locator('.demo-pre');

  test('every example is the real component', async ({ page }) => {
    await open(page, 'components/badge/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(badgeDemos.length);
    for (let i = 0; i < badgeDemos.length; i++) {
      await expect(examples.nth(i).locator('.demo-pre').locator('.ads-badge, .ads-badge-ribbon').first()).toBeAttached();
    }
  });

  test('dynamic example: the buttons change the number only, the switch the dot only', async ({ page }) => {
    await open(page, 'components/badge/');
    const demo = demoOf(page, 'Dynamic');
    await demo.getByRole('button', { name: 'More' }).click();
    await expect(demo.locator('.ads-badge-number')).toHaveText('6');
    for (let i = 0; i < 7; i++) await demo.getByRole('button', { name: 'Less' }).click();
    await expect(demo.locator('.ads-badge-number')).toHaveCount(0);
    await expect(demo.locator('.ads-badge-dot')).toHaveCount(1);
    await demo.getByRole('switch', { name: 'Show the dot' }).click();
    await expect(demo.locator('.ads-badge-dot')).toHaveCount(0);
  });

  test('links example: the name of the link has the title or the number', async ({ page }) => {
    await open(page, 'components/badge/');
    const demo = demoOf(page, 'Links and buttons');
    await expect(demo.getByRole('link', { name: 'Inbox 5 unread messages' })).toBeVisible();
    await expect(demo.getByRole('link', { name: 'Archive 5' })).toBeVisible();
    await demo.getByRole('button', { name: 'Read all' }).click();
    await expect(demo.getByRole('status')).toHaveText('unread: 0');
  });

  // Found in the check in three views: the test of the sides of an example does not look at what stands outside the flow.
  for (const width of [320, 390, 768, 1024, 1100, 1440]) {
    test(`no mark and no ribbon is cut by the side of its example at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'components/badge/');
      const cut = await page.locator('section.demo .demo-pre').evaluateAll((boxes) =>
        boxes.flatMap((box) => {
          const outer = box.getBoundingClientRect();
          return [...box.querySelectorAll('.ads-badge-indicator, .ads-badge-ribbon-strip')]
            .map((mark) => mark.getBoundingClientRect())
            .filter((mark) => mark.left < outer.left || mark.right > outer.right || mark.top < outer.top)
            .map(() => box.closest('section')!.id);
        })
      );
      expect(cut).toEqual([]);
    });
  }

  test('colors example: the presets with a text stand in several columns', async ({ page }) => {
    await open(page, 'components/badge/');
    const tops = await demoOf(page, 'Colors').locator('.ads-badge').evaluateAll((all) => all.slice(0, 2).map((one) => one.getBoundingClientRect().top));
    expect(tops[0]).toBe(tops[1]);
  });

  test('colors example: a CSS color is drawn after the page comes from the server', async ({ page }) => {
    await open(page, 'components/badge/');
    await activatePreview(demoOf(page, 'Colors'));
    const own = demoOf(page, 'Colors').locator('.ads-badge-number').nth(-2);
    await expect(own).toHaveCSS('background-color', 'rgb(0, 0, 0)');
    await expect(own).toHaveCSS('color', 'rgb(250, 219, 20)');
    // White is 1.8:1 on this green and 10.4:1 on this blue.
    const css = demoOf(page, 'Colors').locator('.ads-badge-number');
    await expect(css.nth(15)).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(css.nth(16)).toHaveCSS('color', 'rgb(255, 255, 255)');
  });
});

test.describe('Skeleton page', () => {
  const demoOf = (page: Page, title: string) =>
    page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).locator('.demo-pre');

  test('every example is the real component', async ({ page }) => {
    await open(page, 'components/skeleton/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(skeletonDemos.length);
    // The content of one example is loaded at first.
    for (let i = 0; i < skeletonDemos.length; i++) {
      if (skeletonDemos[i]!.slug !== 'loading') await expect(examples.nth(i).locator('.demo-pre .ads-skeleton-shape').first()).toBeAttached();
    }
  });

  test('shapes example: the settings reach the shapes', async ({ page }) => {
    await open(page, 'components/skeleton/');
    const demo = demoOf(page, 'Button, avatar and input');
    const button = demo.locator('.ads-skeleton-button');
    await demo.getByRole('radio', { name: 'large' }).check({ force: true });
    await expect(button).toHaveCSS('height', '40px');
    await demo.getByRole('radiogroup', { name: 'Shape of the button' }).getByRole('radio', { name: 'square' }).check({ force: true });
    await expect(button).toHaveCSS('width', '40px');
    await expect(demo.locator('.ads-skeleton-avatar')).toHaveCSS('border-top-left-radius', '50%');
    await demo.getByRole('switch', { name: 'Active' }).click();
    await expect(demo.locator('.ads-skeleton-active')).toHaveCount(3);
  });

  // Found in the second check in three views: the settings went down from under the pointer.
  test('shapes example: another size or shape does not move the settings', async ({ page }) => {
    await open(page, 'components/skeleton/');
    const demo = demoOf(page, 'Button, avatar and input');
    const place = () => demo.getByRole('radiogroup', { name: 'Size' }).evaluate((group) => {
      const box = group.closest('section')!.getBoundingClientRect();
      return Math.round(group.getBoundingClientRect().top - box.top);
    });
    const before = await place();
    for (const name of ['large', 'small', 'circle', 'square']) {
      await demo.getByText(name, { exact: true }).first().click();
      expect(await place(), name).toBe(before);
    }
  });

  // Found in the second check in three views: a button that was disabled while it loads lost the focus.
  test('loaded content example: the focus stays on the button', async ({ page }) => {
    await open(page, 'components/skeleton/');
    const demo = demoOf(page, 'Loaded content');
    const button = demo.getByRole('button', { name: 'Load again' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(demo.locator('.ads-skeleton')).toBeVisible();
    await expect(button).toBeFocused();
    await expect(demo.getByRole('heading', { name: 'A design language' })).toBeVisible();
    await expect(button).toBeFocused();
  });

  // Found in the check in three views: on a phone the loaded text was higher than its skeleton and moved what is under it.
  for (const width of [320, 390, 768, 1440]) {
    test(`loaded content and list examples: nothing moves when the content comes at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'components/skeleton/');
      const loading = demoOf(page, 'Loaded content');
      const region = loading.getByRole('region', { name: 'Article' });
      // Firefox gives parts of a thousandth of a pixel.
      const height = async () => Math.round((await region.boundingBox())!.height);
      await expect(region).toHaveAttribute('aria-busy', 'false');
      const before = await height();
      await loading.getByRole('button', { name: 'Load again' }).click();
      await expect(region).toHaveAttribute('aria-busy', 'true');
      await expect(region.locator('.ads-skeleton')).toBeVisible();
      expect(await height(), 'the article').toBe(before);
      await expect(region.getByRole('heading', { name: 'A design language' })).toBeVisible();

      const list = demoOf(page, 'List');
      const heights = () => list.locator('li').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height)));
      const items = await heights();
      await list.getByRole('switch', { name: 'Loading' }).click();
      await expect(list.locator('.ads-skeleton')).toHaveCount(0);
      expect(await heights(), 'the list').toEqual(items);
    });
  }
});

test.describe('Card page', () => {
  const demoOf = (page: Page, title: string) =>
    page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).locator('.demo-pre');

  test('every example is the real component', async ({ page }) => {
    await open(page, 'components/card/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(cardDemos.length);
    for (let i = 0; i < cardDemos.length; i++) await expect(examples.nth(i).locator('.demo-pre .ads-card').first()).toBeVisible();
  });

  test('actions example: each button knows its message and its place', async ({ page }) => {
    await open(page, 'components/card/');
    const demo = demoOf(page, 'Actions from data');
    await demo.getByRole('button', { name: 'Refuse' }).click();
    await expect(demo.getByRole('status')).toHaveText('Leave request: Refuse');
    await demo.getByRole('button', { name: 'Pay' }).click();
    await expect(demo.getByRole('status')).toHaveText('New invoice: Pay');
  });

  test('whole card example: a press at the edge of the card follows the link', async ({ page }) => {
    await open(page, 'components/card/');
    const card = demoOf(page, 'The whole card is a link').locator('.ads-card');
    const box = (await card.boundingBox())!;
    await card.click({ position: { x: 4, y: box.height - 4 } });
    await expect(page).toHaveURL(/#api$/);
  });

  test('columns example: the cards are equally high, with the actions at one level', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'components/card/');
    const bottoms = await demoOf(page, 'In columns').locator('.ads-card-actions').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().bottom)));
    expect(bottoms).toHaveLength(3);
    expect(new Set(bottoms).size).toBe(1);
  });

  test('loading example: the switch brings the content', async ({ page }) => {
    await open(page, 'components/card/');
    const demo = demoOf(page, 'Loading');
    await expect(demo.locator('.ads-skeleton')).toBeVisible();
    await demo.getByRole('switch').click();
    await expect(demo.getByText('18 °C, light rain')).toBeVisible();
    await expect(demo.locator('.ads-skeleton')).toHaveCount(0);
  });

  test('tabs examples: the content follows the tab, and two groups do not share a state', async ({ page }) => {
    await open(page, 'components/card/');
    const demo = demoOf(page, 'Tabs');
    await demo.getByRole('tab', { name: 'Steps' }).click();
    await expect(demo.getByRole('tabpanel', { name: 'Steps' })).toContainText('Mix everything');
    await expect(demo.getByRole('status')).toHaveText('ontabchange("steps")');
    const settings = demoOf(page, 'Settings of the tabs');
    await settings.getByRole('tab', { name: 'Week' }).first().click();
    await expect(settings.getByRole('tabpanel').nth(0)).toContainText('96 visitors');
    await expect(settings.getByRole('tabpanel').nth(1)).toContainText('14 visitors');
  });
});

test.describe('Tabs page', () => {
  const demoOf = (page: Page, title: string) =>
    page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).locator('.demo-pre');

  test('every example is the real component', async ({ page }) => {
    await open(page, 'components/tabs/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(tabsDemos.length);
    for (let i = 0; i < tabsDemos.length; i++) await expect(examples.nth(i).locator('.demo-pre .ads-tabs').first()).toBeVisible();
  });

  test('add and close example: a new tab is selected, the closed one hands the selection on', async ({ page }) => {
    await open(page, 'components/tabs/');
    const demo = demoOf(page, 'Add and close');
    await demo.getByRole('button', { name: 'Add tab' }).click();
    await expect(demo.getByRole('tab', { name: 'File 3' })).toHaveAttribute('aria-selected', 'true');
    await demo.getByRole('button', { name: 'Close File 3' }).click();
    await expect(demo.getByRole('tab', { name: 'File 2' })).toHaveAttribute('aria-selected', 'true');
    await expect(demo.getByRole('button', { name: 'Close Home' })).toHaveCount(0);
  });

  test('own list example: the search finds a hidden tab', async ({ page }) => {
    await open(page, 'components/tabs/');
    const demo = demoOf(page, 'Own list of hidden tabs');
    await activatePreview(demo);
    await demo.locator('.ads-tabs-more').click();
    await page.getByRole('textbox', { name: 'Find a city' }).fill('osl');
    await page.getByRole('button', { name: 'Oslo' }).click();
    await expect(demo.getByRole('tab', { name: 'Oslo' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('textbox', { name: 'Find a city' })).toBeHidden();
  });

  test('refuse example: the tab changes only when the page lets it', async ({ page }) => {
    await open(page, 'components/tabs/');
    const demo = demoOf(page, 'Refuse a change');
    await demo.getByRole('tab', { name: 'Payment' }).click();
    await expect(demo.getByRole('status')).toHaveText('Confirm the address first.');
    await expect(demo.getByRole('tab', { name: 'Address' })).toHaveAttribute('aria-selected', 'true');
    await demo.getByRole('switch').click();
    await demo.getByRole('tab', { name: 'Payment' }).click();
    await expect(demo.getByRole('tab', { name: 'Payment' })).toHaveAttribute('aria-selected', 'true');
  });

  // Found in the second check in three views: the box cut the focus ring of the first tab and all of the ring of the panel.
  test('own bar example: the focus rings are not cut at the sides', async ({ page }) => {
    await open(page, 'components/tabs/');
    const room = await demoOf(page, 'Own bar').locator('.scroll').evaluate((element) => {
      const view = element.getBoundingClientRect();
      const label = element.querySelector('.ads-tabs-tab-content')!.getBoundingClientRect();
      const panel = element.querySelector('[role="tabpanel"]')!.getBoundingClientRect();
      return Math.round(Math.min(label.left - view.left, panel.left - view.left, view.left + element.clientWidth - panel.right));
    });
    expect(room).toBeGreaterThanOrEqual(4);
  });

  // Asked by the maintainer: nothing in the example showed that the bar stays.
  test('own bar example: a wheel takes the text above away, the bar stops at the top of the box', async ({ page }) => {
    await open(page, 'components/tabs/');
    const box = demoOf(page, 'Own bar').locator('.scroll');
    await box.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const places = () => box.evaluate((element) => {
      const top = element.getBoundingClientRect().top + element.clientTop;
      const at = (selector: string) => Math.round(element.querySelector(selector)!.getBoundingClientRect().top - top);
      return { title: at('strong'), bar: at('.sticky'), line: at('[role="tabpanel"] li') };
    });
    const before = await places();
    expect(before.bar).toBeGreaterThan(40);
    await box.hover();
    await page.mouse.wheel(0, 150);
    await expect.poll(async () => (await places()).bar).toBe(0);
    const after = await places();
    expect(after.title).toBeLessThan(0);
    expect(after.line).toBeLessThan(before.line);
    // Nothing shows above the bar: what is drawn in the corner of the box is the bar itself.
    const covered = await box.evaluate((element) => {
      const r = element.getBoundingClientRect();
      return document.elementFromPoint(r.left + element.clientLeft + 20, r.top + element.clientTop + 2)?.closest('.sticky') !== null;
    });
    expect(covered).toBe(true);
  });

  for (const width of [320, 390, 768]) {
    // Only Chromium can drive a real finger.
    test.describe(`a finger at ${width} px`, { tag: '@chromium' }, () => {
      test.use({ hasTouch: true, viewport: { width, height: 800 } });

      test('own bar example: a drag scrolls the box and not the page, the bar stops at the top', async ({ page }) => {
        await open(page, 'components/tabs/');
        const box = demoOf(page, 'Own bar').locator('.scroll');
        await box.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
        const before = await page.evaluate(() => window.scrollY);
        const place = (await box.boundingBox())!;
        const cdp = await page.context().newCDPSession(page);
        const at = (y: number) => [{ x: place.x + 100, y, id: 1 }];
        const start = place.y + place.height - 40;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(start) });
        for (let step = 1; step <= 12; step++) {
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(start - 13 * step) });
          await page.waitForTimeout(16);
        }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await expect.poll(() => box.evaluate((element) => element.scrollTop)).toBeGreaterThan(100);
        const bar = () => box.evaluate((element) => Math.round(element.querySelector('.sticky')!.getBoundingClientRect().top - element.getBoundingClientRect().top - element.clientTop));
        await expect.poll(bar).toBe(0);
        expect(await page.evaluate(() => window.scrollY)).toBe(before);
        // A tap on a box that still glides only stops it, and Chromium sends no click: as for a person, wait until it rests.
        let last = -1;
        await expect
          .poll(async () => {
            const now = await box.evaluate((element) => element.scrollTop);
            const resting = now === last;
            last = now;
            return resting;
          }, { intervals: [150] })
          .toBe(true);
        // The bar that stays is still a bar: a tap changes the panel under it.
        await box.getByRole('tab', { name: 'Method' }).tap();
        await expect(box.getByText('Peel and slice the apples.')).toBeAttached();
        await expect(box.getByRole('tab', { name: 'Method' })).toHaveAttribute('aria-selected', 'true');
      });
    });
  }
});

test.describe('Popconfirm page', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/popconfirm/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(popconfirmDemos.length);
    for (let i = 0; i < popconfirmDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-popover-trigger').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/popconfirm/${String(i + 1).padStart(2, '0')}-${popconfirmDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic example: Enter opens the question with the focus on Cancel, Tab and Enter on OK answer, the focus comes back', async ({ page }) => {
    await open(page, 'components/popconfirm/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    const trigger = demo.getByRole('button', { name: 'Delete' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const question = page.getByRole('alertdialog', { name: 'Delete the task' });
    await expect(question).toBeVisible();
    await expect(question.getByRole('button', { name: 'Cancel' })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(question).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(demo.getByRole('status')).toHaveText('onconfirm: deleted');
  });

  test('promise example: OK loads, a refusal keeps the question open, a success closes it', async ({ page }) => {
    await open(page, 'components/popconfirm/');
    const demo = demoOf(page, 'Waiting for the answer').locator('.demo-pre');
    await demo.getByRole('switch').first().click();
    await demo.getByRole('button', { name: 'Send' }).click();
    const question = page.getByRole('alertdialog', { name: 'Send the report?' });
    await question.getByRole('button', { name: 'OK' }).click();
    await expect(question.getByRole('button', { name: 'OK' })).toHaveAttribute('aria-busy', 'true');
    await expect(demo.getByRole('status')).toHaveText('the server refused: try again or cancel');
    await expect(question).toBeVisible();
    // The switches are outside the question: pressing one closes it.
    await demo.getByRole('switch').first().click();
    await expect(question).toBeHidden();
    await demo.getByRole('button', { name: 'Send' }).click();
    await question.getByRole('button', { name: 'OK' }).click();
    await expect(demo.getByRole('status')).toHaveText('sent');
    await expect(question).toBeHidden();

    // Keep it open while waiting: a press outside does not close it, the answer does.
    await demo.getByRole('switch').nth(1).click();
    await demo.getByRole('button', { name: 'Send' }).click();
    await question.getByRole('button', { name: 'OK' }).click();
    await expect(question.getByRole('button', { name: 'OK' })).toHaveAttribute('aria-busy', 'true');
    // A press on the page title: the card never covers it (WebKit placed the card over the caption of the example, and the
    // click waited until the answer had closed it).
    await page.locator('h1').click();
    await expect(question).toBeVisible();
    await expect(demo.getByRole('status')).toHaveText('sent');
    await expect(question).toBeHidden();
  });

  test('conditional example: with the switch off the button deletes at once, without a question', async ({ page }) => {
    await open(page, 'components/popconfirm/');
    const demo = demoOf(page, 'Conditional question').locator('.demo-pre');
    await demo.getByRole('switch').click();
    await demo.getByRole('button', { name: 'Delete' }).click();
    await expect(demo.getByRole('status')).toHaveText('deleted at once');
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
  });

  test('control example: the button of the parent opens it without a report, the user closing it is reported', async ({ page }) => {
    await open(page, 'components/popconfirm/');
    const demo = demoOf(page, 'Open from the parent').locator('.demo-pre');
    const ask = demo.getByRole('button', { name: 'Ask from the parent' });
    await ask.click();
    const question = page.getByRole('alertdialog', { name: 'Close the issue?' });
    await expect(question).toBeVisible();
    await expect(demo.getByRole('status')).toHaveText('no change yet');
    await question.getByRole('button', { name: 'Cancel' }).click();
    await expect(question).toBeHidden();
    await expect(demo.getByRole('status')).toHaveText('onopenchange(false)');
    // The press outside closes before the click arrives: a button that toggled would open the question again.
    await ask.click();
    await expect(question).toBeVisible();
    await ask.click();
    await expect(question).toBeVisible();
  });

  test('behavior example: the question of the box opens inside the box', async ({ page }) => {
    await open(page, 'components/popconfirm/');
    const demo = demoOf(page, 'Behavior').locator('.demo-pre');
    await activatePreview(demo);
    await demo.getByRole('button', { name: 'Clear' }).click();
    const question = page.getByRole('alertdialog', { name: 'Clear the box?' });
    await expect(question).toBeVisible();
    expect(await question.evaluate((node) => Boolean(node.closest('.box')))).toBe(true);
  });
});

test.describe('Tooltip page', () => {
  // The tip scales up when it opens (0.8 to 1 in 0.2 s). A rectangle read in the first frames is a rectangle of the scaled tip:
  // on the slow runner of CI the placement test read 11.2 px for an arrow that is 14 px from the edge. No animation, no such frame.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/tooltip/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(tooltipDemos.length);

    for (let i = 0; i < tooltipDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-tooltip-trigger').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/tooltip/${String(i + 1).padStart(2, '0')}-${tooltipDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('placement demo: the buttons stand in a ring, and each tip is on the side its name says and covers no other button', async ({ page }) => {
    test.slow();
    await open(page, 'components/tooltip/');
    const demo = demoOf(page, 'Placement').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const cases = [
      ['TL', 'topLeft'], ['Top', 'top'], ['TR', 'topRight'],
      ['LT', 'leftTop'], ['Left', 'left'], ['LB', 'leftBottom'],
      ['RT', 'rightTop'], ['Right', 'right'], ['RB', 'rightBottom'],
      ['BL', 'bottomLeft'], ['Bottom', 'bottom'], ['BR', 'bottomRight']
    ] as const;

    // The ring: a row on top, a column on each side, a row at the bottom, and nothing in the middle.
    const at = async (label: string) => {
      const box = await demo.getByRole('button', { name: label, exact: true }).boundingBox();
      return { x: box!.x, y: box!.y, right: box!.x + box!.width, bottom: box!.y + box!.height };
    };
    const [tl, top, tr, lt, left, lb, rt, right, rb, bl, bottom, br] = await Promise.all(cases.map(([label]) => at(label)));
    for (const row of [[tl, top, tr], [bl, bottom, br]]) expect(new Set(row.map((box) => Math.round(box.y))).size).toBe(1);
    expect(top.y).toBeLessThan(left.y);
    expect(bottom.y).toBeGreaterThan(left.y);
    // The left column is flush with its left edge, the right one with its right edge.
    expect(new Set([lt, left, lb].map((box) => Math.round(box.x))).size).toBe(1);
    expect(new Set([rt, right, rb].map((box) => Math.round(box.right))).size).toBe(1);
    for (const column of [[lt, left, lb], [rt, right, rb]]) {
      expect(column[0].y).toBeLessThan(column[1].y);
      expect(column[1].y).toBeLessThan(column[2].y);
    }
    expect(left.right).toBeLessThan(top.x);
    expect(right.x).toBeGreaterThan(top.right);

    for (const [label, placement] of cases) {
      await page.mouse.move(2, 2);
      const button = demo.getByRole('button', { name: label, exact: true });
      await button.hover();
      // The tip that belongs to this button: the one its aria-describedby points at (the tip of the last button may still
      // be leaving).
      await expect(button, placement).toHaveAttribute('aria-describedby', /ads-tooltip-/);
      await expect(page.locator(`[id="${(await button.getAttribute('aria-describedby'))!.split(' ').pop()}"]`)).toHaveText(placement);
      const result = await button.evaluate((element) => {
        const frame = document.getElementById((element.getAttribute('aria-describedby') ?? '').split(' ').pop()!)!;
        const t = frame.getBoundingClientRect();
        const covered = [...element.closest('.demo-pre')!.querySelectorAll('button')]
          .filter((other) => other !== element)
          .filter((other) => {
            const r = other.getBoundingClientRect();
            return !(r.right <= t.left || r.left >= t.right || r.bottom <= t.top || r.top >= t.bottom);
          })
          .map((other) => other.textContent!.trim());
        const arrow = frame.querySelector('.ads-popup-arrow')!.getBoundingClientRect();
        const box = frame.querySelector('.ads-tooltip')!.getBoundingClientRect();
        // Where the arrow is along the edge it stands on, from the start of that edge (left, or top).
        const along = frame.dataset.side === 'left' || frame.dataset.side === 'right' ? arrow.y - box.y : arrow.x - box.x;
        const length = frame.dataset.side === 'left' || frame.dataset.side === 'right' ? box.height : box.width;
        return { placement: frame.dataset.placement, covered, inside: t.left >= 0 && t.right <= innerWidth && t.top >= 0, along, length };
      });
      expect(result.placement, `${label}: the placement used`).toBe(placement);
      expect(result.covered, `${label}: the buttons its tip covers`).toEqual([]);
      expect(result.inside, `${label}: inside the window`).toBe(true);
      // The arrow of an aligned placement is at its end of the edge, as far from it as the corner is round (6 px) and 8 px
      // more above or below the button, 7 px more beside it: the middle of the arrow is 14 or 13 px from that end.
      const side = ['top', 'bottom', 'left', 'right'].find((name) => placement.startsWith(name))!;
      const aligned = placement.slice(side.length);
      const edge = side === 'left' || side === 'right' ? 13 : 14;
      // The width of a tip is a fraction of a pixel and the placement reads it as a whole number: a pixel of slack.
      const wanted = aligned === '' ? result.length / 2 : aligned === 'Top' || aligned === 'Left' ? edge : result.length - edge;
      expect(Math.abs(result.along - wanted), `${label}: the arrow is ${result.along}px along a tip of ${result.length}px, expected ${wanted}`).toBeLessThanOrEqual(1.5);
    }
  });

  test('color demo: the preset tips keep their text readable and the arrow has the color of the box', async ({ page }) => {
    await open(page, 'components/tooltip/');
    const demo = demoOf(page, 'Colors').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const name of ['yellow', 'blue', 'purple']) {
      await page.mouse.move(2, 2);
      await demo.getByRole('button', { name, exact: true }).hover();
      const tip = page.locator('.ads-popup:not([hidden]) .ads-tooltip').filter({ hasText: `${name} tip` });
      await expect(tip).toHaveCount(1);
      const painted = await tip.evaluate((box) => {
        const rgb = (value: string) => value.match(/[\d.]+/g)!.slice(0, 3).map(Number);
        const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        const lum = ([r, g, b]: number[]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        const style = getComputedStyle(box);
        const arrow = getComputedStyle(box.closest('.ads-popup-frame')!.querySelector('.ads-popup-arrow > span')!);
        const [a, b] = [lum(rgb(style.color)), lum(rgb(style.backgroundColor))].sort((x, y) => y - x);
        return { ratio: (a + 0.05) / (b + 0.05), same: arrow.backgroundColor === style.backgroundColor };
      });
      expect(painted.ratio, `${name} contrast`).toBeGreaterThanOrEqual(4.5);
      expect(painted.same, `${name} arrow`).toBe(true);
    }
  });

  test('control example: the button of the parent shows the tip and never hides it, a press elsewhere does', async ({ page }) => {
    await open(page, 'components/tooltip/');
    const demo = demoOf(page, 'Control by the parent').locator('.demo-pre');
    const show = demo.getByRole('button', { name: 'Show from the parent' });
    const tip = page.getByRole('tooltip', { name: 'Controlled tooltip' });
    await show.click();
    await expect(tip).toBeVisible();
    await expect(demo.getByRole('status')).toHaveText('no change yet');
    await page.locator('h1').click();
    await expect(tip).toBeHidden();
    await expect(demo.getByRole('status')).toHaveText('onopenchange(false)');
    await show.click();
    await expect(tip).toBeVisible();
    await show.click();
    await expect(tip).toBeVisible();
    // trigger={[]}: none of those presses closed the tip that the page keeps open.
    const always = page.getByRole('tooltip', { name: 'Always open' });
    await expect(always).toBeVisible();
    // Scrolled away with its button, it does not stay behind at the edge of the window.
    await expect(always).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(always).not.toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(always).not.toBeInViewport();
  });

  test('components example: the anchored tip stays on a press elsewhere, and after Escape one click shows it again', async ({ page }) => {
    await open(page, 'components/tooltip/');
    const demo = demoOf(page, 'Around other components').locator('.demo-pre');
    const button = demo.getByRole('button', { name: 'Anchor: click me' });
    const tip = page.getByRole('tooltip', { name: 'Placed at the button on the left' });
    await button.click();
    await expect(tip).toBeVisible();
    await page.locator('h1').click();
    await expect(tip).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tip).toBeHidden();
    await button.click();
    await expect(tip).toBeVisible();
    await button.click();
    await expect(tip).toBeHidden();
  });
});

test.describe('Grid page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  /** The width of the first column of the first Row of a demo, in 24ths of its Row. */
  const firstSpan = (demo: ReturnType<typeof demoOf>) =>
    demo.locator('.demo-pre .ads-row').first().evaluate((row) => {
      const column = row.querySelector(':scope > .ads-col')!.getBoundingClientRect().width;
      return Math.round((column / row.getBoundingClientRect().width) * 24 * 100) / 100;
    });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/grid/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(gridDemos.length);

    for (let i = 0; i < gridDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library rows, not copies drawn with the same classes.
      await expect(demo.locator('.demo-pre .ads-row').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/grid/${String(i + 1).padStart(2, '0')}-${gridDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('every caption stands above the component it names, inside its own unit', async ({ page }) => {
    await open(page, 'components/grid/');
    const misplaced = await page.locator('.demo-pre .field').evaluateAll((fields) =>
      fields.filter((field) => field.querySelector(':scope > .caption') && field.firstElementChild?.className !== 'caption' && !field.firstElementChild?.classList.contains('caption')).length
    );
    expect(misplaced).toBe(0);
  });

  test('the gutter demo: a Row is as wide as its parent, and the page does not scroll sideways', async ({ page }) => {
    await open(page, 'components/grid/');
    const demo = demoOf(page, 'Gutter');
    const rows = await demo.locator('.demo-pre .ads-row').evaluateAll((all) =>
      all.map((row) => ({ row: row.getBoundingClientRect().width, parent: row.parentElement!.getBoundingClientRect().width }))
    );
    expect(rows).toHaveLength(4);
    for (const { row, parent } of rows) expect(row).toBeCloseTo(parent, 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('no example makes the page scroll sideways', async ({ page }) => {
      await open(page, 'components/grid/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    });

    test('the responsive demo is at its xs values, and the hidden column is hidden', async ({ page }) => {
      await open(page, 'components/grid/');
      expect(await firstSpan(demoOf(page, 'Responsive'))).toBeCloseTo(3, 1);
      const hidden = demoOf(page, 'Hide a column').locator('.demo-pre .ads-col').first();
      await expect(hidden).toHaveCSS('display', 'none');
    });
  });

  test.describe('on a laptop', () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test('the responsive demo is at its xl values, and the hidden column shows', async ({ page }) => {
      await open(page, 'components/grid/');
      expect(await firstSpan(demoOf(page, 'Responsive'))).toBeCloseTo(10, 1);
      await expect(demoOf(page, 'Hide a column').locator('.demo-pre .ads-col').first()).toHaveCSS('display', 'block');
    });
  });

  test('the responsive values follow a resize, at the boundary pixel', async ({ page }) => {
    await open(page, 'components/grid/');
    const demo = demoOf(page, 'Responsive');
    for (const [width, span] of [[575, 3], [576, 4], [767, 4], [768, 6], [991, 6], [992, 8], [1199, 8], [1200, 10], [1599, 10], [1600, 11], [1919, 11], [1920, 12]] as const) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => firstSpan(demo), { message: `at ${width}px` }).toBeCloseTo(span, 1);
    }
  });

  test('breakpoints demo: the helper names the breakpoint of the screen, on the first render and after a resize', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 });
    await open(page, 'components/grid/');
    const demo = demoOf(page, 'Breakpoints in code');
    await activatePreview(demo.locator('.demo-pre'));
    const current = demo.locator('output');
    await expect(current).toHaveText('md');
    await expect(demo.locator('.demo-pre').getByText('The screen is at least 768 px wide')).toBeVisible();
    await page.setViewportSize({ width: 500, height: 900 });
    await expect(current).toHaveText('xs');
    await expect(demo.locator('.demo-pre').getByText('The screen is narrower than 768 px')).toBeVisible();
    await page.setViewportSize({ width: 2000, height: 900 });
    await expect(current).toHaveText('xxxl');
  });

  test('wrap demo: the switch changes its own Row, and without wrap the strip scrolls', async ({ page }) => {
    await page.setViewportSize({ width: 700, height: 900 });
    await open(page, 'components/grid/');
    const demo = demoOf(page, 'Wrap');
    const strip = demo.locator('.demo-pre .strip');
    const row = demo.locator('.demo-pre .ads-row');
    const scrolls = () => strip.evaluate((element) => element.scrollWidth > element.clientWidth + 1);
    expect(await scrolls()).toBe(false);
    await expect(row).not.toHaveClass(/ads-row-nowrap/);
    await demo.getByRole('switch', { name: 'wrap' }).click();
    await expect(row).toHaveClass(/ads-row-nowrap/);
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('wrap={false}');
    expect(await scrolls()).toBe(true);
  });

  test('playground: a choice in one group changes its own result, and no other group moves', async ({ page }) => {
    await open(page, 'components/grid/');
    const demo = demoOf(page, 'Playground');
    const checked = (name: string) => demo.getByRole('radiogroup', { name }).getByRole('radio', { checked: true });
    await expect(checked('Horizontal gutter')).toHaveAccessibleName('16');
    await expect(checked('Vertical gutter')).toHaveAccessibleName('16');
    await expect(checked('Columns in a row')).toHaveAccessibleName('4');

    await demo.getByRole('radiogroup', { name: 'Horizontal gutter' }).getByRole('radio', { name: '32', exact: true }).check();
    await expect(checked('Horizontal gutter')).toHaveAccessibleName('32');
    await expect(checked('Vertical gutter')).toHaveAccessibleName('16');
    await expect(checked('Columns in a row')).toHaveAccessibleName('4');
    await expect(demo.locator('.caption').last()).toContainText('gutter={[32, 16]}');

    await demo.getByRole('radiogroup', { name: 'Columns in a row' }).getByRole('radio', { name: '8', exact: true }).check();
    await expect(demo.locator('.demo-pre .ads-row .ads-col')).toHaveCount(16);
    await expect(checked('Horizontal gutter')).toHaveAccessibleName('32');
    await expect(checked('Vertical gutter')).toHaveAccessibleName('16');
  });

  test('is listed in the components menu', async ({ page }) => {
    await open(page, 'components/');
    await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('menuitem', { name: 'Grid', exact: true })).toBeVisible();
  });

  test('the API tables name the props of Row, Col and Breakpoints', async ({ page }) => {
    await open(page, 'components/grid/');
    await expect(page.getByRole('table', { name: 'Row API' }).getByRole('rowheader', { name: 'gutter', exact: true })).toBeVisible();
    await expect(page.getByRole('table', { name: 'Col API' }).getByRole('rowheader', { name: 'xxxl', exact: true })).toBeVisible();
    await expect(page.getByRole('table', { name: 'Breakpoints' }).getByRole('rowheader', { name: 'current', exact: true })).toBeVisible();
  });
});

// The demos of a component page stand in two columns (1, 3, 5, ... on the left, 2, 4, 6, ... on the right) that go down on their
// own, a demo marked `wide` takes a whole row, and on a phone there is one column. With CSS columns a block jumped to the top of
// the other column when it did not fit, and the order depended on the heights.
test.describe('Spin page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const pre = (demo: ReturnType<typeof demoOf>) => demo.locator('.demo-pre');

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/spin/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(spinDemos.length);

    for (let i = 0; i < spinDemos.length; i++) {
      const demo = examples.nth(i);
      // The preview contains library Spins; the fullscreen one draws nothing until its button is pressed.
      if (spinDemos[i].slug === 'fullscreen') await expect(demo.locator('.demo-pre button.ads-btn').first()).toBeVisible();
      else await expect(demo.locator('.demo-pre .ads-spin').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/spin/${String(i + 1).padStart(2, '0')}-${spinDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('every caption stands above the component it names, inside its own unit', async ({ page }) => {
    await open(page, 'components/spin/');
    const misplaced = await page.locator('.demo-pre .field').evaluateAll((fields) =>
      fields.filter((field) => field.querySelector(':scope > .caption') && !field.firstElementChild?.classList.contains('caption')).length
    );
    expect(misplaced).toBe(0);
  });

  test('no loose text or element stands beside the units of an example', async ({ page }) => {
    await open(page, 'components/spin/');
    const loose = await page.locator('.demo-pre').evaluateAll((all) =>
      all.flatMap((preview) =>
        [...preview.children].filter((child) => !child.classList.contains('stack') && !child.classList.contains('ads-spin')).map((child) => child.className)
      )
    );
    expect(loose).toEqual([]);
  });

  test('basic demo: the switch turns a standalone Spin on and off, and nothing is left when it is off', async ({ page }) => {
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Basic');
    const toggle = demo.getByRole('switch', { name: 'Spinning' });
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await expect(pre(demo).getByRole('status', { name: 'Loading the data' })).toBeVisible();
    await toggle.click();
    await expect(pre(demo).getByRole('status')).toHaveCount(0);
    await expect(demo).toContainText('spinning is false');
    await toggle.click();
    await expect(pre(demo).getByRole('status', { name: 'Loading the data' })).toBeVisible();
  });

  test('embedded demo: the mouse is blocked and the keyboard is not, and switching off frees the mouse', async ({ page }) => {
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Embedded mode');
    const press = demo.getByRole('button', { name: 'Press me' });
    const pressed = () => demo.locator('.demo-pre span', { hasText: 'The button was pressed' }).textContent();
    await expect(demo.locator('.ads-spin-container')).toHaveCSS('opacity', '0.5');
    const box = (await press.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    expect(await pressed()).toContain('pressed 0 times');
    await press.focus();
    await page.keyboard.press('Enter');
    expect(await pressed()).toContain('pressed 1 times');
    await demo.getByRole('switch', { name: 'Spinning' }).click();
    await expect(demo.locator('.ads-spin-container')).toHaveCSS('opacity', '1');
    await press.click();
    expect(await pressed()).toContain('pressed 2 times');
  });

  test('delay demo: a fast load never dims the panel, a slow one does after the delay', async ({ page }) => {
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Delay');
    const panel = demo.locator('.ads-spin-container');
    await demo.getByRole('button', { name: 'Load fast (200 ms)' }).click();
    // The load ends at 200 ms, before the 500 ms delay: the panel is never dimmed and the status line says it is done.
    await expect(demo.getByRole('status').filter({ hasText: 'Loaded in 200 ms' })).toBeVisible();
    await page.waitForTimeout(600);
    await expect(panel).toHaveCSS('opacity', '1');
    await expect(demo.locator('.ads-spin-section')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Load slow (2 s)' }).click();
    await expect(panel).toHaveCSS('opacity', '0.5');
    await expect(demo.locator('.ads-spin-section')).toHaveCount(1);
    await expect(demo.getByRole('status').filter({ hasText: 'Loaded in 2000 ms' })).toBeVisible({ timeout: 6000 });
    await expect(panel).toHaveCSS('opacity', '1');
  });

  test('progress demo: the slider moves its own ring only, and the other rings keep their values', async ({ page }) => {
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Progress');
    const rings = pre(demo).getByRole('progressbar');
    await expect(rings).toHaveCount(3);
    await expect(rings.nth(0)).toHaveAttribute('aria-valuenow', '35');
    await expect(rings.nth(1)).not.toHaveAttribute('aria-valuenow');
    await expect(rings.nth(2)).toHaveAttribute('aria-valuenow', '70');
    await demo.locator('input[type="range"]').fill('80');
    await expect(rings.nth(0)).toHaveAttribute('aria-valuenow', '80');
    await expect(rings.nth(1)).not.toHaveAttribute('aria-valuenow');
    await expect(rings.nth(2)).toHaveAttribute('aria-valuenow', '70');
    await expect(pre(demo).getByRole('progressbar', { name: 'Uploading' })).toBeVisible();
  });

  test('fullscreen demo: the backdrop covers the viewport, blocks the page and goes away by itself', async ({ page }) => {
    test.slow();
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Fullscreen');
    await demo.getByRole('button', { name: 'Show fullscreen' }).click();
    const backdrop = page.locator('.ads-spin-fullscreen');
    await expect(backdrop).toBeVisible();
    const viewport = page.viewportSize()!;
    const box = (await backdrop.boundingBox())!;
    expect(box).toMatchObject({ x: 0, y: 0, width: viewport.width, height: viewport.height });
    // The description is the content of the status element (a status has no name from content), and the content is what is announced.
    await expect(page.getByRole('status').filter({ hasText: 'Loading the page' })).toBeVisible();
    await expect(backdrop).toHaveCount(0, { timeout: 8000 });
    await expect(demo).toContainText('spinning is false');
  });

  test('semantic demo: classNames and styles reach the parts, and a custom property changes the color', async ({ page }) => {
    await open(page, 'components/spin/');
    const demo = demoOf(page, 'Classes and styles');
    await expect(demo.locator('.ads-spin-indicator.demo-indicator')).toHaveCount(1);
    await expect(demo.locator('.ads-spin-description.demo-description')).toHaveCount(1);
    const green = demo.locator('.ads-spin').nth(1);
    await expect(green).toHaveCSS('color', 'rgb(82, 196, 26)');
    await expect(demo.locator('.ads-spin-container.demo-container')).toHaveCount(1);
  });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('no example makes the page scroll sideways', async ({ page }) => {
      await open(page, 'components/spin/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    });
  });
});

test.describe('Typography page', () => {
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const pre = (demo: ReturnType<typeof demoOf>) => demo.locator('.demo-pre');

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    const problems = collectProblems(page);
    await open(page, 'components/typography/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(typographyDemos.length);
    for (let i = 0; i < typographyDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-typography').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/typography/${String(i + 1).padStart(2, '0')}-${typographyDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
    expect(problems).toEqual([]);
  });

  test('every caption stands above the component it names, and no loose element stands beside the units', async ({ page }) => {
    await open(page, 'components/typography/');
    const misplaced = await page.locator('.demo-pre .field').evaluateAll((fields) =>
      fields.filter((field) => field.querySelector(':scope > .caption') && !field.firstElementChild?.classList.contains('caption')).length
    );
    expect(misplaced).toBe(0);
    const loose = await page.locator('.demo-pre').evaluateAll((all) =>
      all.flatMap((preview) => [...preview.children].filter((child) => !child.classList.contains('stack')).map((child) => child.className))
    );
    expect(loose).toEqual([]);
  });

  test('the two article demos: one is written with the four parts, the other styles ready HTML', async ({ page }) => {
    await open(page, 'components/typography/');
    const parts = pre(demoOf(page, 'Article')).locator('article');
    expect(await parts.evaluate((article) => [...article.children].filter((child) => !child.classList.contains('ads-typography')).length)).toBe(0);
    const ready = pre(demoOf(page, 'Ready HTML')).locator('article');
    await expect(ready.locator('[class]')).toHaveCount(0);
    await expect(ready.locator('h4')).toHaveCSS('font-size', '20px');
    await expect(ready.locator('li').first()).toHaveCSS('list-style-type', 'circle');
    await expect(ready.locator('code').first()).toHaveCSS('border-top-width', '1px');
    await expect(ready.locator('blockquote')).toHaveCSS('border-left-width', '4px');
    await expect(ready.locator('p')).toHaveCSS('margin-bottom', '14px');
    await expect(ready.getByRole('link')).toHaveCSS('color', 'rgb(22, 119, 255)');
    await expect(ready.getByRole('link')).toHaveCSS('text-decoration-line', 'none');
    await page.getByRole('button', { name: 'Toggle theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(ready.getByRole('link')).toHaveCSS('text-decoration-line', 'underline');
    // The article is as wide as its demo (less the padding of the demo), so its block of code is too.
    const [block, demo] = await ready.evaluate((article) => [article.querySelector('pre')!.getBoundingClientRect().width, article.closest('.demo-pre')!.getBoundingClientRect().width]);
    expect(block).toBeGreaterThan(demo - 60);
  });

  test('links demo: a plain anchor inside a paragraph looks like the other links', async ({ page }) => {
    await open(page, 'components/typography/');
    const plain = pre(demoOf(page, 'Links')).getByRole('link', { name: 'table of properties' });
    await expect(plain).toHaveCSS('color', 'rgb(22, 119, 255)');
    await expect(plain).toHaveCSS('text-decoration-line', 'none');
  });

  test('the code of an example colors an attribute without a value like an attribute with one', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Article');
    await demo.getByRole('button', { name: 'Show code' }).click();
    const attribute = (name: string) => demo.locator('.demo-code pre .hl-attr').filter({ hasText: new RegExp(`^${name}$`) }).first();
    const color = await attribute('level').evaluate((span) => getComputedStyle(span).color);
    expect(color).not.toBe(await demo.locator('.demo-code pre').evaluate((code) => getComputedStyle(code).color));
    for (const name of ['strong', 'code', 'keyboard', 'mark']) await expect(attribute(name)).toHaveCSS('color', color);
    // The style block is read as CSS: a property has the color of an attribute, and no brace the one of an expression.
    await expect(demo.locator('.demo-code pre .hl-attr').filter({ hasText: /^display$/ }).first()).toHaveCSS('color', color);
    await expect(demo.locator('.demo-code pre .hl-tag').filter({ hasText: /^\.stack$/ })).toHaveCount(1);
    await expect(demo.locator('.demo-code pre .hl-expr').filter({ hasText: 'display' })).toHaveCount(0);
    // The script is read as TypeScript: the names of an import are not painted as an expression.
    await expect(demo.locator('.demo-code pre .hl-expr').filter({ hasText: 'TypographyText' })).toHaveCount(0);
    await expect(demo.locator('.demo-code pre .hl-key').filter({ hasText: /^import$/ })).toHaveCount(1);
  });

  test('titles demo: the headings keep their own margins', async ({ page }) => {
    await open(page, 'components/typography/');
    const titles = pre(demoOf(page, 'Titles')).locator('.ads-typography-title');
    await expect(titles).toHaveCount(4);
    await expect(titles.nth(0)).toHaveCSS('margin-top', '0px');
    // 1.2em of 24 px; WebKit rounds it to its own sub-pixel grid.
    await expect(titles.nth(1)).toHaveCSS('margin-top', /^28\.(8|79\d*)px$/);
    await expect(titles.nth(2)).toHaveCSS('margin-top', '24px');
  });

  test('copy demo: the first copy changes only its own status', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Copy');
    await expect(pre(demo)).toContainText('Nothing copied yet');
    await pre(demo).getByRole('button', { name: 'Copy' }).first().click();
    await expect(pre(demo)).toContainText('The sentence was copied');
    await expect(pre(demo)).toContainText('Not requested yet');
    const promised = pre(demo).locator('.field').nth(2);
    await promised.getByRole('button', { name: 'Copy' }).click();
    await expect(promised.locator('.ads-icon-loading')).toBeVisible();
    await expect(pre(demo).locator('.ads-icon-loading')).toHaveCount(1);
    await expect(pre(demo)).toContainText('The text was requested');
    await expect(promised.getByRole('button', { name: 'Copied' })).toBeVisible();
    await expect(promised.locator('.ads-icon-loading')).toHaveCount(0);
  });

  test('edit demo: every text has a state of its own, and editing one leaves the others', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Edit');
    const fields = pre(demo).locator('.field');
    const texts = async () => (await fields.locator('.ads-typography-paragraph .ads-typography-content').allInnerTexts()).map((text) => text.trim());
    const before = await texts();
    await fields.nth(0).getByRole('button', { name: 'Edit' }).click();
    await page.keyboard.type(' Changed.');
    await page.keyboard.press('Enter');
    await expect(fields.nth(0)).toContainText('Changed.');
    await expect(fields.nth(0)).toContainText('changed to');
    expect((await texts()).slice(1)).toEqual(before.slice(1));
    await fields.nth(4).getByRole('button', { name: 'Edit the sentence' }).click();
    await expect(fields.nth(4).getByRole('textbox')).toBeFocused();
    await expect(fields.nth(4)).toContainText('editing');
    await page.keyboard.press('Escape');
    await expect(fields.nth(4)).toContainText('reading');
  });

  test('ellipsis demo: the cut texts take their rows, the status says so, and the tip shows the whole text', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Ellipsis');
    await activatePreview(pre(demo));
    const fields = pre(demo).locator('.field');
    const height = (index: number) => fields.nth(index).locator('.ads-typography').first().evaluate((e) => Math.round(e.getBoundingClientRect().height));
    expect(await height(0)).toBe(22);
    expect(await height(1)).toBe(66);
    await expect(fields.nth(2)).toContainText('The text is cut');
    await fields.nth(0).locator('.ads-typography-content').hover();
    await expect(page.getByRole('tooltip')).toContainText('Ant Design, a design language');
  });

  test('expand demos: each paragraph expands on its own', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Expand and collapse');
    await activatePreview(pre(demo));
    const fields = pre(demo).locator('.field');
    const height = (index: number) => fields.nth(index).locator('.ads-typography').first().evaluate((e) => e.getBoundingClientRect().height);
    const before = [await height(0), await height(1), await height(2)];
    expect(before.map(Math.round)).toEqual([44, 44, 44]);
    await fields.nth(1).getByRole('button', { name: 'Expand' }).click();
    await expect(fields.nth(1)).toContainText('Expanded');
    expect(await height(1)).toBeGreaterThan(before[1]);
    expect(Math.round(await height(0))).toBe(44);
    expect(Math.round(await height(2))).toBe(44);
    await expect(fields.nth(2).getByRole('button', { name: 'Read on' })).toBeVisible();
  });

  test('controlled demo: the switch changes only its paragraph, and the slider only the other', async ({ page }) => {
    await open(page, 'components/typography/');
    const demo = demoOf(page, 'Controlled');
    const fields = pre(demo).locator('.field');
    const height = (index: number) => fields.nth(index).locator('.ads-typography').first().evaluate((e) => Math.round(e.getBoundingClientRect().height));
    await expect.poll(() => height(0)).toBe(44);
    await fields.nth(0).getByRole('switch').click();
    await expect.poll(() => height(0)).toBeGreaterThan(44);
    expect(await height(1)).toBe(44);
    await fields.nth(1).getByRole('slider').fill('4');
    await expect.poll(() => height(1)).toBe(88);
  });

  test('on a phone nothing sticks out sideways', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'components/typography/');
    await expect(page.locator('.demo-pre .ads-typography').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  for (const lang of LANGS) {
    test(`${lang}: the page has its texts and the API rows`, async ({ page }) => {
      await open(page, rel('/components/typography/', lang));
      await expect(page.locator('h1')).toContainText('Typography');
      await expect(page.locator('section.demo')).toHaveCount(typographyDemos.length);
      await expect(page.locator('table.api').first()).toContainText('ellipsis');
    });
  }
});

test.describe('the footer on the narrowest phone', () => {
  test.use({ viewport: { width: 320, height: 800 } });
  // The longest words differ from one language to another: the Russian ones left the screen by 10 px.
  for (const prefix of ['', 'ru/', 'zh/']) {
    test(`/${prefix}: the footer stays inside the screen and the page does not scroll sideways`, async ({ page }) => {
      await open(page, `${prefix}components/empty/`);
      const farthest = await page.locator('.ftr').evaluate((footer) => Math.max(...[...footer.querySelectorAll('*')].map((element) => element.getBoundingClientRect().right)));
      expect(farthest).toBeLessThanOrEqual(320);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});

// The six widths of the check by eye (phone 320 and 390, tablet 768 and 1024, desktop 1100 and 1440). The narrowest
// phone runs in the three engines; the other widths run in Chromium only, so that CI stays within its time.
for (const width of [320, 390, 768, 1024, 1100, 1440]) {
  test.describe(width === 320 ? 'demos of a component page: on the narrowest phone' : `demos of a component page: at ${width} px`, { tag: width === 320 ? [] : '@chromium' }, () => {
    const componentPaths = allPages.map((entry) => entry.path).filter((path) => path.startsWith('/components/') && path !== '/components/');
    test.use({ viewport: { width, height: 800 } });
    for (const path of componentPaths) {
      test(`${path}: nothing of an example goes out of its box at the sides`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await open(page, rel(path));
        await expect(page.locator('section.demo').first()).toBeVisible();
        const out = await page.locator('section.demo .demo-pre').evaluateAll((previews) =>
          previews.flatMap((preview) => {
            const box = preview.getBoundingClientRect();
            const past = (element: Element): boolean => {
              const style = getComputedStyle(element);
              // A layer (a popup, a fixed example) is placed on its own.
              if (style.position === 'absolute' || style.position === 'fixed' || style.display === 'none' || style.visibility === 'hidden') return false;
              const own = element.getBoundingClientRect();
              if (own.width > 0 && (own.right > box.right + 1 || own.left < box.left - 1)) return true;
              // What scrolls or cuts on its own answers for what it holds.
              return style.overflowX === 'visible' && [...element.children].some(past);
            };
            return [...preview.children].some(past) ? [preview.closest('section.demo')?.querySelector('.demo-title')?.textContent] : [];
          })
        );
        expect(out).toEqual([]);
      });
    }
  });
}

test.describe('demos of a component page: the title of an example', () => {
  /** Where the title and the description of each example stand, from the line between the example and its text. */
  const headsOf = (page: Page) =>
    page.locator('section.demo .demo-meta').evaluateAll((metas) =>
      metas.map((meta) => {
        const line = meta.getBoundingClientRect().top;
        const title = meta.querySelector('.demo-title')!;
        const box = title.getBoundingClientRect();
        const text = meta.querySelector('.demo-desc')!.getBoundingClientRect();
        const rows = Math.round(box.height / parseFloat(getComputedStyle(title).lineHeight));
        return { name: title.textContent, rows, top: box.top - line, bottom: box.bottom - line, text: text.top - line };
      })
    );

  for (const path of ['components/date-picker/', 'ru/components/date-picker/']) {
    test(`${path}: a title of two lines does not cover the description`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await open(page, path);
      await expect(page.locator('section.demo').first()).toBeVisible();
      const heads = await headsOf(page);
      expect(heads.some((head) => head.rows > 1)).toBe(true);
      expect(heads.filter((head) => head.bottom > head.text).map((head) => head.name)).toEqual([]);
    });
  }

  test('a title of one line stands on the line above the description', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'components/date-picker/');
    await expect(page.locator('section.demo').first()).toBeVisible();
    for (const head of await headsOf(page)) {
      expect(head.rows, String(head.name)).toBe(1);
      expect(head.top, String(head.name)).toBeCloseTo(-11, 0);
      expect(head.text, String(head.name)).toBeCloseTo(23, 0);
    }
  });
});

test.describe('token tables of the pickers', () => {
  for (const path of ['components/date-picker/', 'components/time-picker/']) {
    for (const width of [768, 1440]) {
      test(`${path} at ${width}: a long value wraps and leaves room for the descriptions`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await open(page, path);
        const wrap = page.locator('#tokens .tbl-wrap, #tokens ~ .tbl-wrap').first();
        const seen = await wrap.evaluate((box) => ({
          over: box.scrollWidth - box.clientWidth,
          description: box.querySelector('tbody td')!.getBoundingClientRect().width
        }));
        expect(seen.over).toBeLessThanOrEqual(0);
        expect(seen.description).toBeGreaterThan(180);
      });
    }
  }
});

test.describe('demos of a component page: reading order', () => {
  const componentPaths = allPages.map((entry) => entry.path).filter((path) => path.startsWith('/components/') && path !== '/components/');
  const boxesOf = (page: Page) =>
    page.locator('section.demo').evaluateAll((demos) =>
      demos.map((demo) => {
        const r = demo.getBoundingClientRect();
        return { x: r.x, width: r.width, top: r.top + scrollY, bottom: r.bottom + scrollY, wide: demo.classList.contains('wide') };
      })
    );

  test('Hide code comes before Edit code visually and by keyboard, and Edit opens the same playground', async ({ page }) => {
    await open(page, 'components/button/');
    const demo = page.locator('#example-types');
    const toggle = demo.locator('.demo-act button[aria-expanded]');
    await toggle.press('Enter');
    const hide = demo.locator('.demo-hide button');
    const edit = demo.getByRole('link', { name: 'Edit code (opens in a new tab)' });
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(hide).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(edit).toBeFocused();
    await expect(edit).toHaveAttribute('href', (await demo.locator('.demo-act a').getAttribute('href'))!);
    await expect(edit).toHaveAttribute('target', '_blank');
    const left = (await hide.boundingBox())!;
    expect(left.x + left.width).toBeLessThan((await edit.boundingBox())!.x);
    await page.mouse.move(0, 0);
    const neutral = await hide.evaluate((el) => getComputedStyle(el).color);
    await expect(edit).toHaveCSS('color', neutral);
    await hide.hover();
    await expect(hide).not.toHaveCSS('color', neutral);
    const hover = await hide.evaluate((el) => getComputedStyle(el).color);
    await edit.hover();
    await expect(edit).toHaveCSS('color', hover);
    await page.keyboard.press('Escape');
    await expect(demo.locator('.demo-code')).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('Hide code gives the focus to the toggle at once, not after the closing animation', async ({ page }) => {
    await open(page, 'components/button/');
    const demo = page.locator('#example-types');
    const toggle = demo.locator('.demo-act button[aria-expanded]');
    for (const close of ['button', 'Escape'] as const) {
      await toggle.press('Enter');
      await demo.locator('.demo-hide button').focus();
      await expect.poll(() => demo.locator('.demo-code').evaluate((panel) => panel.getAnimations().length)).toBe(0);
      const seen = await demo.evaluate(async (section, how) => {
        const focused = document.activeElement as HTMLElement;
        if (how === 'button') focused.click();
        else focused.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
        const button = section.querySelector('.demo-act button[aria-expanded]');
        const panel = section.querySelector<HTMLElement>('.demo-code')!;
        // Hold the animation before the first frame: on a slow machine it could end before the focus is read.
        for (let turn = 0; turn < 100 && !panel.getAnimations().length; turn++) await Promise.resolve();
        const animation = panel.getAnimations()[0];
        animation?.pause();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const state = { focused: document.activeElement === button, closing: !!animation && !panel.hidden };
        animation?.play();
        return state;
      }, close);
      expect(seen, close).toEqual({ focused: true, closing: true });
      await expect(demo.locator('.demo-code')).toBeHidden();
      await expect(toggle).toBeFocused();
    }
  });

  test('Tab visits code only when lines overflow and can leave the panel in either direction', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'components/button/');
    const demo = page.locator('#example-types');
    const toggle = demo.locator('.demo-act button[aria-expanded]');
    const hide = demo.locator('.demo-hide button');
    const edit = demo.locator('.demo-hide a');
    const pre = demo.locator('.demo-code pre');
    await toggle.press('Enter');
    for (const width of [1440, 320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = width === 320;
      await expect.poll(() => pre.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(overflow);
      await expect(pre).toHaveJSProperty('tabIndex', overflow ? 0 : -1);
      await edit.press('Tab');
      if (overflow) {
        await expect(pre).toBeFocused();
        await page.keyboard.press('ArrowRight');
        await expect.poll(() => pre.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
        await page.keyboard.press('Tab');
      }
      await expect(demo.locator(':focus')).toHaveCount(0);
      // The next example lies under the code: the code has closed, so that the focus is seen.
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Shift+Tab');
      await expect(toggle).toBeFocused();
      await toggle.press('Enter');
      await (overflow ? pre : edit).focus();
      if (overflow) {
        await page.keyboard.press('Shift+Tab');
      }
      await expect(edit).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await expect(hide).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await expect(toggle).toBeFocused();
    }
  });

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    test(`code expands and collapses with motion preference ${reducedMotion}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await open(page, 'components/button/');
      const demo = page.locator('section.demo').first();
      const code = demo.locator('.demo-code');
      for (const expanding of [true, false]) {
        const heights = await demo.evaluate(async (section) => {
          const panel = section.querySelector<HTMLElement>('.demo-code')!;
          section.querySelector<HTMLButtonElement>('button[aria-expanded]')!.click();
          await new Promise(requestAnimationFrame);
          const animation = panel.getAnimations()[0];
          if (!animation) return [];
          animation.pause();
          const duration = Number(animation.effect!.getTiming().duration);
          const sizes = [0.25, 0.75].map((fraction) => {
            animation.currentTime = duration * fraction;
            return panel.getBoundingClientRect().height;
          });
          animation.play();
          return sizes;
        });
        if (reducedMotion === 'reduce') expect(heights).toEqual([]);
        else if (expanding) expect(heights[1]).toBeGreaterThan(heights[0]);
        else expect(heights[1]).toBeLessThan(heights[0]);
        await expect.poll(() => code.evaluate((panel) => panel.getAnimations().length)).toBe(0);
        await expect(code).toBeVisible({ visible: expanding });
      }
    });
  }

  for (const [name, viewport] of [['a laptop', { width: 1440, height: 900 }], ['a phone', { width: 390, height: 844 }]] as const) {
    test.describe(`the open code on ${name}`, () => {
      test.use({ viewport });
      const toggleOf = (page: Page, i: number) => page.locator('section.demo').nth(i).locator('.demo-act button[aria-expanded]');
      const settled = (page: Page, i: number) =>
        expect.poll(() => page.locator('section.demo').nth(i).locator('.demo-code').evaluate((panel) => panel.getAnimations().length)).toBe(0);
      const places = (page: Page) =>
        page.locator('section.demo, .art h2[id], .ftr').evaluateAll((blocks) =>
          blocks.map((block) => {
            const r = block.getBoundingClientRect();
            return [r.top + scrollY, r.height];
          })
        );
      // Not rounded: a place at half a pixel goes up or down with the scroll of the page.
      const stays = async (page: Page, before: number[][], when: string) => {
        const after = await places(page);
        expect(after.length, when).toBe(before.length);
        const moved = after.flatMap((place, i) => place.map((value, side) => Math.abs(value - before[i][side])));
        expect(Math.max(...moved), when).toBeLessThan(0.5);
      };

      test('no block of the page moves when the code opens and closes', async ({ page }) => {
        await open(page, 'components/button/');
        await toggleOf(page, 0).scrollIntoViewIfNeeded();
        const before = await places(page);
        for (const shown of [true, false]) {
          await toggleOf(page, 0).click();
          await expect(page.locator('section.demo').first().locator('.demo-code')).toBeVisible({ visible: shown });
          await settled(page, 0);
          await stays(page, before, shown ? 'open' : 'closed');
        }
      });

      test('the code of another example closes the code open before it', async ({ page }) => {
        await open(page, 'components/button/');
        const code = (i: number) => page.locator('section.demo').nth(i).locator('.demo-code');
        // The lower one first: the example above it is not covered and can be pressed.
        for (const [now, last] of [[4, 0], [2, 4], [0, 2]]) {
          await toggleOf(page, now).click();
          await expect(code(now)).toBeVisible();
          await expect(code(last)).toBeHidden();
          await expect(page.locator('.demo-act button[aria-expanded="true"]')).toHaveCount(1);
          await expect(toggleOf(page, now)).toBeFocused();
        }
      });

      test('the code closes when the focus or a link of the page goes to a block under it', async ({ page }) => {
        await open(page, 'components/button/');
        const code = page.locator('section.demo').first().locator('.demo-code');
        const under = page.locator('section.demo').nth(1); // wide: under the first one on a laptop too
        const show = async () => {
          await toggleOf(page, 0).press('Enter');
          await expect(code).toBeVisible();
          await settled(page, 0);
        };
        await show();
        const button = under.locator('.demo-pre button').first();
        await button.focus();
        await expect(code).toBeHidden();
        await expect(button).toBeFocused();
        await show();
        // The contents are hidden on a phone: the same link, pressed by its address.
        await page.evaluate((id) => {
          const link = document.body.appendChild(document.createElement('a'));
          link.href = `#${id}`;
          link.click();
          link.remove();
        }, await under.getAttribute('id'));
        await expect(code).toBeHidden();
      });

      test('before the scripts load the code lies over the page as well, one at a time', async ({ browser, baseURL }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, viewport, baseURL });
        const page = await context.newPage();
        await page.goto('components/button/');
        const source = (i: number) => page.locator('section.demo').nth(i).locator('.demo-source');
        const before = await places(page);
        for (const [now, last] of [[1, 0], [0, 1]]) {
          await source(now).locator('summary').click();
          await expect(source(now).locator('pre')).toBeVisible();
          await expect(source(last).locator('pre')).toBeHidden();
          await stays(page, before, `example ${now + 1} is open`);
        }
        await context.close();
      });

      test('the code of the last example can be scrolled to its end and lies over the blocks below', async ({ page }) => {
        await open(page, 'components/button/');
        const demo = page.locator('section.demo').last();
        await demo.locator('.demo-act button[aria-expanded]').click();
        const code = demo.locator('.demo-code');
        await expect(code).toBeVisible();
        await expect.poll(() => code.evaluate((panel) => panel.getAnimations().length)).toBe(0);
        const seen = await code.evaluate((panel) => {
          document.documentElement.style.scrollBehavior = 'auto';
          panel.scrollIntoView({ block: 'end' });
          const r = panel.getBoundingClientRect();
          return { end: r.bottom <= innerHeight + 1, top: panel.contains(document.elementFromPoint(r.left + 20, r.bottom - 12)) };
        });
        expect(seen).toEqual({ end: true, top: true });
      });
    });
  }

  test.describe('on a laptop', () => {
    test.use({ viewport: { width: 1440, height: 900 } });
    for (const path of componentPaths) {
      test(`${path}: odd demos on the left, even ones on the right, each 16 px below the one before it in its column`, async ({ page }) => {
        await open(page, rel(path));
        await expect(page.locator('.demos')).toHaveClass(/packed/);
        // Read again until it holds: a demo that is still changing its height is placed in the next frame.
        await expect(async () => {
          const boxes = await boxesOf(page);
          expect(boxes.length).toBeGreaterThan(1);
          const left = Math.min(...boxes.map((box) => box.x));
          const full = await page.locator('.demos').evaluate((list) => list.getBoundingClientRect().width);
          const half = (full - 16) / 2;
          // A narrow demo with no partner between wide ones (or a wide one and an end of the list) takes the whole row.
          const alone = (i: number) =>
            !boxes[i].wide && (i === 0 || boxes[i - 1].wide) && (i === boxes.length - 1 || boxes[i + 1].wide);
          let next: 'left' | 'right' = 'left';
          let bottomLeft: number | undefined; // the bottom of the last demo of each column
          let bottomRight: number | undefined;
          boxes.forEach((box, i) => {
            const name = `demo ${i + 1}`;
            if (box.wide || alone(i)) {
              expect(Math.abs(box.x - left), `${name} (whole row) starts at the left edge`).toBeLessThan(1);
              expect(Math.abs(box.width - full), `${name} (whole row) is as wide as the list`).toBeLessThan(1);
              const above = Math.max(bottomLeft ?? -Infinity, bottomRight ?? -Infinity);
              if (above > -Infinity) expect(Math.abs(box.top - above - 16), `${name} (whole row) is 16 px below both columns`).toBeLessThan(1.5);
              bottomLeft = bottomRight = box.bottom;
              next = 'left';
              return;
            }
            expect(Math.abs(box.width - half), `${name} is half of the list`).toBeLessThan(1);
            if (next === 'left') expect(Math.abs(box.x - left), `${name} is in the left column`).toBeLessThan(1);
            else expect(Math.abs(box.x - (left + half + 16)), `${name} is in the right column`).toBeLessThan(1);
            const above = next === 'left' ? bottomLeft : bottomRight;
            if (above !== undefined) expect(Math.abs(box.top - above - 16), `${name} is 16 px below the demo before it in its column`).toBeLessThan(1.5);
            if (next === 'left') bottomLeft = box.bottom;
            else bottomRight = box.bottom;
            next = next === 'left' ? 'right' : 'left';
          });
        }).toPass({ timeout: 5000 });
      });
    }

    // The code of a narrow demo drops down over the whole list, from the left column and from the right one alike.
    for (const index of [0, 1]) {
      test(`the open code of the ${index ? 'right' : 'left'} demo is as wide as the list and lies over the other column`, async ({ page }) => {
        await open(page, 'components/select/');
        const demo = page.locator('section.demo').nth(index);
        await demo.getByRole('button', { name: 'Show code' }).click();
        const code = demo.locator('.demo-code');
        await expect(code).toBeVisible();
        const list = await page.locator('.demos').boundingBox();
        const box = await code.boundingBox();
        expect(Math.abs(box!.x - list!.x), 'the code starts at the left edge of the list').toBeLessThan(1);
        expect(Math.abs(box!.width - list!.width), 'the code is as wide as the list').toBeLessThan(1);
        // A point of the code over the other column belongs to the code, not to the demo under it.
        await code.evaluate((panel) => Promise.all(panel.getAnimations().map((animation) => animation.finished)));
        await code.locator('pre').evaluate((pre) => pre.scrollIntoView({ block: 'center' }));
        const over = await code.evaluate((panel, right) => {
          const r = panel.getBoundingClientRect();
          const x = right ? r.left + r.width * 0.25 : r.left + r.width * 0.75;
          return panel.contains(document.elementFromPoint(x, Math.min(r.bottom, innerHeight) - 80));
        }, index === 1);
        expect(over).toBe(true);
      });
    }

    test('"Hide code" stays at the bottom of the screen inside long code, closes it and gives the focus back to the toggle', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, 'components/select/');
      const demo = page.locator('section.demo').nth(1);
      const toggle = demo.locator('.demo-act').getByRole('button', { name: 'Show code' });
      await toggle.click();
      const pre = demo.locator('.demo-code pre');
      // The middle of the code in the middle of the screen: its end is below the screen.
      await pre.evaluate((element) => {
        const r = element.getBoundingClientRect();
        scrollBy(0, r.top + r.height / 2 - innerHeight / 2);
      });
      expect(await pre.evaluate((element) => element.getBoundingClientRect().bottom > innerHeight + 100)).toBe(true);
      const hide = demo.locator('.demo-hide').getByRole('button', { name: 'Hide code' });
      await expect(async () => {
        const box = (await hide.boundingBox())!;
        const edit = (await demo.locator('.demo-hide a').boundingBox())!;
        expect(Math.abs(edit.y - box.y)).toBeLessThan(1);
        const height = page.viewportSize()!.height;
        expect(box.y + box.height).toBeLessThanOrEqual(height);
        expect(box.y + box.height).toBeGreaterThan(height - 100);
      }).toPass({ timeout: 3000 });
      await hide.click();
      await expect(demo.locator('.demo-code')).toBeHidden();
      await expect(demo.locator('.demo-act').getByRole('button', { name: 'Show code' })).toBeFocused();
    });

    for (const how of ['a press', 'Enter', 'Escape'] as const) {
      test(`closing the code from its panel with ${how} neither scrolls the page nor shows the Tooltip of the toggle`, async ({ page }) => {
        await open(page, 'components/select/');
        const demo = page.locator('section.demo').nth(1);
        const toggle = demo.locator('.demo-act button[aria-expanded]');
        const code = demo.locator('.demo-code');
        await toggle.click();
        await expect.poll(() => code.evaluate((panel) => panel.getAnimations().length)).toBe(0);
        await code.evaluate((panel) => {
          document.documentElement.style.scrollBehavior = 'auto';
          const r = panel.getBoundingClientRect();
          scrollBy(0, r.top + r.height / 2 - innerHeight / 2);
        });
        const hide = demo.locator('.demo-hide button');
        await expect(hide).toBeInViewport();
        await expect(toggle).not.toBeInViewport();
        await hide.evaluate((button) => button.focus({ preventScroll: true }));
        const before = await page.evaluate(() => scrollY);
        if (how === 'a press') await hide.click();
        else await page.keyboard.press(how);
        await expect(code).toBeHidden();
        await expect(toggle).toBeFocused();
        await page.mouse.move(0, 0); // off whatever the code uncovered under the pointer
        await page.waitForTimeout(500); // nothing happens: no smooth scroll starts, no Tooltip opens
        expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThan(1);
        await expect(page.getByRole('tooltip')).toHaveCount(0);
      });
    }

    test('with only the top of the code on the screen, "Hide code" stays 30 px under the top of the code', async ({ page }) => {
      await open(page, 'components/select/');
      const demo = page.locator('section.demo').nth(1);
      await demo.locator('.demo-act').getByRole('button', { name: 'Show code' }).click();
      const code = demo.locator('.demo-code');
      const hide = demo.locator('.demo-hide').getByRole('button', { name: 'Hide code' });
      // The top of the code 30, 60 and 120 px above the bottom of the screen: the button may be cut by the screen, never
      // above the code.
      for (const shown of [30, 60, 120]) {
        await code.evaluate((panel, shown) => scrollBy(0, panel.getBoundingClientRect().top - innerHeight + shown), shown);
        await expect(async () => {
          const top = (await code.boundingBox())!.y;
          const button = (await hide.boundingBox())!.y;
          expect(button - top, `${shown} px of the code on the screen`).toBeGreaterThanOrEqual(29.5);
        }).toPass({ timeout: 3000 });
      }
    });

    test('Escape closes the code from its buttons (after their Tooltip), but not from a control of the example', async ({ page }) => {
      await open(page, 'components/select/');
      const demo = page.locator('section.demo').first();
      const toggle = demo.locator('.demo-act button[aria-expanded]');
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      // In the example Escape is the example's own: closing a list, clearing a search.
      await demo.locator('.demo-pre').getByRole('combobox').first().focus();
      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await toggle.focus();
      // The focus shows the Tooltip of the toggle: the first Escape closes it, the nearest popup, and the code stays.
      await expect(page.getByRole('tooltip')).toHaveText('Hide code');
      await page.keyboard.press('Escape');
      await expect(page.getByRole('tooltip')).toHaveCount(0);
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(toggle).toBeFocused();
    });
  });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });
    for (const path of componentPaths) {
      test(`${path}: one column, in order`, async ({ page }) => {
        await open(page, rel(path));
        const boxes = await boxesOf(page);
        expect(boxes.length).toBeGreaterThan(1);
        boxes.forEach((box, i) => {
          expect(Math.abs(box.x - boxes[0].x), `demo ${i + 1} is in the one column`).toBeLessThan(1);
          if (i > 0) expect(box.top, `demo ${i + 1} is below demo ${i}`).toBeGreaterThanOrEqual(boxes[i - 1].bottom - 1);
        });
      });
    }

    test('the open code stays inside its demo, with "Hide code" under it', async ({ page }) => {
      await open(page, 'components/select/');
      const demo = page.locator('section.demo').nth(1);
      await demo.getByRole('button', { name: 'Show code' }).click();
      const outer = (await demo.boundingBox())!;
      const code = (await demo.locator('.demo-code').boundingBox())!;
      expect(code.x).toBeGreaterThanOrEqual(outer.x);
      expect(code.x + code.width).toBeLessThanOrEqual(outer.x + outer.width + 0.5);
      await demo.locator('.demo-hide').getByRole('button', { name: 'Hide code' }).click();
      await expect(demo.locator('.demo-code')).toBeHidden();
    });
  });
});

test.describe('Message page', () => {
  // A message fades in; a rectangle or a colour read in its first frames is the one of a half-shown message.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/message/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(messageDemos.length);

    for (let i = 0; i < messageDemos.length; i++) {
      const demo = examples.nth(i);
      // Nothing is on the page before a press: the layer appears with the first message and goes with the last one.
      await expect(demo.locator('.demo-pre').getByRole('button').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/message/${String(i + 1).padStart(2, '0')}-${messageDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('a press shows a message; an error is an alert and the others are status; the layer leaves with the last message', async ({ page }) => {
    await open(page, 'components/message/');
    await expect(page.locator('.ads-message-list')).toHaveCount(0);

    const types = demoOf(page, 'Types').locator('.demo-pre');
    await types.scrollIntoViewIfNeeded();
    await types.getByRole('button', { name: 'success', exact: true }).click();
    const done = page.locator('.ads-message-success');
    await expect(done).toHaveText(/This is a success message/);
    await expect(done).toHaveAttribute('role', 'status');

    await types.getByRole('button', { name: 'error', exact: true }).click();
    const failed = page.locator('.ads-message-error');
    await expect(failed).toHaveText(/This is an error message/);
    await expect(failed).toHaveAttribute('role', 'alert');

    // Both go by themselves (3 s), and then the page is as it was.
    await expect(page.locator('.ads-message')).toHaveCount(0, { timeout: 8000 });
    await expect(page.locator('.ads-message-list')).toHaveCount(0);
  });

  test('closable: the button closes a message that stays', async ({ page }) => {
    await open(page, 'components/message/');
    const demo = demoOf(page, 'Close button').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'stays', exact: true }).click();
    const kept = page.locator('.ads-message').filter({ hasText: 'A message that stays' });
    await expect(kept).toBeVisible();
    // duration 0: it is still there after a pause longer than the default 3 s would allow.
    await page.waitForTimeout(3500);
    await expect(kept).toBeVisible();
    await kept.locator('.ads-message-close').click();
    await expect(kept).toHaveCount(0);
  });

  test('the container example: a modal dialog covers a layer in the body, a layer in the dialog stands above it, and the setting is given back', async ({ page }) => {
    await open(page, 'components/message/');
    const demo = demoOf(page, 'Container').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const dialog = demo.locator('dialog');
    const note = page.locator('.container-demo');
    // Whether the message is what the pointer would meet at its centre, or the dialog (its backdrop) is on top of it.
    const reachable = () =>
      note.evaluate((element) => {
        const box = element.getBoundingClientRect();
        return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
      });

    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-message-list')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Open the dialog' }).click();
    await expect(dialog).toBeVisible();

    // Not set: the layer is in the body, and the dialog is over it.
    await dialog.getByRole('button', { name: 'Show a message' }).first().click();
    await expect(dialog.locator('.out').first()).toContainText('The layer is in the body');
    await expect(note).toHaveCount(1);
    await expect(dialog.locator('.ads-message-list')).toHaveCount(0);
    await expect.poll(reachable, { message: 'covered by the dialog' }).toBe(false);

    // The dialog: the layer moves into it (the same message, updated), and now it can be reached and closed.
    await dialog.getByRole('button', { name: 'Show a message' }).last().click();
    await expect(dialog.locator('.out').last()).toContainText('The layer is in the dialog');
    await expect(dialog.locator('.out').first()).toContainText('Press to see');
    await expect(dialog.locator('.ads-message-list')).toHaveCount(1);
    await expect.poll(reachable, { message: 'above the dialog' }).toBe(true);
    await note.locator('.ads-message-close').click();
    await expect(note).toHaveCount(0);

    // The dialog closes: the setting is given back, so a message of another example puts its layer in the body.
    await dialog.getByRole('button', { name: 'Close the dialog' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-message-list')).toHaveCount(0);
    await demoOf(page, 'Basic').locator('.demo-pre').getByRole('button').first().click();
    await expect(page.locator('.ads-message-list')).toHaveCount(1);
    await expect(dialog.locator('.ads-message-list')).toHaveCount(0);
  });

  test('the container example: Escape closes the dialog and takes its message and its setting with it', async ({ page }) => {
    await open(page, 'components/message/');
    const demo = demoOf(page, 'Container').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const dialog = demo.locator('dialog');
    await demo.getByRole('button', { name: 'Open the dialog' }).click();
    await dialog.getByRole('button', { name: 'Show a message' }).last().click();
    await expect(dialog.locator('.ads-message-list')).toHaveCount(1);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-message-list')).toHaveCount(0);
    await expect(dialog.locator('.out').last()).toContainText('Press to see');
  });
});

test.describe('Notification page', () => {
  // A notification fades in; a rectangle or a colour read in its first frames is the one of a half-shown notification.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/notification/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(notificationDemos.length);

    for (let i = 0; i < notificationDemos.length; i++) {
      const demo = examples.nth(i);
      // Nothing is on the page before a press: the layer appears with the first notification and goes with the last one.
      await expect(demo.locator('.demo-pre').getByRole('button').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/notification/${String(i + 1).padStart(2, '0')}-${notificationDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('a press shows a notification; an error is an alert and the others are status; the layer leaves with the last one', async ({ page }) => {
    await open(page, 'components/notification/');
    await expect(page.locator('.ads-notification-layer')).toHaveCount(0);

    const types = demoOf(page, 'Types').locator('.demo-pre');
    await types.scrollIntoViewIfNeeded();
    await types.getByRole('button', { name: 'success', exact: true }).click();
    const done = page.locator('.ads-notification-success');
    await expect(done).toContainText('Saved');
    await expect(done).toHaveAttribute('role', 'status');

    await types.getByRole('button', { name: 'error', exact: true }).click();
    const failed = page.locator('.ads-notification-error');
    await expect(failed).toContainText('Upload failed');
    await expect(failed).toHaveAttribute('role', 'alert');

    // Both go by themselves (4.5 s), and then the page is as it was.
    await expect(page.locator('.ads-notification')).toHaveCount(0, { timeout: 9000 });
    await expect(page.locator('.ads-notification-layer')).toHaveCount(0);
  });

  test('the container example: a modal dialog covers a layer in the body, a layer in the dialog stands above it, and the setting is given back', async ({ page }) => {
    await open(page, 'components/notification/');
    const demo = demoOf(page, 'Container').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const dialog = demo.locator('dialog');
    const note = page.locator('[data-demo="container"]');
    // Whether the notification is what the pointer would meet at its centre, or the dialog (its backdrop) is on top of it.
    const reachable = () =>
      note.evaluate((element) => {
        const box = element.getBoundingClientRect();
        return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
      });

    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-notification-layer')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Open the dialog' }).click();
    await expect(dialog).toBeVisible();

    // Not set: the layer is in the body, and the dialog is over it.
    await dialog.getByRole('button', { name: 'Show a notification' }).first().click();
    await expect(dialog.locator('.out').first()).toContainText('The layer is in the body');
    await expect(note).toHaveCount(1);
    await expect(dialog.locator('.ads-notification-layer')).toHaveCount(0);
    await expect.poll(reachable, { message: 'covered by the dialog' }).toBe(false);

    // The dialog: the layer moves into it (the same notification, updated), and now it can be reached and closed.
    await dialog.getByRole('button', { name: 'Show a notification' }).last().click();
    await expect(dialog.locator('.out').last()).toContainText('The layer is in the dialog');
    await expect(dialog.locator('.out').first()).toContainText('Press to see');
    await expect(dialog.locator('.ads-notification-layer')).toHaveCount(1);
    await expect.poll(reachable, { message: 'above the dialog' }).toBe(true);
    await note.locator('.ads-notification-close').click();
    await expect(note).toHaveCount(0);

    // The dialog closes: the setting is given back, so a notification of another example puts its layer in the body.
    await dialog.getByRole('button', { name: 'Close the dialog' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-notification-layer')).toHaveCount(0);
    await demoOf(page, 'Basic').locator('.demo-pre').getByRole('button').first().click();
    await expect(page.locator('.ads-notification-layer')).toHaveCount(1);
    await expect(dialog.locator('.ads-notification-layer')).toHaveCount(0);
  });

  test('the container example: Escape closes the dialog and takes its notification and its setting with it', async ({ page }) => {
    await open(page, 'components/notification/');
    const demo = demoOf(page, 'Container').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const dialog = demo.locator('dialog');
    await demo.getByRole('button', { name: 'Open the dialog' }).click();
    await dialog.getByRole('button', { name: 'Show a notification' }).last().click();
    await expect(dialog.locator('.ads-notification-layer')).toHaveCount(1);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.locator('.ads-notification-layer')).toHaveCount(0);
    await expect(dialog.locator('.out').last()).toContainText('Press to see');
  });

  test('the six places: each button opens a notification in its own place', async ({ page }) => {
    await open(page, 'components/notification/');
    const demo = demoOf(page, 'Placement').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const placement of ['topLeft', 'top', 'topRight', 'bottomLeft', 'bottom', 'bottomRight']) {
      await demo.getByRole('button', { name: placement, exact: true }).click();
      await expect(page.locator(`.ads-notification-list[data-placement="${placement}"] .ads-notification`)).toHaveCount(1);
    }
  });

  test('the close button closes a notification that stays, and onclose says why', async ({ page }) => {
    await open(page, 'components/notification/');
    const demo = demoOf(page, 'Click and close').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open', exact: true }).click();
    const note = page.locator('.ads-notification').filter({ hasText: 'Click me, or close me' });
    await expect(note).toBeVisible();
    await note.locator('.ads-notification-close').click();
    await expect(note).toHaveCount(0);
    await expect(demo.getByRole('status')).toContainText('closed by: user');
  });

  test('the stack: past three the older ones lie behind the newest, and the examples do not touch each other', async ({ page }) => {
    await open(page, 'components/notification/');
    const demo = demoOf(page, 'Stack').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (let index = 0; index < 4; index++) await demo.getByRole('button', { name: 'Open', exact: true }).click();
    // The button may stand under the place of the notifications: a pile with the pointer in it is open.
    await page.mouse.move(2, 2);
    await expect(page.locator('.ads-notification-piled')).toHaveCount(1);
    await demo.getByRole('button', { name: 'Destroy all' }).click();
    await expect(page.locator('.ads-notification')).toHaveCount(0);
    await demo.getByRole('switch', { name: 'stack' }).click();
    for (let index = 0; index < 4; index++) await demo.getByRole('button', { name: 'Open', exact: true }).click();
    await page.mouse.move(2, 2);
    await expect(page.locator('.ads-notification')).toHaveCount(4);
    await expect(page.locator('.ads-notification-piled')).toHaveCount(0);
  });
});

test.describe('Modal page', () => {
  // A Modal zooms in and fades; a rectangle or a focus read in its first frames is the one of a half-shown dialog.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/modal/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(modalDemos.length);

    for (let i = 0; i < modalDemos.length; i++) {
      const demo = examples.nth(i);
      // Nothing is open before a press: a closed Modal is not in the page.
      await expect(demo.locator('.demo-pre').getByRole('button').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/modal/${String(i + 1).padStart(2, '0')}-${modalDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('basic: a press opens the dialog and focus goes in; Escape closes it and focus comes back; OK closes it too', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const trigger = demo.getByRole('button', { name: 'Open Modal' });
    await trigger.click();

    const dialog = page.getByRole('dialog', { name: 'Basic Modal' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog.getByRole('button', { name: 'Close' })).toBeVisible();
    // The page behind is out of reach, and the page does not move.
    await expect(trigger).not.toBeFocused();
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(demo.locator('output')).toHaveText('cancelled, then closed');
    await expect(trigger).toBeFocused();

    // OK does not close by itself (closeOnOk is off); this example closes it in onok and says so, and the old text is gone.
    await trigger.click();
    await expect(demo.locator('output')).toHaveText('');
    await page.getByRole('dialog', { name: 'Basic Modal' }).getByRole('button', { name: 'OK' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(demo.locator('output')).toHaveText('OK pressed, then closed');
    await expect(trigger).toBeFocused();
  });

  test('select: the value can be changed again after the Modal is closed and opened again', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'A Select inside').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const city of ['porto', 'faro', 'lisbon']) {
      await demo.getByRole('button', { name: 'A form with a Select' }).click();
      const dialog = page.getByRole('dialog', { name: 'Where to?' });
      await page.getByRole('combobox', { name: 'City' }).click();
      await page.getByRole('option', { name: city }).click();
      await expect(dialog.locator('.ads-select')).toContainText(city);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
    }
  });

  test('the other examples set closeOnOk: OK closes a Modal whose close button is off, and a nested one on its own', async ({ page }) => {
    await open(page, 'components/modal/');
    const title = demoOf(page, 'Title and close button').locator('.demo-pre');
    await title.scrollIntoViewIfNeeded();
    await title.getByRole('button', { name: 'closable: false' }).click();
    const noClose = page.getByRole('dialog', { name: 'No close button' });
    await expect(noClose).toBeVisible();
    await expect(noClose.getByRole('button', { name: 'Close' })).toHaveCount(0);
    await noClose.getByRole('button', { name: 'OK' }).click();
    await expect(noClose).toHaveCount(0);

    const nested = demoOf(page, 'Nested Modals').locator('.demo-pre');
    await nested.scrollIntoViewIfNeeded();
    await nested.getByRole('button', { name: 'Open the first' }).click();
    await page.getByRole('dialog', { name: 'First' }).getByRole('button', { name: 'Open the second' }).click();
    const second = page.getByRole('dialog', { name: 'Second' });
    await expect(second).toBeVisible();
    // One dimming layer for the page, however many are open: the second one adds none (its dialog stands on the mask of the first).
    // (The layers of the closed Modals of other examples are in the page, hidden: only the visible masks count.)
    await expect(page.locator('.ads-modal-mask:visible')).toHaveCount(1);
    await second.getByRole('button', { name: 'OK' }).click();
    // Only the second is closed; the first is still there, with its mask.
    await expect(second).toHaveCount(0);
    await expect(page.getByRole('dialog', { name: 'First' })).toBeVisible();
    await expect(page.locator('.ads-modal-mask:visible')).toHaveCount(1);
  });

  test('closeOnOk: the first try is rejected and the dialog stays; the second closes it', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'Asynchronous close').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open (closeOnOk)' }).click();

    const dialog = page.getByRole('dialog', { name: 'Send the form' });
    await dialog.getByRole('button', { name: 'OK' }).click();
    // Loading while the Promise is pending; the rejected one keeps the dialog open.
    await expect(dialog.getByRole('button', { name: 'OK' })).toHaveClass(/loading/);
    await expect(dialog.getByRole('button', { name: 'OK' })).not.toHaveClass(/loading/, { timeout: 5000 });
    await expect(dialog).toBeVisible();

    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect(dialog).toHaveCount(0, { timeout: 5000 });
  });

  test('static dialogs: confirm is an alertdialog with Cancel and OK and no close button; the answer is awaited', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'The answer').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Ask' }).click();

    const dialog = page.getByRole('alertdialog', { name: 'Publish the post?' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Close' })).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'OK' })).toBeFocused();
    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(demo.locator('output')).toHaveText('You pressed OK');

    await demo.getByRole('button', { name: 'Ask' }).click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Cancel' }).click();
    await expect(demo.locator('output')).toHaveText('You cancelled');
  });

  test('static dialogs: info, success, warning and error have OK only, okCancel gives Cancel too', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'Static dialogs').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const kind of ['info', 'success', 'warning', 'error']) {
      await demo.getByRole('button', { name: kind, exact: true }).click();
      const dialog = page.getByRole('alertdialog');
      await expect(dialog.locator(`.ads-icon-${kind}`)).toBeVisible();
      await expect(dialog.getByRole('button')).toHaveCount(1);
      await page.keyboard.press('Enter');
      await expect(dialog).toHaveCount(0);
    }
    await demo.getByRole('button', { name: 'info + okCancel' }).click();
    await expect(page.getByRole('alertdialog').getByRole('button')).toHaveCount(2);
    await page.getByRole('alertdialog').getByRole('button', { name: 'Later' }).click();
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
  });

  test('independence: the two groups of one example have their own state (a run in one leaves the other as it was)', async ({ page }) => {
    await open(page, 'components/modal/');
    const demo = demoOf(page, 'Asynchronous close').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const sending = page.getByRole('dialog', { name: 'Send the form' });

    // The group "closeOnOk" fails its first try and keeps count of the tries.
    await demo.getByRole('button', { name: 'Open (closeOnOk)' }).click();
    await sending.getByRole('button', { name: 'OK' }).click();
    await expect(sending.getByRole('button', { name: 'OK' })).not.toHaveClass(/loading/, { timeout: 5000 });
    await expect(sending).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(sending).toHaveCount(0);

    // A whole run of the group "confirmLoading": it opens its own dialog, loads, closes itself.
    await demo.getByRole('button', { name: 'Open (confirmLoading)' }).click();
    const saving = page.getByRole('dialog', { name: 'Save the file' });
    await expect(page.getByRole('dialog')).toHaveCount(1);
    await saving.getByRole('button', { name: 'OK' }).click();
    await expect(saving).toHaveCount(0, { timeout: 5000 });

    // The first group is as it was left: its count is at one, so the next try (the second) succeeds and closes.
    await demo.getByRole('button', { name: 'Open (closeOnOk)' }).click();
    await sending.getByRole('button', { name: 'OK' }).click();
    await expect(sending).toHaveCount(0, { timeout: 5000 });
  });

  test('the page does not scroll sideways, and an open dialog fits a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'components/modal/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open Modal' }).click();
    const box = (await page.getByRole('dialog', { name: 'Basic Modal' }).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(390);
  });
});

test.describe('installation tabs', () => {
  test('arrow keys move the focus between the package managers and change the command', async ({ page }) => {
    await open(page, 'docs/getting-started/');
    const npm = page.getByRole('tab', { name: 'npm', exact: true });
    await npm.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'pnpm' })).toBeFocused();
    await expect(page.getByRole('tabpanel')).toContainText('pnpm add svelte-ant-design');
    await page.keyboard.press('End');
    await expect(page.getByRole('tab', { name: 'bun' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(npm).toBeFocused();
  });
});

test.describe('Form page', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'components/form/');
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  /** The live example, without the collapsed source code and the live region of the copy button. */
  const liveOf = (page: Page, title: string) => demoOf(page, title).locator('.demo-pre');

  /** The titles of the examples in which something ends past the stage. What scrolls on its own may hold more than it shows. */
  const pastTheStage = (page: Page) =>
    page.locator('.demo-pre .stage').evaluateAll((stages) =>
      stages.flatMap((stage) => {
        const limit = stage.getBoundingClientRect().right + 1;
        const wide = (element: Element): boolean => {
          const style = getComputedStyle(element);
          if (style.position === 'absolute' || style.position === 'fixed' || style.display === 'none') return false;
          const box = element.getBoundingClientRect();
          if (box.width > 0 && box.right > limit) return true;
          return style.overflowX === 'visible' && [...element.children].some(wide);
        };
        return [...stage.children].some(wide) ? [stage.closest('section.demo')?.querySelector('.demo-title')?.textContent] : [];
      })
    );

  test('status: the warning, one field of two and the native input take their colors, the other field stays plain', async ({ page }) => {
    const live = liveOf(page, 'Status of the fields');
    await activatePreview(live);
    await live.getByRole('textbox', { name: 'Warning' }).fill('ann');
    await live.getByRole('button', { name: 'Submit' }).click();
    const border = (locator: Locator) => locator.locator('xpath=ancestor::*[contains(concat(" ", @class, " "), " ads-input ")][1]');
    await expect(border(live.getByRole('textbox', { name: 'Warning' }))).toHaveCSS('border-top-color', 'rgb(250, 173, 20)');
    await expect(border(live.getByRole('textbox', { name: 'One field of two' }))).toHaveCSS('border-top-color', 'rgb(255, 77, 79)');
    await expect(live.getByRole('textbox', { name: 'Native input' })).toHaveCSS('border-top-color', 'rgb(255, 77, 79)');
    await expect(live.locator('.ads-select')).not.toHaveClass(/ads-select-status-/);
    await expect(live.getByRole('combobox', { name: 'Country code' })).not.toHaveAttribute('aria-invalid');
  });

  test('on the narrowest phone nothing of an example stands past its column', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/form/');
    await expect(page.locator('.demo-pre .stage')).toHaveCount(21);
    expect(await pastTheStage(page)).toEqual([]);
  });

  test('on the narrowest phone an example stays in its column after it is used', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/form/');
    // The inline layout does not fit: its sheet scrolls. A submitted result is one long word: it wraps.
    await liveOf(page, 'Layout').getByRole('radio', { name: 'inline', exact: true }).check();
    const binding = liveOf(page, 'Binding other controls');
    await binding.getByText('I agree').click();
    await binding.getByRole('button', { name: 'Submit' }).click();
    await expect(binding.getByRole('status')).toContainText('"plan"');
    expect(await pastTheStage(page)).toEqual([]);
  });

  test('binding: the function binding keeps every character that is typed, in the middle of the text too', async ({ page }) => {
    const binding = liveOf(page, 'Binding other controls');
    const input = binding.getByRole('textbox', { name: 'Function binding' });
    await input.fill('');
    await input.pressSequentially('dark 1.5');
    await expect(input).toHaveValue('dark 1.5');
    for (let step = 0; step < 4; step++) await input.press('ArrowLeft');
    await input.pressSequentially(' red');
    await expect(input).toHaveValue('dark red 1.5');
    await binding.getByText('I agree').click();
    await binding.getByRole('button', { name: 'Submit' }).click();
    await expect(binding.getByRole('status')).toContainText('"tags":["dark","red","1.5"]');
  });

  for (const [lang, path] of [['en', ''], ['ru', 'ru/'], ['zh', 'zh/']]) {
    test(`the tables of the props and of the methods fit the page of 1440 px (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, `${path}components/form/`);
      const wide = await page.locator('table').evaluateAll((tables) =>
        tables.flatMap((table) => {
          const past = table.getBoundingClientRect().right - table.parentElement!.getBoundingClientRect().right;
          return past > 1 ? [`${table.closest('[id]')?.id}: ${Math.round(past)} px`] : [];
        })
      );
      expect(wide).toEqual([]);
    });
  }

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(formDemos.length);
    for (let i = 0; i < formDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-form').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/form/${String(i + 1).padStart(2, '0')}-${formDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the form stands in a column of its own: the demo container does not lay its items out in a row', async ({ page }) => {
    const form = liveOf(page, 'Basic form').locator('.ads-form');
    expect(await form.evaluate((element) => getComputedStyle(element).display)).toBe('block');
    const labels = await form.locator('label').evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().top));
    expect(labels[1]).toBeGreaterThan(labels[0] + 20);
  });

  test('every example takes a whole row, with its form on a sheet that has room on both sides', async ({ page }) => {
    const demos = page.locator('section.demo');
    const count = await demos.count();
    expect(count).toBe(formDemos.length);
    for (let i = 0; i < count; i++) {
      const demo = demos.nth(i);
      await expect(demo, `example ${i + 1} is not wide`).toHaveClass(/\bwide\b/);
      const preview = demo.locator('.demo-pre');
      const sheet = preview.locator('.sheet');
      await expect(sheet).toHaveCount(1);
      await expect(sheet.locator('.ads-form')).toHaveCount(1);
      await expect(sheet).toHaveCSS('border-top-left-radius', '12px');
      const [outer, inner] = await Promise.all([preview.boundingBox(), sheet.boundingBox()]);
      expect(inner!.x, `example ${i + 1}: no room on the left`).toBeGreaterThan(outer!.x + 15);
      expect(inner!.x + inner!.width, `example ${i + 1}: no room on the right`).toBeLessThan(outer!.x + outer!.width - 15);
    }
  });

  test('a result is shown only after something has happened: nothing stands under the form before the first submit', async ({ page }) => {
    const demo = liveOf(page, 'Basic form');
    await expect(demo.getByRole('status')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toContainText('Failed: the form has errors.');
  });

  test('basic: an empty submit shows both messages and focuses the first invalid field; a good submit reports the values', async ({ page }) => {
    const demo = liveOf(page, 'Basic form');
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByText('Please input your username!')).toBeVisible();
    await expect(demo.getByText('Please input your password!')).toBeVisible();
    await expect(demo.getByRole('textbox', { name: 'Username', exact: true })).toBeFocused();
    await expect(demo.getByRole('status')).toHaveText('Failed: the form has errors.');
    await demo.getByRole('textbox', { name: 'Username', exact: true }).fill('ann');
    await demo.locator('#basic_password').fill('secret');
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toHaveText('Success: {"username":"ann","password":"secret","remember":true}');
  });

  test('dependencies: the confirmation is checked again when the first password changes', async ({ page }) => {
    const demo = liveOf(page, 'Dependencies');
    const password = demo.locator('#register_password');
    const confirm = demo.locator('#register_confirm');
    await password.fill('secret');
    await confirm.fill('different');
    await expect(demo.getByText('The two passwords do not match!')).toBeVisible();
    await password.fill('different');
    await expect(demo.getByText('The two passwords do not match!')).toHaveCount(0);
  });

  test('instance: the buttons set, validate and reset the form, and the output follows', async ({ page }) => {
    const demo = liveOf(page, 'The form instance');
    await demo.getByRole('button', { name: 'Fill' }).click();
    await expect(demo.getByRole('textbox', { name: 'Name', exact: true })).toHaveValue('Ann');
    await demo.getByRole('button', { name: 'Reset' }).click();
    await expect(demo.getByRole('textbox', { name: 'Name', exact: true })).toHaveValue('');
    await demo.getByRole('button', { name: 'Validate' }).click();
    await expect(demo.getByRole('status')).toHaveText('validateFields rejected: name');
    // the message under the field (the JSON below the buttons shows the same text)
    await expect(demo.locator('.ads-form-item-help-item')).toHaveText('Please input a name');
    await demo.getByRole('button', { name: 'Clear messages' }).click();
    await expect(demo.locator('.ads-form-item-help-item')).toHaveCount(0);
  });

  test('dynamic: a field is added and the last one removed', async ({ page }) => {
    const demo = liveOf(page, 'Dynamic fields');
    await expect(demo.getByRole('textbox')).toHaveCount(2);
    await demo.getByRole('button', { name: 'Add a field' }).click();
    await expect(demo.getByRole('textbox')).toHaveCount(3);
    await demo.getByRole('textbox').nth(2).fill('Bo');
    await expect(demo.locator('pre')).toContainText('"Bo"');
    await demo.getByRole('button', { name: 'Remove the last' }).click();
    await expect(demo.getByRole('textbox')).toHaveCount(2);
    await expect(demo.locator('pre')).not.toContainText('"Bo"');
  });

  test('layout: the choice changes the form of its own example only', async ({ page }) => {
    const demo = liveOf(page, 'Layout');
    const form = demo.locator('.ads-form');
    await expect(form).toHaveClass(/ads-form-horizontal/);
    await demo.locator('label', { hasText: 'vertical' }).click();
    await expect(form).toHaveClass(/ads-form-vertical/);
    await demo.locator('label', { hasText: 'inline' }).click();
    await expect(form).toHaveClass(/ads-form-inline/);
    await expect(liveOf(page, 'Basic form').locator('.ads-form')).toHaveClass(/ads-form-horizontal/);
  });

  test('every example keeps its own state: a click in one example changes no other', async ({ page }) => {
    const snapshot = () =>
      page.locator('section.demo').evaluateAll((demos) =>
        demos.map((demo) =>
          [...demo.querySelectorAll('input[type="radio"]:checked, input[type="checkbox"]:checked, [role="switch"][aria-checked="true"]')].map(
            (element) => element.getAttribute('aria-label') ?? element.closest('label')?.textContent?.trim() ?? ''
          )
        )
      );
    const before = await snapshot();
    for (const [title, option] of [['Layout', 'vertical'], ['Required mark', 'false'], ['Validate trigger and debounce', 'blur'], ['Disabled, size and variant', 'large'], ['Submit and the first error', 'false']] as const) {
      await liveOf(page, title).locator('label', { hasText: option }).first().click();
    }
    const after = await snapshot();
    const changed = after.map((state, i) => JSON.stringify(state) !== JSON.stringify(before[i]));
    const expected = formDemos.map((demo) => ['layout', 'required-mark', 'validate-trigger', 'size-variant', 'submit'].includes(demo.slug));
    expect(changed).toEqual(expected);
  });

  test('required mark: the choice shows, hides and rewrites the marks of its example', async ({ page }) => {
    const demo = liveOf(page, 'Required mark');
    await expect(demo.locator('.ads-form-item-mark')).toHaveCount(1);
    await demo.locator('label', { hasText: 'false' }).first().click();
    await expect(demo.locator('.ads-form-item-mark')).toHaveCount(0);
    await demo.locator('label', { hasText: "'optional'" }).click();
    await expect(demo.getByText('(optional)')).toHaveCount(2);
    await demo.locator('label', { hasText: 'snippet' }).click();
    await expect(demo.getByText('Name (must)')).toBeVisible();
  });

  test('feedback: the choice changes the icon of the last item', async ({ page }) => {
    const demo = liveOf(page, 'Status icon');
    await demo.locator('label', { hasText: 'error' }).first().click();
    await expect(demo.locator('.ads-form-item').nth(2).locator('.ads-form-feedback-error')).toBeVisible();
  });

  test('submit: the default focuses the first invalid field, true only scrolls, false moves nothing', async ({ page }) => {
    const demo = liveOf(page, 'Submit and the first error');
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toHaveText(/Focus is on: submit_field3/);
    await demo.locator('label', { hasText: 'false' }).first().click();
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toHaveText('Focus did not move.');
  });

  test('the top of the page says how a type is passed and that the values can live in your own model, with links to the examples', async ({ page }) => {
    const section = page.locator('h2#values');
    await expect(section).toHaveText('Typed values and your own model');
    const blocks = page.locator('h2#values ~ .codebox');
    await expect(blocks.nth(0)).toContainText('createForm<Signup>()');
    await expect(blocks.nth(1)).toContainText('model={values}');
    await expect(blocks.nth(1)).toContainText('as in Vue');
    // the section comes before the examples, and its links lead to the two examples
    expect(await page.evaluate(() => document.querySelector('#values')!.compareDocumentPosition(document.querySelector('#examples')!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();
    for (const [id, title] of [['typed', 'A typed form'], ['model', 'Your own model']]) {
      const link = page.locator(`a[href="#demo-${id}"]`).filter({ hasText: title });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page.locator(`h3#demo-${id}`)).toBeInViewport();
    }
  });

  test('the section about types and the model is translated, with its code', async ({ page }) => {
    for (const [path, heading] of [['ru/components/form/', 'Типы значений и своя модель'], ['zh/components/form/', '值的类型与自有模型']]) {
      await open(page, path);
      await expect(page.locator('h2#values')).toHaveText(heading);
      await expect(page.locator('h2#values ~ .codebox').first()).toContainText('createForm<Signup>()');
    }
  });

  test('registering the fields above a form keeps its submit button in place', async ({ page }) => {
    const submit = liveOf(page, 'A typed form').getByRole('button', { name: 'Submit' });
    const top = () => submit.evaluate((button) => Math.round(button.getBoundingClientRect().top + scrollY));
    const before = await top();
    await submit.scrollIntoViewIfNeeded();
    await expect(page.locator('#example-dynamic .demo-pre')).toHaveAttribute('data-interactive', '');
    await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    expect(await top()).toBe(before);
  });

  test('typed: the callbacks get the typed values, and a change from code is not a change by the user', async ({ page }) => {
    const demo = liveOf(page, 'A typed form');
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByText('Please input a username')).toBeVisible();
    await demo.getByRole('textbox', { name: 'Username', exact: true }).fill('ann');
    await expect(demo.getByText('Please input a username')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toHaveText('Welcome, ANN');
    await demo.getByRole('button', { name: 'Subscribe from code' }).click();
    await expect(demo.getByRole('switch')).toBeChecked();
    await expect(demo.getByText('true', { exact: true })).toBeVisible();
    // the value came from code, so onvalueschange has not heard of it: only the typing above did
    await expect(demo.getByText(/^username changed; newsletter is false$/)).toBeVisible();
    await demo.getByRole('switch').click();
    await expect(demo.getByText('newsletter changed; newsletter is false')).toBeVisible();
  });

  test('model: a bound control and an assignment in code are changes by the user, the instance methods are not', async ({ page }) => {
    const demo = liveOf(page, 'Your own model');
    await activatePreview(demo);
    const name = demo.getByRole('textbox', { name: 'Username', exact: true });
    await name.fill('a');
    await expect(demo.getByText('At least 3 characters')).toBeVisible();
    await expect(demo.locator('pre')).toContainText('"username": "a"');
    await name.fill('');
    await expect(demo.getByText('Please input a username')).toBeVisible();
    await demo.getByRole('button', { name: "values.username = 'ab'" }).click();
    await expect(name).toHaveValue('ab');
    await expect(demo.locator('pre')).toContainText('"username": "ab"');
    await expect(demo.getByText('At least 3 characters')).toBeVisible();
    await demo.getByRole('button', { name: "setFieldValue('username', 'ann')" }).click();
    await expect(name).toHaveValue('ann');
    await expect(demo.locator('.ads-form-item-help-item')).toHaveCount(0);
    await demo.getByRole('textbox', { name: 'Email', exact: true }).fill('nope');
    await expect(demo.getByText('Not an email address')).toBeVisible();
    await demo.getByRole('button', { name: 'resetFields()' }).click();
    await expect(name).toHaveValue('');
    await expect(demo.locator('.ads-form-item-help-item')).toHaveCount(0);
    await name.fill('ann');
    await demo.getByRole('button', { name: 'Submit' }).click();
    await expect(demo.getByRole('status')).toHaveText('Success: {"username":"ann","email":"","subscribe":false}');
  });
});

test.describe('Menu page', () => {
  // No animation: a rectangle is final right after a change.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/menu/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(menuDemos.length);

    for (let i = 0; i < menuDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre ul.ads-menu-root').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/menu/${String(i + 1).padStart(2, '0')}-${menuDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('selection demo: the three groups are independent (a click in one leaves the others as they were)', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Selection').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const status = demo.getByRole('status');
    await expect(status.nth(0)).toContainText('selectedKeys: a');
    await expect(status.nth(1)).toContainText('selectedKeys: a, c');
    await demo.getByRole('menu', { name: 'Single selection' }).getByRole('menuitemradio', { name: 'Beta' }).click();
    await expect(status.nth(0)).toContainText('selectedKeys: b');
    await expect(status.nth(1)).toContainText('selectedKeys: a, c');
    await demo.getByRole('menu', { name: 'Multiple selection' }).getByRole('menuitemcheckbox', { name: 'Alpha' }).click();
    await expect(status.nth(1)).toContainText('selectedKeys: c');
    await expect(status.nth(1)).toContainText('ondeselect: a');
    await expect(status.nth(0)).toContainText('selectedKeys: b');
    await demo.getByRole('menu', { name: 'Actions' }).getByRole('menuitem', { name: 'Gamma' }).click();
    await expect(status.nth(2)).toContainText('onclick: c (path c)');
    await expect(status.nth(0)).toContainText('selectedKeys: b');
    await expect(status.nth(1)).toContainText('selectedKeys: c');
  });

  test('vertical demo: the pointer opens a popup, and a click opens the popup of the click menu', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Vertical menu').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('menu', { name: 'Vertical menu' }).getByRole('menuitem', { name: 'Navigation Two' }).hover();
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toBeVisible();
    await expect(demo.getByRole('status').first()).toContainText('onopenchange: ["two"]');
    await page.mouse.move(5, 5);
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toHaveCount(0);
    const clicking = demo.getByRole('menu', { name: 'Click to open' });
    await clicking.getByRole('menuitem', { name: 'Navigation Two' }).hover();
    await page.waitForTimeout(700);
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toHaveCount(0);
    await clicking.getByRole('menuitem', { name: 'Navigation Two' }).click();
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toBeVisible();
    await expect(demo.getByRole('status').nth(1)).toContainText('title click: two');
  });

  test('collapsed demo: the button narrows the menu to icons and brings it back', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Collapsed inline menu').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const menu = demo.getByRole('menu', { name: 'Collapsible menu' });
    await expect.poll(async () => (await menu.boundingBox())?.width).toBeGreaterThan(200);
    await demo.getByRole('button', { name: 'Collapse' }).click();
    await expect.poll(async () => Math.round((await menu.boundingBox())?.width ?? 0)).toBe(80);
    await demo.getByRole('button', { name: 'Expand' }).click();
    await expect.poll(async () => (await menu.boundingBox())?.width).toBeGreaterThan(200);
  });

  // A popup that opens beside a vertical menu leaves the window when the menu is too wide for a phone (the popup is only flipped to the
  // side with more room, never moved inside the window: specs/popup.md, R2). The examples keep their vertical menus narrower on a phone.
  for (const width of [390, 360]) {
    test(`on a phone of ${width} px the popup of a submenu of every vertical menu stays inside the screen`, async ({ page }) => {
      test.slow();
      await page.setViewportSize({ width, height: 844 });
      await open(page, 'components/menu/');
      const menus = page.locator('section.demo ul.ads-menu-root.ads-menu-vertical');
      const count = await menus.count();
      expect(count).toBeGreaterThanOrEqual(5);
      let opened = 0;
      for (let i = 0; i < count; i++) {
        const title = menus.nth(i).locator(':scope > li > .ads-menu-submenu-title:not([aria-disabled="true"])').first();
        if ((await title.count()) === 0) continue;
        await title.scrollIntoViewIfNeeded();
        await title.hover();
        const popup = page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list').first();
        // A menu that opens on a click (triggerSubMenuAction="click") does not react to the pointer on the title.
        await page.waitForTimeout(200);
        if (!(await popup.isVisible())) await title.click();
        await expect(popup, `vertical menu ${i + 1} opens a popup`).toBeVisible();
        const box = (await popup.boundingBox())!;
        expect(box.x, `vertical menu ${i + 1}: the popup starts inside the screen`).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width, `vertical menu ${i + 1}: the popup ends inside the screen`).toBeLessThanOrEqual(width);
        opened += 1;
        await page.keyboard.press('Escape');
        await page.mouse.move(2, 2);
        await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toHaveCount(0);
      }
      expect(opened).toBeGreaterThanOrEqual(4);
    });
  }

  test('top navigation demo: a narrow container moves the items that do not fit into the "…" item', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Top navigation').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const narrow = demo.getByRole('menubar', { name: 'Narrow navigation' });
    const more = narrow.getByRole('menuitem', { name: 'More sections' });
    await expect(more).toBeVisible();
    await more.hover();
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list')).toBeVisible();
    await expect(page.locator('.ads-popup:not([hidden]) ul.ads-menu-popup-list').getByRole('menuitemradio', { name: 'Navigation Six' })).toBeVisible();
  });

  test('keyboard demo: one Tab stop, the arrows move, Escape returns', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Keyboard').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const bar = demo.getByRole('menubar', { name: 'Application menu' });
    await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
    await bar.getByRole('menuitem', { name: 'File' }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('.ads-popup:not([hidden])').getByRole('menuitemradio', { name: 'New' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(bar.getByRole('menuitem', { name: 'File' })).toBeFocused();
  });

  test('markup demo: items written as components appear in the order of the markup, and an {#if} section comes and goes', async ({ page }) => {
    await open(page, 'components/menu/');
    const demo = demoOf(page, 'Items written as markup').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const dynamic = demo.getByRole('menu', { name: 'Dynamic markup' });
    await expect(dynamic.locator('[data-ads-key]')).toHaveCount(5);
    await demo.getByRole('checkbox', { name: 'Show the beta section' }).uncheck();
    await expect(dynamic.locator('[data-ads-key]')).toHaveCount(2);
    await demo.getByRole('checkbox', { name: 'Show the beta section' }).check();
    await expect(dynamic.locator('[data-ads-key]')).toHaveCount(5);
  });
});

test.describe('Icon page', () => {
  /** The example section with the given title. */
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const pre = (demo: ReturnType<typeof demoOf>) => demo.locator('.demo-pre');
  /** The numbers of a computed `matrix(...)`, or the identity for `none`. */
  const matrix = (locator: ReturnType<typeof demoOf>) =>
    locator.evaluate((element) => {
      const text = getComputedStyle(element).transform;
      return text === 'none' ? [1, 0, 0, 1, 0, 0] : text.replace(/^matrix\(|\)$/g, '').split(',').map(Number);
    });
  const fills = (locator: ReturnType<typeof demoOf>) => locator.locator('path').evaluateAll((paths) => paths.map((path) => getComputedStyle(path).fill));
  const rgb = (r: number, g: number, b: number) => `rgb(${r}, ${g}, ${b})`;

  test('every example is the real component and shows its own source (the component example shows its part after it)', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/icon/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(iconDemos.length);

    for (let i = 0; i < iconDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-icon').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = ((await demo.locator('.demo-code pre').textContent()) ?? '').trimEnd();
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/icon/${String(i + 1).padStart(2, '0')}-${iconDemos[i].slug}.svelte`, import.meta.url);
      const own = readFileSync(file, 'utf8').trimEnd();
      if (iconDemos[i].slug === 'component') {
        expect(shown.startsWith(own)).toBe(true);
        expect(shown).toContain('<!-- panda-svg.part.svelte -->');
        expect(shown).toContain('A custom drawing for Icon');
      } else {
        expect(shown).toBe(own);
      }
    }
  });

  test('every caption stands above the component it names, inside its own unit', async ({ page }) => {
    await open(page, 'components/icon/');
    const misplaced = await page.locator('.demo-pre .field').evaluateAll((fields) =>
      fields.filter((field) => field.querySelector(':scope > .caption') && !field.firstElementChild?.classList.contains('caption')).length
    );
    expect(misplaced).toBe(0);
  });

  test('no loose text or element stands beside the units of an example', async ({ page }) => {
    await open(page, 'components/icon/');
    const loose = await page.locator('.demo-pre').evaluateAll((all) =>
      all.flatMap((preview) => [...preview.children].filter((child) => !child.classList.contains('stack')).map((child) => child.className))
    );
    expect(loose).toEqual([]);
  });

  test('basic demo: an icon takes the size and the color of its parent', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Basic'));
    const big = demo.locator('.big .ads-icon').first();
    expect(Math.round((await big.boundingBox())!.width)).toBe(28);
    const color = await big.evaluate((element) => getComputedStyle(element).color);
    expect(await big.locator('path').first().evaluate((path) => getComputedStyle(path).fill)).toBe(color);
    const small = demo.locator('.row').first().locator('.ads-icon').first();
    expect(Math.round((await small.boundingBox())!.width)).toBe(14);
  });

  test('themes demo: the outlined, the filled and the two-tone drawing of one name are three different drawings', async ({ page }) => {
    await open(page, 'components/icon/');
    const row = pre(demoOf(page, 'Themes')).locator('.row').first();
    const shapes = await row.locator('.ads-icon').evaluateAll((icons) => icons.map((icon) => [...icon.querySelectorAll('path')].map((path) => path.getAttribute('d')).join('|')));
    expect(shapes).toHaveLength(3);
    expect(new Set(shapes).size).toBe(3);
    expect(await row.locator('.ads-icon').evaluateAll((icons) => icons.map((icon) => icon.getAttribute('aria-label')))).toEqual(['star', 'star', 'star']);
  });

  test('spin and rotate demo: the switch turns the spin on and off, loading turns by itself, rotate turns the drawing', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Spin and rotate'));
    const toggle = demo.getByRole('switch', { name: 'Spin' });
    const sync = demo.getByRole('img', { name: 'sync' });
    await expect(sync).toHaveClass(/ads-icon-spin/);
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(sync).not.toHaveClass(/ads-icon-spin/);
    await toggle.click();
    await expect(sync).toHaveClass(/ads-icon-spin/);
    await expect(demo.getByRole('img', { name: 'loading' })).toHaveClass(/ads-icon-spin/);
    const arrows = demo.getByRole('img', { name: 'arrow-up' });
    await expect(arrows).toHaveCount(4);
    const expected = [[1, 0, 0, 1, 0, 0], [0, 1, -1, 0, 0, 0], [-1, 0, 0, -1, 0, 0], [0, -1, 1, 0, 0, 0]];
    for (let i = 0; i < 4; i++) {
      const got = await matrix(arrows.nth(i).locator('svg'));
      got.forEach((value, index) => expect(value, `arrow ${i} [${index}]`).toBeCloseTo(expected[i][index], 3));
    }
    const rocket = demo.getByRole('img', { name: 'rocket' });
    await expect(rocket).toHaveClass(/ads-icon-spin/);
    await expect(rocket).toHaveClass(/ads-icon-rotated/);
  });

  test('two-tone demo: the theme, one color and its derived shade, a pair, and the color of the whole page', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Two-tone colors'));
    const [theme, , , globalUnit] = await demo.locator('.field').all();
    expect(await fills(theme)).toEqual([rgb(22, 119, 255), rgb(230, 244, 255), rgb(22, 119, 255)]);
    const derived = demo.locator('.field').nth(1);
    expect(await derived.getByRole('img', { name: 'heart' }).locator('path').evaluateAll((paths) => paths.map((path) => getComputedStyle(path).fill))).toEqual([rgb(235, 47, 150), rgb(255, 240, 246)]);
    expect(await derived.getByRole('img', { name: 'check-circle' }).locator('path').evaluateAll((paths) => paths.map((path) => getComputedStyle(path).fill))).toEqual([rgb(82, 196, 26), rgb(246, 255, 237), rgb(82, 196, 26)]);
    const pair = demo.locator('.field').nth(2);
    expect(await fills(pair.getByRole('img', { name: 'smile' }))).toEqual([rgb(22, 119, 255), rgb(255, 229, 143), rgb(22, 119, 255)]);
    // The global color: the heart with no color of its own, the smile of the first group and the star of another example change; a color of its own stays.
    const themesStar = pre(demoOf(page, 'Themes')).locator('.row').first().getByRole('img', { name: 'star' }).nth(2);
    await globalUnit.getByRole('button', { name: 'Orange' }).click();
    await expect(globalUnit.getByRole('status')).toContainText('#fa8c16 / #fff7e6');
    expect(await fills(globalUnit.getByRole('img', { name: 'heart' }))).toEqual([rgb(250, 140, 22), rgb(255, 247, 230)]);
    expect((await fills(theme))[0]).toBe(rgb(250, 140, 22));
    // The paths of a drawing come in the order of its definition, so the primary color is somewhere in the list, not always first.
    expect(await fills(themesStar)).toContain(rgb(250, 140, 22));
    expect((await fills(derived.getByRole('img', { name: 'heart' })))[0]).toBe(rgb(235, 47, 150));
    await globalUnit.getByRole('button', { name: 'Theme' }).click();
    await expect(globalUnit.getByRole('status')).toContainText('var(--ads-icon-twotone-primary)');
    expect((await fills(theme))[0]).toBe(rgb(22, 119, 255));
  });

  test('accessible name demo: named by the drawing, by a label of its own, and hidden', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Accessible name'));
    await expect(demo.getByRole('img', { name: 'star', exact: true })).toHaveCount(1);
    await expect(demo.getByRole('img', { name: 'Favourite' })).toHaveCount(1);
    // The bell is hidden: only two images are exposed, and the bell is not one of them.
    await expect(demo.getByRole('img')).toHaveCount(2);
    await expect(demo.locator('.ads-icon-bell')).toHaveAttribute('aria-hidden', 'true');
  });

  test('clicked icons demo: a button is named by its text or label, and the icon with a role works with the mouse and the keys', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Icons that are clicked'));
    // The icon inside is hidden, so the name is the text alone (an exact match fails if the icon spoke too).
    await expect(demo.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
    await expect(demo.getByRole('button', { name: 'Delete', exact: true })).toBeVisible();
    const star = demo.getByRole('button', { name: 'Add a star', exact: true });
    const status = demo.getByRole('status');
    await expect(status).toHaveText('stars: 0');
    await star.click();
    await expect(status).toHaveText('stars: 1');
    await star.focus();
    await page.keyboard.press('Enter');
    await expect(status).toHaveText('stars: 2');
    await page.keyboard.press('Space');
    await expect(status).toHaveText('stars: 3');
    // It is in the tab order only because the example gave it a tabindex.
    await expect(star).toHaveAttribute('tabindex', '0');
  });

  test('custom drawing demo: a definition and an svg of your own are drawn, turned and spun', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Custom drawing'));
    const flag = demo.locator('.ads-icon-flag').first();
    expect((await flag.boundingBox())!.width).toBeCloseTo(28, 0);
    expect(await flag.locator('path').evaluate((path) => (path as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(5);
    const turned = demo.getByRole('img', { name: 'Flag, turned' });
    const got = await matrix(turned.locator('svg'));
    [0, 1, -1, 0, 0, 0].forEach((value, index) => expect(got[index]).toBeCloseTo(value, 3));
    const drop = demo.getByRole('img', { name: 'Drop', exact: true });
    expect((await drop.boundingBox())!.width).toBeCloseTo(28, 0);
    await expect(demo.getByRole('img', { name: 'Drop, spinning' })).toHaveClass(/ads-icon-spin/);
  });

  test('custom component demo: a Svelte component is drawn at the size of the text, and spins', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'Custom component'));
    await expect(demo.getByRole('img', { name: 'Panda', exact: true })).toBeVisible();
    expect(Math.round((await demo.getByRole('img', { name: 'Panda, big' }).boundingBox())!.width)).toBe(40);
    await expect(demo.getByRole('img', { name: 'Panda, spinning' })).toHaveClass(/ads-icon-spin/);
    const circles = await demo.getByRole('img', { name: 'Panda', exact: true }).locator('circle').count();
    expect(circles).toBe(5);
  });

  test('iconfont demo: the sprite the page makes is loaded and its symbols are drawn, with the shared style', async ({ page }) => {
    await open(page, 'components/icon/');
    const demo = pre(demoOf(page, 'iconfont.cn'));
    await activatePreview(demo);
    const ring = demo.locator('.field').first().getByRole('img', { name: 'Ring', exact: true });
    await expect(ring).toBeVisible();
    await expect.poll(() => ring.locator('use').evaluate((use) => (use as SVGGraphicsElement).getBBox().width), { timeout: 10000 }).toBeGreaterThan(5);
    await expect.poll(() => demo.getByRole('img', { name: 'Square', exact: true }).first().locator('use').evaluate((use) => (use as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(5);
    // `extraCommonProps` gave every icon of the second font the primary color.
    const marker = demo.locator('.field').nth(1).getByRole('img', { name: 'Square' });
    const primary = await page.evaluate(() => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--ads-color-primary)';
      document.body.appendChild(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    expect(await marker.evaluate((element) => getComputedStyle(element).color)).toBe(primary);
  });
});

test.describe('Icon page: the gallery', () => {
  const cells = (page: Page) => page.locator('.gallery .grid li');
  const groups = (page: Page) => page.locator('.gallery section.group');
  const count = (page: Page) => page.locator('.gallery .count');
  const GROUPS = ['Directional Icons', 'Suggested Icons', 'Editor Icons', 'Data Icons', 'Brand and Logos', 'Application Icons'];
  const namesIn = (group: ReturnType<typeof groups>) => group.locator('.name').allTextContents();

  test('the icons stand in the six groups of the Ant Design list, in its order, with every theme of a name after it (All is the first choice)', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(page.getByRole('radio', { name: 'All' })).toBeChecked();
    await expect(groups(page)).toHaveCount(6);
    expect(await groups(page).locator('h3').evaluateAll((heads) => heads.map((head) => head.firstChild?.textContent))).toEqual(GROUPS);
    // The whole list is drawn once the page has loaded: all 848 drawings.
    await expect(cells(page)).toHaveCount(848);
    await expect(count(page)).toHaveText('848 icons');
    expect((await namesIn(groups(page).nth(0))).slice(0, 8)).toEqual([
      'StepBackwardOutlined', 'StepBackwardFilled', 'StepForwardOutlined', 'StepForwardFilled', 'FastBackwardOutlined', 'FastBackwardFilled', 'FastForwardOutlined', 'FastForwardFilled'
    ]);
    expect((await namesIn(groups(page).nth(1))).slice(0, 5)).toEqual(['QuestionOutlined', 'QuestionCircleOutlined', 'QuestionCircleFilled', 'QuestionCircleTwoTone', 'PlusOutlined']);
    expect((await namesIn(groups(page).nth(5))).slice(0, 4)).toEqual(['AccountBookOutlined', 'AccountBookFilled', 'AccountBookTwoTone', 'AimOutlined']);
  });

  test('Outlined shows the outlined drawings only, in the same order of names', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(cells(page)).toHaveCount(848);
    await page.getByRole('radio', { name: 'Outlined' }).check();
    await expect(cells(page)).toHaveCount(447);
    await expect(count(page)).toHaveText('447 icons');
    expect((await namesIn(groups(page).nth(0))).slice(0, 6)).toEqual(['StepBackwardOutlined', 'StepForwardOutlined', 'FastBackwardOutlined', 'FastForwardOutlined', 'ShrinkOutlined', 'ArrowsAltOutlined']);
    for (const name of await cells(page).locator('.name').allTextContents()) expect(name.endsWith('Outlined'), name).toBe(true);
  });

  test('each heading carries the number of its icons, and the numbers add up to the count', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(cells(page)).toHaveCount(848);
    const numbers = await groups(page).evaluateAll((sections) => sections.map((section) => ({ shown: Number(section.querySelector('h3 .n')!.textContent), cells: section.querySelectorAll('li').length })));
    for (const entry of numbers) expect(entry.shown).toBe(entry.cells);
    expect(numbers.reduce((sum, entry) => sum + entry.shown, 0)).toBe(848);
  });

  test('every cell is a button named by its icon, and the drawing in it is hidden', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(page.getByRole('button', { name: 'StepBackwardOutlined', exact: true })).toBeVisible();
    const unnamed = await cells(page).evaluateAll((items) => items.filter((item) => item.querySelector('.drawing .ads-icon')?.getAttribute('aria-hidden') !== 'true').length);
    expect(unnamed).toBe(0);
  });

  test('the theme control switches the whole gallery to Outlined, Filled and TwoTone and back to All, and groups with none of the theme go', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(cells(page)).toHaveCount(848);
    await page.getByRole('radio', { name: 'Outlined' }).check();
    await expect(count(page)).toHaveText('447 icons');
    const outlined = (await cells(page).locator('.name').allTextContents()).map((name) => name.replace(/Outlined$/, ''));
    await page.getByRole('radio', { name: 'Filled' }).check();
    await expect(count(page)).toHaveText('251 icons');
    expect((await cells(page).locator('.name').allTextContents()).every((name) => name.endsWith('Filled'))).toBe(true);
    // The names that have a filled drawing keep the order they have in the outlined list within each group.
    const position = (name: string, list: string[]) => list.indexOf(name);
    const inFirstGroup = (await namesIn(groups(page).nth(0))).map((name) => name.replace(/Filled$/, '')).filter((name) => outlined.includes(name));
    for (let i = 1; i < inFirstGroup.length; i++) expect(position(inFirstGroup[i], outlined)).toBeGreaterThan(position(inFirstGroup[i - 1], outlined));
    await page.getByRole('radio', { name: 'TwoTone' }).check();
    await expect(count(page)).toHaveText('150 icons');
    expect((await cells(page).locator('.name').allTextContents()).every((name) => name.endsWith('TwoTone'))).toBe(true);
    // Data Icons has TwoTone ones (PieChart) and so keeps its heading.
    await expect(groups(page).locator('h3').filter({ hasText: 'Data Icons' })).toHaveCount(1);
    await page.getByRole('radio', { name: 'All' }).check();
    await expect(count(page)).toHaveText('848 icons');
    await expect(cells(page)).toHaveCount(848);
  });

  test('search narrows every group by the name, ignores case and separators, drops the empty groups, and says when nothing is found', async ({ page }) => {
    await open(page, 'components/icon/');
    const search = page.getByRole('textbox', { name: 'Search icons' });
    await search.fill('STAR');
    await expect(cells(page).locator('.name')).toHaveText(['StarOutlined', 'StarFilled', 'StarTwoTone']);
    await page.getByRole('radio', { name: 'TwoTone' }).check();
    await expect(cells(page).locator('.name')).toHaveText(['StarTwoTone']);
    await page.getByRole('radio', { name: 'All' }).check();
    await search.fill('account book');
    expect((await cells(page).locator('.name').allTextContents()).every((name) => name.startsWith('AccountBook'))).toBe(true);
    await expect(groups(page)).toHaveCount(1);
    await search.fill('zzzzzz');
    await expect(cells(page)).toHaveCount(0);
    await expect(groups(page)).toHaveCount(0);
    await expect(page.getByText('No icon has this name.')).toBeVisible();
    await expect(count(page)).toHaveText('0 icons');
    await search.fill('');
    await expect(cells(page)).toHaveCount(848);
  });

  test('every drawing of the package is somewhere in the gallery: All shows 848, and the three themes together are 848', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(count(page)).toHaveText('848 icons');
    let total = 0;
    for (const theme of ['Outlined', 'Filled', 'TwoTone']) {
      await page.getByRole('radio', { name: theme }).check();
      await expect(cells(page).first()).toBeVisible();
      total += Number(((await count(page).textContent()) ?? '').replace(/\D/g, ''));
    }
    expect(total).toBe(848);
  });

  test('a click on a cell copies the name of the component, and the page says so', async ({ page, context, browserName }) => {
    if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(() => {
      const written: string[] = [];
      (window as unknown as { __written: string[] }).__written = written;
      const original = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = (text: string) => {
        written.push(text);
        return original(text);
      };
    });
    await open(page, 'components/icon/');
    await page.getByRole('button', { name: 'StepBackwardOutlined', exact: true }).click();
    await expect(page.locator('.gallery .sr-only')).toHaveText('Copied: StepBackwardOutlined');
    const written = await page.evaluate(() => (window as unknown as { __written: string[] }).__written);
    expect(written).toEqual(['StepBackwardOutlined']);
    if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('StepBackwardOutlined');
  });

  test('every drawn cell is painted: the drawing of a cell has a size', async ({ page }) => {
    await open(page, 'components/icon/');
    await expect(cells(page)).toHaveCount(848);
    const unpainted = await cells(page).evaluateAll((items) =>
      items.filter((item) => {
        const path = item.querySelector('.drawing svg path') as SVGGraphicsElement | null;
        return !path || path.getBBox().width < 1;
      }).length
    );
    expect(unpainted).toBe(0);
  });

  test('on a phone the gallery stays inside the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'components/icon/');
    await page.locator('.gallery').scrollIntoViewIfNeeded();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    const box = (await cells(page).first().boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(390);
  });

  test('the texts and the group titles are translated, and the names of the components and of the themes are not', async ({ page }) => {
    await open(page, rel('/components/icon/', 'ru'));
    await expect(page.getByRole('textbox', { name: 'Поиск иконок' })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Все' })).toBeChecked();
    await expect(page.locator('.gallery .count')).toHaveText('Иконок: 848');
    expect(await groups(page).locator('h3').evaluateAll((heads) => heads.map((head) => head.firstChild?.textContent))).toEqual([
      'Иконки направлений', 'Иконки подсказок', 'Иконки редактора', 'Иконки данных', 'Бренды и логотипы', 'Иконки приложений'
    ]);
    await expect(page.getByRole('button', { name: 'StepBackwardOutlined', exact: true })).toBeVisible();
    await open(page, rel('/components/icon/', 'zh'));
    await expect(page.getByRole('textbox', { name: '搜索图标' })).toBeVisible();
    await expect(page.locator('.gallery .count')).toHaveText('共 848 个图标');
    expect(await groups(page).locator('h3').first().evaluate((head) => head.firstChild?.textContent)).toBe('方向性图标');
  });

  test('the server sends only the first chunk, and the rest comes with the page', async ({ page, request }) => {
    const response = await request.get(rel('/components/icon/'));
    const html = await response.text();
    const sent = (html.match(/class="cell/g) ?? []).length;
    expect(sent).toBeGreaterThanOrEqual(90);
    expect(sent).toBeLessThanOrEqual(110);
    await open(page, 'components/icon/');
    await expect(cells(page)).toHaveCount(848);
  });
});

test.describe('Icon page: the site around it', () => {
  test('the left menu has the Icon link after Button and Typography, in General, and the page title names it', async ({ page }) => {
    await open(page, 'components/icon/');
    const side = page.getByRole('navigation', { name: 'Components' });
    await expect(side.getByRole('menuitem', { name: 'Icon', exact: true })).toHaveAttribute('href', /\/components\/icon\/$/);
    const names = (await side.getByRole('menuitem').allTextContents()).map((name) => name.trim());
    const first = names.indexOf('Button');
    expect(names.slice(first, first + 3)).toEqual(['Button', 'Typography', 'Icon']);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Icon');
    await expect(page).toHaveTitle(/Icon/);
  });

  test('the page has no accessibility violation of the serious kind in the light theme', async ({ page }) => {
    await open(page, 'components/icon/');
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      const result = await (window as unknown as { axe: { run: (context: unknown, options: unknown) => Promise<{ violations: { id: string; impact: string | null }[] }> } }).axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        rules: { 'color-contrast': { enabled: false } }
      });
      return result.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical').map((violation) => violation.id);
    });
    expect(violations).toEqual([]);
  });
});

test.describe('Dropdown page', () => {
  // No animation: a rectangle is final right after a change.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const panels = (page: Page) => page.locator('.ads-dropdown:visible');
  const menu = (page: Page) => page.locator('.ads-dropdown:visible ul.ads-menu-root');

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/dropdown/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(dropdownDemos.length);

    for (let i = 0; i < dropdownDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre .ads-dropdown-trigger').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/dropdown/${String(i + 1).padStart(2, '0')}-${dropdownDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('basic demo: the pointer opens the menu, the disabled item does nothing and a choice is written under the button', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Hover me' }).hover();
    await expect(menu(page)).toBeVisible();
    const archive = menu(page).getByRole('menuitem', { name: 'Archive' });
    await expect(archive).toHaveAttribute('aria-disabled', 'true');
    await expect(archive).toHaveCSS('cursor', 'not-allowed');
    // A real pointer: Playwright itself would refuse to click an item that says it is disabled.
    const box = (await archive.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(menu(page)).toBeVisible();
    await expect(demo.getByRole('status')).toHaveText('Nothing chosen yet');
    // The arrows skip it: after the last item that can be chosen comes the first one.
    await menu(page).getByRole('menuitem', { name: 'Duplicate' }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(menu(page).getByRole('menuitem', { name: 'Rename' })).toBeFocused();
    await menu(page).getByRole('menuitem', { name: 'Duplicate' }).click();
    await expect(demo.getByRole('status')).toHaveText('Chosen: duplicate');
    await expect(panels(page)).toHaveCount(0);
  });

  test('trigger demo: each button opens only its own menu', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'What opens it').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Click', exact: true }).click();
    await expect(panels(page)).toHaveCount(1);
    await expect(demo.getByRole('button', { name: 'Click', exact: true })).toHaveAttribute('aria-expanded', 'true');
    for (const name of ['Hover', 'Hover or click', 'Slow']) {
      await expect(demo.getByRole('button', { name, exact: true })).toHaveAttribute('aria-expanded', 'false');
    }
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
  });

  test('selectable demo: the two groups are independent, and the multiple one stays open', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Selectable').locator('.demo-pre');
    const status = demo.getByRole('status');
    await demo.getByRole('button', { name: 'Language' }).click();
    await menu(page).getByRole('menuitemradio', { name: 'Русский' }).click();
    await expect(status.nth(0)).toHaveText('selected: ru');
    await expect(status.nth(1)).toHaveText('selected: en, zh');
    await demo.getByRole('button', { name: 'Show columns' }).click();
    await menu(page).getByRole('menuitemcheckbox', { name: 'English' }).click();
    await expect(menu(page)).toBeVisible();
    await expect(status.nth(1)).toHaveText('selected: zh');
    await expect(status.nth(0)).toHaveText('selected: ru');
  });

  test('split button demo: the two buttons touch, and the second one opens the menu', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Button with a menu').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const first = (await demo.getByRole('button', { name: 'Publish', exact: true }).boundingBox())!;
    const second = (await demo.getByRole('button', { name: 'Other ways to publish' }).boundingBox())!;
    expect(Math.abs(second.x - (first.x + first.width) + 1)).toBeLessThanOrEqual(0.5);
    await demo.getByRole('button', { name: 'Other ways to publish' }).click();
    await menu(page).getByRole('menuitem', { name: 'Save a draft' }).click();
    await expect(demo.getByRole('status')).toHaveText('Saved a draft');
  });

  test('callbacks demo: each call is written under the button, in order', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Callbacks').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Answer' }).click();
    await menu(page).getByRole('menuitem', { name: 'Yes' }).click();
    await expect(demo.getByRole('status').locator('div')).toHaveText([
      "onopenchange(true, { source: 'trigger' })",
      'menu.onclick: yes',
      "onopenchange(false, { source: 'menu' })"
    ]);
  });

  test('context menu demo: a right click opens it at the pointer', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Context menu').locator('.demo-pre');
    const area = demo.getByText('Right click here');
    await area.scrollIntoViewIfNeeded();
    const box = (await area.boundingBox())!;
    await page.mouse.click(box.x + 30, box.y + 20, { button: 'right' });
    await expect(page.getByRole('menu', { name: 'Photo actions' })).toBeVisible();
    await page.getByRole('menuitem', { name: 'Share' }).click();
    await expect(demo.getByRole('status')).toHaveText('Chosen: share');
  });

  test('controlled demo: one button opens and closes it, and a choice keeps the second one open', async ({ page }) => {
    await open(page, 'components/dropdown/');
    const demo = demoOf(page, 'Controlled').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Open it' }).click();
    await expect(menu(page)).toBeVisible();
    await expect(demo.getByRole('status').first()).toHaveText('open: true');
    // A press elsewhere does not close a panel that only the page controls. The press is on the heading of the page: the panel
    // opens below its button, where the text of the status stands, and covers it when the page is scrolled so that it fits there.
    await page.getByRole('heading', { level: 1 }).click();
    await expect(menu(page)).toBeVisible();
    await demo.getByRole('button', { name: 'Close it' }).click();
    await expect(panels(page)).toHaveCount(0);
    await expect(demo.getByRole('status').first()).toHaveText('open: false');
    // The panel stays closed after the click, it does not open again.
    await page.waitForTimeout(400);
    await expect(panels(page)).toHaveCount(0);
    await demo.getByRole('button', { name: 'Open it' }).click();
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
    await expect(demo.getByRole('status').first()).toHaveText('open: false');
    await demo.getByRole('button', { name: 'Stays open' }).click();
    await menu(page).getByRole('menuitem', { name: 'Add one more' }).click();
    await menu(page).getByRole('menuitem', { name: 'Add one more' }).click();
    await expect(demo.getByRole('status').nth(1)).toHaveText('chosen 2 times');
    await expect(menu(page)).toBeVisible();
  });

  test('on a phone the menu of every example stays inside the screen', async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 700 });
    await open(page, 'components/dropdown/');
    const buttons = page.locator('section.demo .ads-dropdown-trigger > button');
    const count = await buttons.count();
    let opened = 0;
    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);
      if (await button.isDisabled()) continue;
      await button.scrollIntoViewIfNeeded();
      await button.focus();
      await page.keyboard.press('ArrowDown');
      // The controlled example opens only from its own button.
      if ((await panels(page).count()) === 0) continue;
      const box = (await panels(page).boundingBox())!;
      expect(box.x, `dropdown ${i + 1} starts inside the screen`).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, `dropdown ${i + 1} ends inside the screen`).toBeLessThanOrEqual(360);
      opened += 1;
      await page.keyboard.press('Escape');
      await expect(panels(page)).toHaveCount(0);
    }
    expect(opened).toBeGreaterThanOrEqual(12);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
});

test.describe('Drawer page', () => {
  // A Drawer slides in; a rectangle or a focus read in its first frames is the one of a half-shown panel.
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const rectOf = (locator: Locator) =>
    locator.evaluate((element) => {
      const r = element.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
  const panels = (page: Page) => page.locator('.ads-drawer-section:visible');

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/drawer/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(drawerDemos.length);

    for (let i = 0; i < drawerDemos.length; i++) {
      const demo = examples.nth(i);
      // Nothing is open before a press: a closed Drawer is not in the page (the forceRender one is, hidden).
      await expect(demo.locator('.demo-pre').getByRole('button').first()).toBeAttached();

      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/drawer/${String(i + 1).padStart(2, '0')}-${drawerDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('basic: a press opens the panel and focus goes to it; Escape closes it and focus comes back', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    const trigger = demo.getByRole('button', { name: 'Open Drawer' });
    await trigger.click();

    const dialog = page.getByRole('dialog', { name: 'Basic Drawer' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toBeFocused();
    await expect(dialog.getByRole('button', { name: 'Close' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(demo.locator('output')).toHaveText('asked to close, then gone');
    await expect(trigger).toBeFocused();

    // Every opening starts with an empty log.
    await trigger.click();
    await expect(demo.locator('output')).toHaveText('');
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toHaveCount(0);
  });

  test('placement: each side opens a panel on its own edge', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Placement').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const side of ['top', 'right', 'bottom', 'left']) {
      await demo.getByRole('button', { name: side, exact: true }).click();
      const dialog = page.getByRole('dialog', { name: `Placement: ${side}` });
      await expect(dialog).toBeVisible();
      const box = await rectOf(dialog);
      const view = await page.evaluate(() => ({ width: document.documentElement.clientWidth, height: window.innerHeight }));
      if (side === 'top') expect(box.y).toBeCloseTo(0, 0);
      if (side === 'bottom') expect(box.y + box.height).toBeCloseTo(view.height, 0);
      if (side === 'left') expect(box.x).toBeCloseTo(0, 0);
      if (side === 'right') expect(box.x + box.width).toBeCloseTo(view.width, 0);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
    }
  });

  test('size: the sizes are the width of the panel', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Size').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const [label, width] of [['default (378 px)', 378], ['large (736 px)', 736], ['500', 500]] as const) {
      await demo.getByRole('button', { name: label, exact: true }).click();
      const box = await rectOf(page.locator('.ads-drawer-section:visible'));
      expect(Math.abs(box.width - width)).toBeLessThan(1.5);
      await page.keyboard.press('Escape');
      await expect(page.locator('.ads-drawer-section:visible')).toHaveCount(0);
    }
  });

  test('mask: with no mask the page works while the panel is open, and Escape from the page does not close it', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Mask and keys').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'No mask' }).click();
    const dialog = page.getByRole('dialog', { name: 'Drawer: No mask' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'false');
    await expect(page.locator('.ads-drawer-mask:visible')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Count a click' }).click();
    await expect(demo.getByText('clicks: 1')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toHaveCount(0);

    // With a mask the page is out of reach.
    await demo.getByRole('button', { name: 'Dimmed mask' }).click();
    const modal = page.getByRole('dialog', { name: 'Drawer: Dimmed mask' });
    await expect(modal).toHaveAttribute('aria-modal', 'true');
    expect(await page.locator('main').first().evaluate((element) => Boolean(element.closest('[inert]')))).toBe(true);
    await page.mouse.click(20, 200);
    await expect(modal).toHaveCount(0);
  });

  test('mask: mask.closable false keeps a press from closing it, and keyboard false turns Escape off', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Mask and keys').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'mask.closable: false' }).click();
    const dialog = page.getByRole('dialog', { name: 'Drawer: mask.closable: false' });
    await page.mouse.click(20, 200);
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await demo.getByRole('button', { name: 'keyboard: false' }).click();
    const quiet = page.getByRole('dialog', { name: 'Drawer: keyboard: false' });
    await page.keyboard.press('Escape');
    await expect(quiet).toBeVisible();
    await page.mouse.click(20, 200);
    await expect(quiet).toHaveCount(0);
  });

  test('nested: the child moves the parent 180 px, push false and a child of another side do not', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Nested Drawers').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open drawer' }).click();
    const parent = page.locator('.ads-drawer-section', { hasText: 'The child comes from' });
    await expect(parent).toBeVisible();
    const home = (await rectOf(parent)).x;
    await parent.getByRole('button', { name: 'Two-level drawer' }).click();
    const child = page.getByRole('dialog', { name: 'Child Drawer' });
    await expect(child).toBeVisible();
    expect(Math.abs((await rectOf(parent)).x - (home - 180))).toBeLessThan(1.5);
    // One dimming for the page: the mask of the child is clear.
    await expect(page.locator('.ads-drawer-mask:visible')).toHaveCount(2);
    await expect(page.locator('.ads-drawer-mask:visible').nth(1)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(page.locator('.ads-drawer-mask:visible').nth(0)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.45)');
    await page.keyboard.press('Escape');
    await expect(child).toHaveCount(0);
    expect(Math.abs((await rectOf(parent)).x - home)).toBeLessThan(1.5);
    // A child of the other side moves nothing.
    await parent.getByRole('button', { name: 'From the other side' }).click();
    await expect(page.getByRole('dialog', { name: 'Child Drawer' })).toBeVisible();
    expect(Math.abs((await rectOf(parent)).x - home)).toBeLessThan(1.5);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(page.locator('.ads-drawer-section:visible')).toHaveCount(0);

    // push false keeps the parent still.
    await demo.getByRole('button', { name: 'push: false' }).click();
    await demo.getByRole('button', { name: 'Open drawer' }).click();
    await expect(parent).toBeVisible();
    await parent.getByRole('button', { name: 'Two-level drawer' }).click();
    await expect(page.getByRole('dialog', { name: 'Child Drawer' })).toBeVisible();
    expect(Math.abs((await rectOf(parent)).x - home)).toBeLessThan(1.5);
  });

  test('container: rendered in place it stays inside its region, and the page outside it works', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Render in place').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open in this region' }).click();
    const dialog = page.getByRole('dialog', { name: 'Basic Drawer' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'false');
    // The mask covers the region only: a control outside it is not covered.
    const region = await rectOf(demo.locator('.region'));
    const box = await rectOf(dialog);
    expect(box.x).toBeGreaterThanOrEqual(region.x - 1);
    expect(box.x + box.width).toBeLessThanOrEqual(region.x + region.width + 1);
    expect(box.y + box.height).toBeLessThanOrEqual(region.y + region.height + 1);
    await demo.getByRole('button', { name: 'Count a click' }).click();
    await expect(demo.getByText('clicks while the panel is open: 1')).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('destroy: the content stays after a close, destroyOnHidden removes it, and forceRender had it in the page before the first opening', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Keep or remove the content').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.getByText('its content is in the page before the first opening: yes')).toBeVisible();
    await expect(page.locator('[data-forced-content]')).toBeAttached();

    await demo.getByRole('button', { name: 'Keep the content' }).click();
    const kept = page.getByRole('dialog', { name: 'Keeps its content' });
    await kept.getByRole('textbox', { name: 'Note' }).fill('hello');
    await page.keyboard.press('Escape');
    await expect(kept).toBeHidden();
    await demo.getByRole('button', { name: 'Keep the content' }).click();
    await expect(kept.getByRole('textbox', { name: 'Note' })).toHaveValue('hello');
    await page.keyboard.press('Escape');

    // The other group is not touched by it: its field is empty, and it loses what was typed.
    await demo.getByRole('button', { name: 'Remove the content' }).click();
    const gone = page.getByRole('dialog', { name: 'Removes its content' });
    await expect(gone.getByRole('textbox', { name: 'Note' })).toHaveValue('');
    await gone.getByRole('textbox', { name: 'Note' }).fill('bye');
    await page.keyboard.press('Escape');
    await demo.getByRole('button', { name: 'Remove the content' }).click();
    await expect(page.getByRole('dialog', { name: 'Removes its content' }).getByRole('textbox', { name: 'Note' })).toHaveValue('');
  });

  test('form: the footer validates, the panel stays open while a field is wrong, and a valid form closes it', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'A form in a Drawer').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'New account' }).click();
    const dialog = page.getByRole('dialog', { name: 'Create a new account' });
    await dialog.getByRole('button', { name: 'Submit' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('Please enter a name')).toBeVisible();
    await dialog.getByPlaceholder('Please enter a name').fill('Ada');
    await dialog.getByPlaceholder('Please enter an email').fill('ada@example.com');
    await dialog.getByRole('button', { name: 'Submit' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(demo.locator('output')).toContainText('Ada');
  });

  test('select: the list opens above the panel and takes typing', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'A Select inside').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'A Drawer with a Select' }).click();
    await page.getByRole('combobox', { name: 'City' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.type('por');
    await expect(page.getByRole('option')).toHaveCount(1);
    await page.getByRole('option', { name: 'porto' }).click();
    await expect(page.getByRole('dialog', { name: 'Where to?' }).locator('.ads-select')).toContainText('porto');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Where to?' })).toHaveCount(0);
  });

  test('select: the value can be changed again, also after the Drawer is closed and opened again', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'A Select inside').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (const city of ['porto', 'faro', 'lisbon', 'faro']) {
      await demo.getByRole('button', { name: 'A Drawer with a Select' }).click();
      const dialog = page.getByRole('dialog', { name: 'Where to?' });
      for (const again of [city, city === 'faro' ? 'porto' : 'faro']) {
        await page.getByRole('combobox', { name: 'City' }).click();
        await page.getByRole('option', { name: again }).click();
        await expect(dialog.locator('.ads-select')).toContainText(again);
      }
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
    }
  });

  test('nested: the close button of the child works every time the parent is opened', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Nested Drawers').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    for (let round = 1; round <= 3; round++) {
      await demo.getByRole('button', { name: 'Open drawer' }).click();
      await page.getByRole('button', { name: 'Two-level drawer' }).click();
      const child = page.getByRole('dialog', { name: 'Child Drawer' });
      await expect(child).toBeVisible();
      await child.getByRole('button', { name: 'Close' }).click();
      await expect(child).toHaveCount(0);
      await expect(page.locator('.ads-drawer-section:visible')).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(page.locator('.ads-drawer-section:visible')).toHaveCount(0);
    }
  });

  test('long: the body scrolls on its own while the header and the footer stay', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'A long body').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'Open a long Drawer' }).click();
    const dialog = page.getByRole('dialog', { name: 'A long body' });
    await expect(dialog).toBeVisible();
    const body = dialog.locator('.ads-drawer-body');
    expect(await body.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
    const footer = dialog.locator('.ads-drawer-footer');
    const before = await rectOf(footer);
    await body.evaluate((element) => (element.scrollTop = 300));
    expect(Math.abs((await rectOf(footer)).y - before.y)).toBeLessThan(1);
  });

  test('resizable: dragging the strip changes the width and the callbacks say it; the arrow keys work', async ({ page }) => {
    await open(page, 'components/drawer/');
    const demo = demoOf(page, 'Resizable').locator('.demo-pre');
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole('button', { name: 'right', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Resizable Drawer' });
    await expect(dialog).toBeVisible();
    const strip = dialog.getByRole('separator', { name: 'Resize' });
    const area = await rectOf(page.locator('.ads-drawer-root:visible'));
    const at = await rectOf(strip);
    await page.mouse.move(at.x + 4, at.y + 200);
    await page.mouse.down();
    await page.mouse.move(area.x + area.width - 500, at.y + 200, { steps: 6 });
    await page.mouse.up();
    expect(Math.abs((await rectOf(dialog)).width - 500)).toBeLessThan(1.5);
    await expect(dialog.locator('output')).toContainText('size: 500 px (done)');
    await strip.focus();
    await page.keyboard.press('ArrowLeft');
    expect(Math.abs((await rectOf(dialog)).width - 510)).toBeLessThan(1.5);
    await page.keyboard.press('End');
    expect(Math.abs((await rectOf(dialog)).width - 640)).toBeLessThan(1.5);
    await page.keyboard.press('Home');
    expect(Math.abs((await rectOf(dialog)).width - 240)).toBeLessThan(1.5);
  });

  test('header, footer, styling, render and focus: each example opens a panel that shows what it says', async ({ page }) => {
    await open(page, 'components/drawer/');
    const header = demoOf(page, 'Header').locator('.demo-pre');
    await header.scrollIntoViewIfNeeded();
    await header.getByRole('button', { name: 'extra', exact: true }).click();
    const withExtra = page.getByRole('dialog', { name: 'Drawer with a header' });
    await expect(withExtra.getByRole('button', { name: 'OK' })).toBeVisible();
    // Cancel closes it, as in Ant Design's demo, and says so; so does OK.
    await withExtra.getByRole('button', { name: 'Cancel' }).click();
    await expect(withExtra).toHaveCount(0);
    await expect(header.locator('output')).toHaveText('Cancel pressed');
    await header.getByRole('button', { name: 'extra', exact: true }).click();
    await withExtra.getByRole('button', { name: 'OK' }).click();
    await expect(withExtra).toHaveCount(0);
    await expect(header.locator('output')).toHaveText('OK pressed');
    await header.getByRole('button', { name: 'closable: false' }).click();
    await expect(page.getByRole('dialog', { name: 'Drawer with a header' }).getByRole('button', { name: 'Close' })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);

    const footer = demoOf(page, 'Footer').locator('.demo-pre');
    await footer.scrollIntoViewIfNeeded();
    await footer.getByRole('button', { name: 'Footer with buttons' }).click();
    await page.getByRole('dialog', { name: 'Footer with buttons' }).getByRole('button', { name: 'Save' }).click();
    await expect(footer.locator('output')).toHaveText('saved');
    await expect(panels(page)).toHaveCount(0);

    const styling = demoOf(page, 'Custom semantic styling').locator('.demo-pre');
    await styling.scrollIntoViewIfNeeded();
    await styling.getByRole('button', { name: 'Open a styled Drawer' }).click();
    const styled = page.getByRole('dialog', { name: 'Custom semantic styling' });
    await expect(styled).toHaveClass(/styled-panel/);
    await expect(page.locator('.ads-drawer-root:visible')).toHaveClass(/styled-root/);
    await page.keyboard.press('Escape');

    const render = demoOf(page, 'Custom content render').locator('.demo-pre');
    await render.scrollIntoViewIfNeeded();
    await render.getByRole('button', { name: 'Open Drawer' }).click();
    await expect(page.getByRole('dialog', { name: 'Custom drawer content' }).locator('.frame')).toBeVisible();
    await page.keyboard.press('Escape');

    const focus = demoOf(page, 'Focus').locator('.demo-pre');
    await focus.scrollIntoViewIfNeeded();
    await focus.getByRole('button', { name: 'trap: false' }).click();
    await expect(panels(page)).toHaveCount(1);
  });

  for (const viewport of [{ width: 1280, height: 720 }, { width: 320, height: 640 }]) {
    test(`a field below a long list: Shift+Tab from the close button shows the field, and what is typed is kept, ${viewport.width} px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, 'components/drawer/');
      const demo = demoOf(page, 'A field below a long list').locator('.demo-pre');
      await demo.scrollIntoViewIfNeeded();
      await demo.getByRole('button', { name: 'Packing list' }).click();
      const dialog = page.getByRole('dialog', { name: 'Packing list for the mountains' });
      await expect(dialog).toBeFocused();
      const place = await page.evaluate(() => window.scrollY);

      const field = dialog.getByRole('textbox', { name: 'What else to take' });
      await expect(field).not.toBeInViewport();
      await dialog.getByRole('button', { name: 'Close' }).focus();
      await page.keyboard.press('Shift+Tab');
      await expect(field).toBeFocused();
      // WebKit stops a few pixels short of the lower edge, also with its own Tab (specs/overlay.md, O3: as an ordinary Tab does).
      await expect(field).toBeInViewport({ ratio: 0.8 });
      expect(await page.evaluate(() => window.scrollY)).toBe(place);

      await page.keyboard.type('Binoculars');
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(demo.locator('output')).toHaveText('Also take: Binoculars');
    });
  }
});

test.describe('Pagination page', () => {
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const navOf = (page: Page, title: string, name: string) => demoOf(page, title).getByRole('navigation', { name, exact: true });

  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  test('every example is the real component and shows its own source', async ({ page }) => {
    test.slow();
    await open(page, 'components/pagination/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(paginationDemos.length);
    for (let i = 0; i < paginationDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre nav.ads-pagination, .demo-pre button').first()).toBeAttached();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/pagination/${String(i + 1).padStart(2, '0')}-${paginationDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the styles of the site do not reach into the fields: each is as high as its controls', async ({ page }) => {
    await open(page, 'components/pagination/');
    const sizes = [
      ['Sizes and disabled', 'Pagination of size small', 24],
      ['Sizes and disabled', 'Pagination of size medium', 32],
      ['Sizes and disabled', 'Pagination of size large', 40],
      ['Simple form', 'Simple pagination', 32],
      ['Simple form', 'Small simple pagination', 24]
    ] as const;
    for (const [title, name, size] of sizes) {
      const field = navOf(page, title, name).locator('input.ads-pagination-field');
      await expect(field, name).toHaveCSS('height', `${size}px`);
      await expect(field, name).toHaveCSS('padding-left', '6px');
    }
  });

  test('basic: a press turns the page and the text under it says so', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Basic').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Page 3', exact: true }).click();
    await expect(demo.getByRole('status')).toHaveText('Page 3');
    await demo.getByRole('button', { name: 'Next Page' }).click();
    await expect(demo.getByRole('status')).toHaveText('Page 4');
  });

  test('no row is wider than the room of its demo on a laptop', async ({ page }) => {
    await open(page, 'components/pagination/');
    const wide = await page.locator('.demo-pre nav.ads-pagination ul').evaluateAll((lists) =>
      lists.filter((list) => list.scrollWidth > list.clientWidth + 1).map((list) => list.closest('section.demo')?.querySelector('.demo-title')?.textContent)
    );
    expect(wide).toEqual([]);
  });

  test('on the narrowest phone a row that does not fit scrolls alone: no caption and no output is cut', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/pagination/');
    const cut = await page.locator('.demo-pre .caption, .demo-pre .field > [role="status"]').evaluateAll((texts) =>
      texts
        .filter((text) => {
          const range = document.createRange();
          range.selectNodeContents(text);
          return range.getBoundingClientRect().right > text.closest('.field')!.getBoundingClientRect().right + 1;
        })
        .map((text) => text.textContent?.trim())
    );
    expect(cut).toEqual([]);
  });

  test('page size: the calls of the last change are shown; an object gives the Select a search', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Page size').locator('.demo-pre');
    const first = demo.getByRole('navigation', { name: 'Pagination with a size changer' });
    const calls = demo.getByRole('status').first();
    await first.getByRole('button', { name: 'Page 25', exact: true }).click();
    await expect(calls).toHaveText('pageSize 20, onchange(25, 20)');
    // 500 items by 100 are 5 pages: the size is reported with the page of before, then `onchange` with the page of after.
    await first.getByRole('combobox', { name: 'Page Size' }).click();
    await page.getByRole('option', { name: '100 / page' }).click();
    await expect(calls).toHaveText('pageSize 100, onshowsizechange(25, 100) → onchange(5, 100)');
    // A change of page calls `onchange` alone: nothing of the choice of a size stays in the line.
    await first.getByRole('button', { name: 'Page 2', exact: true }).click();
    await expect(calls).toHaveText('pageSize 100, onchange(2, 100)');
    const own = demo.getByRole('navigation', { name: 'Pagination with its own Select' });
    await own.getByRole('combobox', { name: 'Page Size' }).click();
    await page.getByRole('option', { name: '25 rows' }).click();
    await expect(demo.getByRole('status').last()).toHaveText('the Select chose 25');
    // The other rows kept their sizes.
    await expect(demo.getByRole('navigation', { name: 'Pagination with its own sizes' })).toContainText('5 / page');
  });

  test('quick jumper: each field turns its own page', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Quick jumper').locator('.demo-pre');
    const field = demo.getByRole('navigation', { name: 'Pagination with a quick jumper' }).getByRole('textbox', { name: 'Go to' });
    await field.fill('7');
    await field.press('Enter');
    await expect(demo.getByRole('status').nth(0)).toHaveText('Page 7');
    await expect(demo.getByRole('status').nth(1)).toHaveText('Page 1');
    const second = demo.getByRole('navigation', { name: 'Pagination with a button' });
    await second.getByRole('textbox', { name: 'Go to' }).fill('9');
    await second.getByRole('button', { name: 'OK' }).click();
    await expect(demo.getByRole('status').nth(1)).toHaveText('Page 9');
    await expect(demo.getByRole('status').nth(0)).toHaveText('Page 7');
  });

  test('simple form: the arrows turn the page', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Simple form').locator('.demo-pre');
    const field = navOf(page, 'Simple form', 'Simple pagination').getByRole('textbox', { name: 'Page' });
    await field.press('ArrowDown');
    await expect(demo.getByRole('status')).toHaveText('Page 3');
    await field.press('ArrowUp');
    await expect(demo.getByRole('status')).toHaveText('Page 2');
  });

  test('controlled: the buttons set the page from outside', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Controlled').locator('.demo-pre');
    await demo.getByRole('button', { name: 'Last page' }).click();
    await expect(demo.getByRole('button', { name: 'Page 50', exact: true })).toHaveAttribute('aria-current', 'page');
    await expect(demo.getByRole('status')).toHaveText('');
    await demo.getByRole('button', { name: 'Previous Page' }).click();
    await expect(demo.getByRole('status')).toHaveText('onchange(49, 10)');
  });

  test('one page: the row appears when there is a second page, and what stands below does not move', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'One page and tooltips').locator('.demo-pre');
    const below = demo.getByRole('navigation', { name: 'Pagination without tooltips' });
    await below.scrollIntoViewIfNeeded();
    const before = await below.evaluate((element) => element.getBoundingClientRect().top + scrollY);
    await expect(demo.getByRole('navigation', { name: 'Pagination that hides on one page' })).toHaveCount(0);
    await demo.getByRole('switch', { name: 'More than one page' }).click();
    await expect(demo.getByRole('navigation', { name: 'Pagination that hides on one page' })).toBeVisible();
    expect(await below.evaluate((element) => element.getBoundingClientRect().top + scrollY)).toBeCloseTo(before, 0);
  });

  test('links: a press follows the link and turns the page', async ({ page }) => {
    await open(page, 'components/pagination/');
    const demo = demoOf(page, 'Your own controls and links').locator('.demo-pre');
    await demo.getByRole('link', { name: 'Page 3', exact: true }).click();
    await expect(page).toHaveURL(/\?page=3$/);
    // The link was followed without a jump to the top of the page, and focus is not taken away.
    await expect(demo.getByRole('link', { name: 'Page 3', exact: true })).toBeInViewport();
    await demo.getByRole('link', { name: 'Page 4', exact: true }).press('Enter');
    await expect(page).toHaveURL(/\?page=4$/);
    await expect(demo.getByRole('link', { name: 'Page 4', exact: true })).toBeFocused();
    await expect(demo.getByRole('status')).toHaveText('Page 4');
  });

  test('on a phone: the size changer is not shown and nothing overflows', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'components/pagination/');
    await expect(demoOf(page, 'Page size').getByRole('combobox')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
});

test.describe('Empty page', () => {
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/empty/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(emptyDemos.length);

    for (let i = 0; i < emptyDemos.length; i++) {
      const demo = examples.nth(i);
      // The list example shows its list first, and the Select example its fields.
      if (!['list', 'select'].includes(emptyDemos[i].slug)) await expect(demo.locator('.demo-pre .ads-empty').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/empty/${String(i + 1).padStart(2, '0')}-${emptyDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('every caption stands above the component it names, inside its own unit', async ({ page }) => {
    await open(page, 'components/empty/');
    const misplaced = await page.locator('.demo-pre .field').evaluateAll((fields) =>
      fields.filter((field) => field.querySelector(':scope > .caption') && !field.firstElementChild?.classList.contains('caption')).length
    );
    expect(misplaced).toBe(0);
  });

  test('the picture stands in the middle of its example, and its address picture is drawn', async ({ page }) => {
    await open(page, 'components/empty/');
    const demo = demoOf(page, 'Your own picture');
    const image = demo.locator('.demo-pre img');
    await expect(image).toBeVisible();
    expect(await image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const offset = await demoOf(page, 'Basic').locator('.demo-pre').evaluate((preview) => {
      const box = preview.getBoundingClientRect();
      const drawing = preview.querySelector('svg')!.getBoundingClientRect();
      return Math.abs(drawing.left + drawing.width / 2 - (box.left + box.width / 2));
    });
    expect(offset).toBeLessThanOrEqual(1);
  });

  test('actions demo: a press is reported under the button', async ({ page }) => {
    await open(page, 'components/empty/');
    const demo = demoOf(page, 'Text and actions');
    await demo.getByRole('button', { name: 'Create a project' }).click();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('Create was pressed 1 time');
  });

  test('list demo: an emptied list shows the Empty and the page says so; the action brings an item back', async ({ page }) => {
    await open(page, 'components/empty/');
    const demo = demoOf(page, 'A list that becomes empty');
    await expect(demo.locator('.demo-pre .ads-empty')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Remove' }).click();
    await expect(demo.locator('.demo-pre .ads-empty')).toBeVisible();
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('The list is empty');
    await demo.getByRole('button', { name: 'Add a task' }).click();
    await expect(demo.locator('.demo-pre .ads-empty')).toHaveCount(0);
    await expect(demo.getByRole('listitem')).toHaveText(/Task 1/);
  });

  test('select demo: the empty list shows the Empty, the other Select its own text', async ({ page }) => {
    await open(page, 'components/empty/');
    const demo = demoOf(page, 'Inside a Select');
    const shown = page.locator('.ads-popup:not([hidden])').last();
    await demo.getByRole('combobox', { name: 'Nothing to choose' }).click();
    await expect(shown.locator('.ads-empty')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    await demo.getByRole('combobox', { name: 'Own empty text' }).click();
    await expect(shown).toContainText('Nobody here');
    await expect(shown.locator('.ads-empty')).toHaveCount(0);
  });

  test('the drawings are credited on the page, in all three languages', async ({ page }) => {
    for (const path of ['components/empty/', 'ru/components/empty/', 'zh/components/empty/']) {
      await open(page, path);
      await expect(page.locator('main'), path).toContainText('Ant UED');
    }
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`passes axe in the ${theme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await open(page, 'components/empty/');
      expect(await accessibilityViolations(page)).toEqual([]);
    });
  }
});

test.describe('Tree page', () => {
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('every example is the real component and shows its own source', async ({ page }) => {
    // A loop over every example with several browser commands each: WebKit needs about three times the default time.
    test.slow();
    await open(page, 'components/tree/');
    const examples = page.locator('section.demo');
    await expect(examples).toHaveCount(treeDemos.length);

    for (let i = 0; i < treeDemos.length; i++) {
      const demo = examples.nth(i);
      await expect(demo.locator('.demo-pre [role="tree"]').first()).toBeVisible();
      await demo.getByRole('button', { name: 'Show code' }).click();
      const shown = (await demo.locator('.demo-code pre').textContent()) ?? '';
      await demo.locator('.demo-act').getByRole('button', { name: 'Hide code' }).click();
      const file = new URL(`../src/docs/examples/tree/${String(i + 1).padStart(2, '0')}-${treeDemos[i].slug}.svelte`, import.meta.url);
      expect(shown.trimEnd()).toBe(readFileSync(file, 'utf8').trimEnd());
    }
  });

  test('the two trees of the checkable demo keep their own checks', async ({ page }) => {
    await open(page, 'components/tree/');
    const trees = demoOf(page, 'Checkable').getByRole('tree');
    const checked = (index: number) => trees.nth(index).locator('[aria-checked="true"]');
    const before = await checked(1).count();
    await trees.nth(0).getByRole('treeitem', { name: 'Lake' }).locator('.ads-tree-checkbox').click();
    await expect(trees.nth(0).getByRole('treeitem', { name: 'Lake' })).toHaveAttribute('aria-checked', 'true');
    await expect(checked(1)).toHaveCount(before);
  });

  test('search opens the way to a match and highlights it', async ({ page }) => {
    await open(page, 'components/tree/');
    const demo = demoOf(page, 'Searchable');
    await expect(demo.getByRole('treeitem', { name: 'Tower' })).toHaveCount(0);
    await demo.getByRole('textbox', { name: 'Search the parks' }).or(demo.getByRole('searchbox', { name: 'Search the parks' })).fill('tow');
    await expect(demo.getByRole('treeitem', { name: 'Tower' })).toHaveClass(/ads-tree-node-filtered/);
  });

  test('loading on demand brings the children', async ({ page }) => {
    await open(page, 'components/tree/');
    const demo = demoOf(page, 'Load on demand');
    await demo.getByRole('treeitem', { name: 'Open to load' }).first().locator('.ads-tree-switcher').click();
    await expect(demo.getByRole('treeitem', { name: 'Child' })).toHaveCount(2);
  });

  test('the virtual demo draws few rows and scrolls to a node', async ({ page }) => {
    await open(page, 'components/tree/');
    const demo = demoOf(page, 'Virtual scrolling');
    expect(await demo.getByRole('treeitem').count()).toBeLessThan(40);
    await demo.getByRole('button', { name: 'Scroll to item 100.25' }).click();
    await expect(demo.getByRole('treeitem', { name: 'Item 100.25' })).toBeInViewport();
  });

  test('the drag demo moves a node by keyboard and says so', async ({ page }) => {
    await open(page, 'components/tree/');
    const demo = demoOf(page, 'Dragging');
    await demo.getByRole('treeitem', { name: 'Calls' }).focus();
    await page.keyboard.press('Alt+ArrowUp');
    await expect(demo.locator('.demo-pre').getByRole('status')).toHaveText('Calls moved');
    await expect(demo.getByRole('treeitem', { name: 'Calls' })).toBeFocused();
    await expect(demo.getByRole('treeitem', { name: 'Calls' })).toHaveAttribute('aria-posinset', '1');
  });

  test('nothing is cut off at 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'components/tree/');
    const wide = await page.locator('.demo-pre').evaluateAll((previews) =>
      previews.filter((preview) => Array.from(preview.querySelectorAll('.ads-tree-content, .ads-radio-group, .ads-btn')).some((part) => part.getBoundingClientRect().right > preview.getBoundingClientRect().right + 1)).length
    );
    expect(wide).toBe(0);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`passes axe in the ${theme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await open(page, 'components/tree/');
      expect(await accessibilityViolations(page)).toEqual([]);
    });
  }
});

test.describe('Table page', () => {
  const demoOf = (page: Page, title: string) => page.locator('section.demo').filter({ has: page.getByRole('heading', { name: title, exact: true }) });

  test('the field of the own filter panel lies inside the panel, so its focus ring is whole', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Own filter panel');
    await demo.getByRole('button', { name: 'Filter menu: Name' }).click();
    const field = page.getByRole('textbox', { name: 'Search names' });
    await field.focus();
    const panel = await page.locator('.ads-table-filter-dropdown').boundingBox();
    // The border and the ring belong to the box around the text: the parent of the input.
    const box = await field.locator('xpath=..').boundingBox();
    // The ring is drawn outside the border: without a padding of its own the panel cuts it off at the edges.
    expect(box!.x - panel!.x).toBeGreaterThanOrEqual(4);
    expect(panel!.x + panel!.width - (box!.x + box!.width)).toBeGreaterThanOrEqual(4);
    expect(box!.y - panel!.y).toBeGreaterThanOrEqual(4);
  });

  test('on a phone a link of the Basic example that takes two lines begins at the start of its cell', { tag: '@chromium' }, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await open(page, 'components/table/');
    const link = demoOf(page, 'Basic').getByRole('button', { name: 'Invite John Brown' });
    const lines = await link.evaluate((button) => {
      const range = document.createRange();
      range.selectNodeContents(button);
      const start = button.getBoundingClientRect().left;
      return [...range.getClientRects()].filter((line) => line.width > 1).map((line) => Math.round(line.left - start));
    });
    expect(lines.length).toBeGreaterThan(1);
    expect(new Set(lines)).toEqual(new Set([0]));
  });

  test('Edit in the fixed columns example is a link that tells which row', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Fixed columns and header');
    const edit = demo.getByRole('button', { name: 'Edit Edward 2', exact: true });
    const colors = await edit.evaluate((node) => [getComputedStyle(node).color, getComputedStyle(node.closest('td')!).color]);
    expect(colors[0]).not.toBe(colors[1]);
    await edit.click();
    await expect(demo.locator('.output')).toHaveText('Edit Edward 2');
  });

  // A browser hands the rest of an Enter to the element that takes the focus: the editor must not open again.
  test('Enter in an editable cell saves it and gives the focus back to the cell', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Editable cells');
    await demo.getByRole('button', { name: 'Edit name: Edward King 1' }).click();
    const field = demo.getByRole('textbox', { name: 'Name' });
    await expect(field).toBeFocused();
    await field.fill('Ann');
    await field.press('Enter');
    await expect(demo.getByRole('button', { name: 'Edit name: Ann' })).toBeFocused();
    await expect(demo.getByRole('textbox')).toHaveCount(0);
  });

  test('Enter in an editable row saves it and gives the focus back to its Edit', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Editable rows');
    await demo.getByRole('button', { name: 'Edit Edward 1' }).click();
    const name = demo.getByRole('textbox', { name: 'Name' });
    await expect(name).toBeFocused();
    await name.fill('Bob');
    await name.press('Enter');
    await expect(demo.getByRole('button', { name: 'Edit Bob' })).toBeFocused();
    await expect(demo.getByRole('textbox')).toHaveCount(0);
  });

  // The question joins the layers while the Escape that opened it is still on its way to the window: it must not take it
  // and close at once (specs/overlay.md, O4). It is the Popconfirm of Cancel, and "Keep editing" gives the focus back to the field.
  test('Escape in an editable row opens the question, which stays open', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Editable rows');
    await demo.getByRole('button', { name: 'Edit Edward 1' }).click();
    await demo.getByRole('textbox', { name: 'Name' }).press('Escape');
    const question = page.getByRole('alertdialog', { name: 'Discard the changes to Edward 1?' });
    await expect(question).toBeVisible();
    await page.waitForTimeout(300);
    await expect(question).toBeVisible();
    await expect(question.getByRole('button', { name: 'Keep editing' })).toBeFocused();
    await question.getByRole('button', { name: 'Keep editing' }).click();
    await expect(demo.getByRole('textbox', { name: 'Name' })).toBeFocused();
  });

  test('the Ajax example asks the server again for a filter, and the filter comes from the server', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Ajax');
    await demo.scrollIntoViewIfNeeded();
    const said = demo.locator('.output');
    await expect(demo.locator('tbody tr.ads-table-row')).toHaveCount(10);
    await expect(said).toHaveText('Loaded page 1 of 9');
    await demo.getByRole('button', { name: 'Filter menu: Gender' }).click();
    await page.getByRole('menuitemcheckbox', { name: 'Female' }).click();
    await page.locator('.ads-table-filter-buttons').getByRole('button', { name: 'OK' }).click();
    await expect(said).toHaveText('Loaded page 1 of 3, female');
    await expect(demo.locator('tbody tr.ads-table-row')).toHaveCount(10);
    const genders = await demo.locator('tbody tr.ads-table-row td:nth-child(2)').allTextContents();
    expect(new Set(genders.map((text) => text.trim()))).toEqual(new Set(['female']));
  });

  test('the Ajax example: the switch makes the server fail, and Try again turns it off and loads', async ({ page }) => {
    await open(page, 'components/table/');
    const demo = demoOf(page, 'Ajax');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.locator('.output')).toHaveText('Loaded page 1 of 9');
    const failing = demo.getByRole('switch', { name: /Server fails/ });
    await failing.click();
    await demo.getByRole('button', { name: 'Page 3' }).click();
    await expect(demo.getByRole('alert')).toHaveText(/Page 3 did not load: the server did not answer\./);
    await expect(demo.locator('.ads-table-pagination')).toHaveCount(0);
    await expect(demo.getByRole('button', { name: 'Try again' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(failing).not.toBeChecked();
    await expect(demo.locator('.output')).toHaveText('Loaded page 3 of 9');
    await expect(demo.getByRole('alert')).toHaveCount(0);
  });
});

// `clientWidth` is a whole number: a missing part of a pixel already brings the ellipsis, so the text is measured exactly.
test.describe('the texts of the range examples', () => {
  for (const [path, example, group] of [
    ['components/time-picker/', 'range-ends', 'Opening'],
    ['components/time-picker/', 'locale', 'Смена'],
    ['components/date-picker/', 'range-ends', 'Contract'],
    ['components/date-picker/', 'locale', 'Период']
  ] as const) {
    for (const width of [320, 1024, 1440]) {
      test(`${path}#example-${example} at ${width} px: the texts of both ends are whole`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);
        await activatePreview(page.locator(`#example-${example} .demo-pre`));
        const inputs = page.locator(`#example-${example}`).getByRole('group', { name: group }).getByRole('combobox');
        await expect(inputs).toHaveCount(2);
        for (const input of await inputs.all()) {
          const room = () =>
            input.evaluate((node: HTMLInputElement) => {
              const computed = getComputedStyle(node);
              const canvas = document.createElement('canvas').getContext('2d')!;
              canvas.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
              return node.getBoundingClientRect().width - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight) - canvas.measureText(node.value || node.placeholder).width;
            });
          await expect.poll(room).toBeGreaterThanOrEqual(0);
        }
      });
    }
  }
});

// A date or time field beside two other controls: the example keeps its placeholder whole in a narrow column too.
test.describe('the compact block of a date or time page', () => {
  for (const [path, label] of [['components/date-picker/', 'Date of the visit'], ['components/time-picker/', 'Time of the trip']] as const) {
    for (const width of [320, 768, 1024]) {
      test(`${path} at ${width} px: the placeholder is whole and the block fills the example`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);
        await activatePreview(page.locator('#example-compact .demo-pre'));
        const field = page.getByRole('combobox', { name: label });
        // The server renders a row. On narrow screens the controls stack after hydration.
        if (width === 320) {
          const block = field.locator('xpath=ancestor::div[contains(@class, "ads-space-compact")][1]');
          await expect.poll(async () => (await block.boundingBox())!.width).toBeGreaterThan(250);
        }
        const room = () =>
          field.evaluate((input: HTMLInputElement) => {
            const computed = getComputedStyle(input);
            const canvas = document.createElement('canvas').getContext('2d')!;
            canvas.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
            return input.clientWidth - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight) - canvas.measureText(input.placeholder).width;
          });
        await expect.poll(room).toBeGreaterThanOrEqual(-1);
      });
    }
  }
});

// The playground (docs/src/routes/[[lang=lang]]/playground/): the code of an example in an editor, the example running in a frame.
test.describe('Playground page', () => {
  const frame = (page: Page) => page.frameLocator('.pl-preview iframe');
  /** The editor of CodeMirror: its text and the place to type. */
  const editor = (page: Page) => page.locator('.pl-editor .cm-content');

  test('the header lists the playground between components and the changelog and marks only the current section', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'ru/playground/');
    const nav = page.locator('header.hdr .nav');
    await expect(nav.getByRole('link')).toHaveText(['Документация', 'Компоненты', 'Песочница', 'Журнал изменений']);
    await expect(nav.locator('[aria-current]')).toHaveText('Песочница');
    await expect(page.locator('header.hdr .hdr-act')).not.toContainText('Песочница');
    await expect(editor(page)).toBeVisible();
    await expect(page.locator('main .crumbs')).toHaveCount(0);
    await nav.getByRole('link', { name: 'Компоненты' }).click();
    await expect(nav.locator('[aria-current]')).toHaveText('Компоненты');
  });

  test('phone header keeps search visible and expands it to read a result', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'ru/');
    const header = page.locator('header.hdr');
    await expect(header.getByRole('link', { name: 'Песочница' })).not.toBeVisible();
    const field = header.getByRole('searchbox');
    await field.click();
    await expect(field).toBeFocused();
    await expect.poll(() => field.evaluate(input => input.clientWidth)).toBeGreaterThan(180);
    await field.fill('button');
    const result = header.locator('.sres').getByRole('link', { name: /Button/ }).first();
    await expect(result).toBeInViewport({ ratio: 1 });
    await result.click();
    await expect(page).toHaveURL(/\/ru\/components\/button\/$/);
    await expect(field).toBeInViewport({ ratio: 1 });
  });

  test('header opens the local editor in the current language even on a small phone', async ({ page }) => {
    for (const [lang, label, width] of [['ru/', 'Песочница', 320], ['zh/', '演练场', 768], ['', 'Playground', 1100]] as const) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, lang + 'components/button/');
      const header = page.locator('header.hdr');
      const button = header.locator('.menu-btn');
      const mobile = width <= 960;
      if (mobile) {
        await expect(header.getByText(label, { exact: true }).filter({ visible: true })).toHaveCount(0);
        await button.click();
      }
      const link = mobile
        ? header.locator('#mobile-nav .primary-links').getByRole('menuitem', { name: label, exact: true })
        : header.getByRole('link', { name: label });
      await expect(link).toBeInViewport({ ratio: 1 });
      await link.click();
      await expect(page).toHaveURL(new RegExp('/' + lang + 'playground/$'));
      await expect(editor(page)).toBeVisible();
      if (mobile) {
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await button.click();
        await expect(header.locator('#mobile-nav .primary-links [aria-current]')).toHaveCount(1);
      }
      await expect(link).toHaveAttribute('aria-current', 'page');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });

  test('mobile tabs keep files in Files and copy the active source from the editor footer', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (text: string) => { document.body.dataset.copied = text; } }
      });
    });
    await open(page, 'playground/');
    const tabs = page.locator('main .ads-tabs').getByRole('tab');
    await expect(tabs).toHaveText(['Files', 'Code', 'Result', 'Console']);
    await expect(tabs.nth(1)).toHaveCSS('border-top-left-radius', '8px');
    await expect(tabs.nth(1)).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(page.locator('.tools h1')).toHaveText('App.svelte');
    const code = page.getByRole('tabpanel', { name: 'Code' });
    await expect(code.locator('.pl-editor .cm-content')).toBeVisible();
    await expect(code.locator('.pl-code .pl-bar')).toHaveCount(0);
    await expect(code.locator('.pl-foot:visible')).not.toContainText('Svelte');
    await page.getByRole('tab', { name: 'Files' }).click();
    await expect(page.getByRole('button', { name: 'New file' })).toBeVisible();
    await page.locator('.file-list button').filter({ hasText: 'nested.svelte' }).click();
    await expect(editor(page)).toContainText('ClockCircleTwoTone');
    await expect(page.locator('.tools h1')).toHaveText('nested.svelte');
    await code.locator('.pl-code .pl-foot').getByRole('button', { name: 'Copy code' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-copied', /ClockCircleTwoTone/);
    await expect(page.locator('.ads-message-success')).toContainText('Copied');
    await page.getByRole('tab', { name: 'Result' }).click();
    await frame(page).getByRole('button', { name: 'Start' }).click();
    await page.getByRole('tab', { name: 'Console' }).click();
    await expect(page.getByRole('log')).toBeVisible();
    await page.getByRole('tab', { name: 'Result' }).click();
    await expect(frame(page).getByRole('button', { name: 'Pause' })).toBeVisible();
    await page.setViewportSize({ width: 1024, height: 800 });
    await expect(page.getByRole('tab', { name: 'nested.svelte' })).toHaveAttribute('aria-selected', 'true');
    await expect(frame(page).getByRole('button', { name: 'Pause' })).toBeVisible();
  });

  test('share copies a snapshot with all files, independent of the sender and the receiving tab', async ({ page, context }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (text: string) => { document.body.dataset.link = text; } }
      });
    });
    await open(page, 'ru/playground/?example=starter/focus');
    const replace = async (target: Page, code: string) => {
      await editor(target).click();
      await target.keyboard.press('ControlOrMeta+A');
      await target.keyboard.insertText(code);
    };
    await page.getByRole('tab', { name: 'nested.svelte' }).click();
    await replace(page, '<p>Привет, Svelte! 👋</p>');
    await expect(frame(page).getByText('Привет, Svelte! 👋')).toBeVisible();
    const original = page.url();
    await page.getByRole('button', { name: 'Поделиться' }).click();
    await expect(page.locator('.ads-message-success')).toContainText('Ссылка скопирована');
    expect(page.url()).toBe(original);
    const link = (await page.locator('body').getAttribute('data-link'))!;
    expect(link.split('#')[0]).toBe(original.split('?')[0]);
    expect(new URL(link).hash).toMatch(/^#share=v1\.[\w-]+$/);
    await replace(page, '<p>Later changes</p>');
    await expect(frame(page).getByText('Later changes')).toBeVisible();

    const other = await context.newPage();
    await other.goto(link);
    await expect(other.locator('.pl-tabs [role=tab]')).toHaveText(['App.svelte', 'nested.svelte', 'my-component.svelte']);
    await expect(other.locator('.tools h1')).toHaveText('nested.svelte');
    await expect(frame(other).getByText('Привет, Svelte! 👋')).toBeVisible();
    await replace(other, '<p>My copy</p>');
    await expect(frame(other).getByText('My copy')).toBeVisible();
    await other.reload();
    await expect(frame(other).getByText('My copy')).toBeVisible();
    await other.close();

    await page.goto(link);
    await expect(frame(page).getByText('Привет, Svelte! 👋')).toBeVisible();
    await open(page, 'ru/playground/');
    await expect(frame(page).getByText('Later changes')).toBeVisible();
  });

  test('share on a phone offers a selectable URL when the clipboard is blocked and rejects broken links', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
    await open(page, 'playground/');
    await page.getByRole('button', { name: 'Share', exact: true }).click();
    const field = page.getByRole('dialog').getByRole('textbox');
    await expect(field).toBeFocused();
    await expect(field).toHaveValue(/playground\/#share=v1\./);
    await expect(page.locator('.ads-message-success')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await page.goto(page.url().split('#')[0] + '#share=v1.bad');
    await expect(page.locator('main').getByRole('alert')).toContainText('Invalid or incomplete');
    await expect(page.locator('.pl-preview iframe')).toHaveCount(0);
    await page.getByRole('link', { name: 'Open my playground' }).click();
    await page.setViewportSize({ width: 1280, height: 850 });
    await expect(frame(page).getByText('25:00')).toBeVisible();
  });

  test('copy shows one temporary message for the actual clipboard outcome', async ({ page }) => {
    await open(page, 'ru/playground/');
    await expect(editor(page)).toBeVisible();
    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => {};
    });
    const copy = page.getByRole('button', { name: 'Копировать код' });
    const success = page.locator('.ads-message-success');
    await copy.click();
    await expect(success).toBeVisible();
    await expect(success).toContainText('Скопировано');
    await copy.click();
    await expect(page.locator('.ads-message')).toHaveCount(1);
    await expect(success).toHaveCount(0);

    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => { throw new Error('denied'); };
    });
    await copy.click();
    await expect(page.getByRole('alert')).toContainText('Не удалось скопировать');
    await expect(success).toHaveCount(0);
    await expect(page.locator('.ads-message')).toHaveCount(0);
  });

  test('Prettier formats just the active file, including TypeScript and CSS, and one undo restores it', async ({ page }) => {
    await open(page, 'playground/');
    const original = await editor(page).innerText();
    await page.getByRole('tab', { name: 'nested.svelte' }).click();
    const source = '<script lang="ts">let  n:number=2</script><p>{n}</p><style>p{color:red}</style>';
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText(source);
    const format = page.getByRole('button', { name: 'Format code' });
    await expect(format.locator('.ads-icon-align-left')).toBeVisible();
    await format.click();
    await expect(editor(page)).toContainText('let n: number = 2;');
    await expect(editor(page)).toContainText('color: red;');
    await editor(page).focus();
    await page.keyboard.press('ControlOrMeta+z');
    await expect(editor(page)).toHaveText(source);
    await page.getByRole('tab', { name: 'App.svelte' }).click();
    await expect.poll(() => editor(page).innerText()).toBe(original);
  });

  test('the phone formatter keeps invalid code and saves the corrected source on reload', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'ru/playground/');
    const format = page.locator('.pl-code .pl-foot').getByRole('button', { name: 'Форматировать код' });
    await expect(format).toBeInViewport();
    await expect(page.getByRole('button', { name: 'Копировать код' })).toBeInViewport();
    const invalid = '<script>const x = ;</script><p>oops</p>';
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText(invalid);
    await format.click();
    await expect(page.locator('.ads-message-error')).toBeVisible();
    await expect(editor(page)).toHaveText(invalid);
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText('<script>let n=3</script><p>{n}</p>');
    await format.click();
    await expect(editor(page)).toContainText('let n = 3;');
    await page.reload();
    await expect(editor(page)).toContainText('let n = 3;');
  });

  test('typing a slash in the editor does not activate the header search', async ({ page }) => {
    await open(page, 'playground/');
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type('path/to/file');
    await expect(editor(page)).toBeFocused();
    await expect(editor(page)).toContainText('path/to/file');
  });

  test('closing tags after self-closing Svelte components match the opening tag color', async ({ page }) => {
    await open(page, 'playground/?example=starter/focus');
    await expect(editor(page)).toContainText('<Divider />');
    for (const theme of ['light', 'dark'] as const) {
      await showAs(page, ['wide', theme]);
      for (const name of ['Card', 'ConfigProvider']) {
        const opening = editor(page).locator('.cm-line', { hasText: '<' + name }).locator('.hl-tag', { hasText: name });
        const closing = editor(page).locator('.cm-line', { hasText: '</' + name + '>' }).locator('.hl-tag', { hasText: name });
        const color = await opening.evaluate(el => getComputedStyle(el).color);
        expect(color).not.toBe(await editor(page).evaluate(el => getComputedStyle(el).color));
        await expect(closing).toHaveCSS('color', color);
      }
    }
  });

  test('file actions protect App, rename from a tab, update imports and keep the preview on reload', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'playground/');
    const tabs = page.locator('.pl-tabs');
    await expect(page.locator('.pl-code').getByRole('tablist').getByRole('button')).toHaveCount(0);
    const close = tabs.getByRole('button', { name: 'Delete nested.svelte' });
    expect(await close.evaluate((el: HTMLElement) => Math.min(el.offsetWidth, el.offsetHeight))).toBeGreaterThanOrEqual(24);
    const app = tabs.getByRole('tab', { name: 'App.svelte' });
    await app.click({ button: 'right' });
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Delete App.svelte' })).toHaveCount(0);
    await tabs.getByRole('tab', { name: 'nested.svelte' }).click({ button: 'right' });
    const menu = page.getByRole('menu');
    await expect(menu.getByRole('menuitem')).toHaveText(['Rename', 'Delete']);
    await menu.getByText('Rename').click();
    const dialog = page.getByRole('dialog');
    const name = dialog.getByRole('textbox');
    await expect(name).toBeFocused();
    await expect(name).toHaveValue('nested.svelte');
    for (const value of ['App.svelte', '../Test.svelte', 'my-component']) {
      await name.fill(value);
      await name.press('Enter');
      await expect(dialog.getByRole('alert')).toBeVisible();
    }
    await name.fill('Timer');
    await name.press('Enter');
    await expect(dialog).toBeHidden();
    await expect(app).toHaveAttribute('aria-selected', 'true');
    await expect(editor(page)).toContainText("import Nested from './Timer.svelte'");
    await page.reload();
    await expect(tabs.getByRole('tab')).toHaveText(['App.svelte', 'Timer.svelte', 'my-component.svelte']);
    await expect(frame(page).getByText('25:00')).toBeVisible();
    await tabs.getByRole('button', { name: 'Delete Timer.svelte' }).click();
    await expect(dialog).toContainText('Timer.svelte');
    await dialog.getByText('Cancel').click();
    await expect(tabs.getByText('Timer.svelte')).toBeVisible();
    await page.locator('.file-list').getByText('Timer.svelte').click({ button: 'right' });
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await dialog.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(tabs.getByText('Timer.svelte')).toHaveCount(0);
    await expect(editor(page)).toContainText('./Timer.svelte');
    await expect(page.locator('.pl-problem')).toContainText('Missing file: Timer.svelte');
  });

  test('file actions on a phone rename the active file, cancel and confirm deletion with X', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 750 });
    await open(page, 'playground/');
    const files = page.getByRole('tab', { name: 'Files' });
    await files.click();
    const tree = page.locator('.file-list');
    await tree.getByText('my-component.svelte').click();
    await files.click();
    await tree.getByRole('button', { name: 'Actions for my-component.svelte' }).click();
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('textbox').fill('Control.svelte');
    await dialog.getByText('Rename', { exact: true }).last().click();
    await expect(page.locator('.tools h1')).toHaveText('Control.svelte');
    const remove = tree.getByRole('button', { name: 'Delete Control.svelte' });
    expect(await remove.evaluate((el: HTMLElement) => Math.min(el.offsetWidth, el.offsetHeight))).toBeGreaterThanOrEqual(32);
    await remove.click();
    await expect(dialog).toContainText('Control.svelte');
    await page.keyboard.press('Escape');
    await expect(remove).toBeFocused();
    await remove.click();
    await dialog.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(remove).toHaveCount(0);
    await expect(page.locator('.tools h1')).toHaveText('App.svelte');
    await page.reload();
    await files.click();
    await expect(tree.locator('[aria-pressed]')).toHaveCount(2);
    await expect(tree.getByText('Control.svelte')).toHaveCount(0);
  });

  test('the Files pane keeps names on one line and leaves room for the delete button', async ({ page }) => {
    await page.setViewportSize({ width: 1141, height: 800 });
    await open(page, 'playground/');
    const tree = page.locator('.tree');
    const file = (name: string) => tree.getByRole('button', { name, exact: true });
    const starter = file('my-component.svelte');
    await expect(starter).toBeVisible();
    const lines = (item: Locator) => item.evaluate(button => {
      const text = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (text.nextNode()) {
        if (text.currentNode.textContent?.endsWith('.svelte')) {
          range.selectNodeContents(text.currentNode);
          return new Set(Array.from(range.getClientRects(), rect => rect.top)).size;
        }
      }
      return 0;
    });
    expect(await lines(starter)).toBe(1);
    expect(await tree.evaluate(el => el.clientWidth)).toBeGreaterThanOrEqual(218);
    await expect(starter.locator('.ads-typography-content')).toBeVisible();
    expect(await starter.locator('.ads-typography-content').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    const long = 'NotificationSettingsForDevelopmentEnvironments.svelte';
    await tree.getByRole('button', { name: 'New file' }).click();
    await page.getByRole('textbox', { name: 'File name' }).fill(long);
    await page.getByRole('button', { name: 'Create', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    const label = file(long).locator('.ads-typography-content');
    await label.hover();
    await expect(page.getByRole('tooltip').filter({ hasText: long })).toBeVisible();
    await page.mouse.move(0, 0);
    for (const width of [1440, 1024, 961, 320]) {
      await page.setViewportSize({ width, height: 800 });
      if (width === 320) await page.getByRole('tab', { name: 'Files' }).click();
      await expect(label).toBeVisible();
      expect(await lines(file(long))).toBe(1);
      await expect(tree.getByRole('button', { name: 'Delete ' + long })).toBeInViewport();
      expect(await tree.locator('.file-list').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });

  test('the Focus file names fit on one line on a tablet', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await open(page, 'playground/');
    const files = page.locator('.file-list button[aria-pressed]');
    await expect(files).toHaveCount(3);
    const heights = await files.evaluateAll(items => items.map(el => el.clientHeight));
    expect(new Set(heights).size).toBe(1);
    for (const width of [1024, 961]) {
      await page.setViewportSize({ width, height: 800 });
      // Leave room for a classic scrollbar at the last width before the mobile layout.
      if (width === 961) await page.locator('main.playground').evaluate(main => main.style.maxWidth = '946px');
      const tabs = page.locator('.pl-tabs');
      await expect(tabs.getByRole('tab')).toHaveCount(3);
      const lines = await tabs.getByRole('tab').evaluateAll(items => items.map(el => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getClientRects().length;
      }));
      expect(lines).toEqual([1, 1, 1]);
      const gaps = await tabs.evaluate(el => {
        const buttons = el.querySelectorAll('.file-remove');
        return Array.from(el.querySelectorAll('[role=tab].removable'), (tab, i) => {
          const range = document.createRange();
          range.selectNodeContents(tab);
          return Math.round(buttons[i].getBoundingClientRect().left - range.getBoundingClientRect().right);
        });
      });
      expect(gaps).toEqual([5, 5]);
      expect(await tabs.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  });

  test('the editor actions stay on one line across phone widths and the compact breakpoint', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'ru/playground/');
    await expect(editor(page)).toBeVisible();
    // A classic vertical scrollbar takes another 15 px out of a 320 px window.
    await page.locator('main.playground').evaluate(main => main.style.maxWidth = '305px');
    const row = page.locator('.playground .actions');
    await expect(row.getByRole('button')).toHaveCount(4);
    expect(await row.evaluate(node => node.clientHeight)).toBeLessThanOrEqual(32);
    const tabs = page.getByRole('tablist', { name: 'Песочница' }).getByRole('tab');
    await expect(tabs).toHaveText(['Файлы', 'Код', 'Результат', 'Консоль']);
    const strip = page.locator('.workspace .ads-tabs-scroller');
    await expect(strip).toBeInViewport();
    expect(await strip.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    for (const width of [366, 390, 441, 541, 600, 601]) {
      await page.setViewportSize({ width, height: 800 });
      await page.locator('main.playground').evaluate((main, w) => main.style.maxWidth = w - 15 + 'px', width);
      await expect.poll(() => row.evaluate(node => node.clientHeight), { message: `Toolbar at ${width}px` })
        .toBeLessThanOrEqual(32);
    }
  });

  test('creating a file with Enter returns control to the editor and the ZIP download', async ({ page }) => {
    await open(page, 'playground/');
    await page.getByRole('button', { name: 'New file' }).click();
    const name = page.getByLabel('File name');
    await name.fill('Greeting');
    await name.press('Enter');
    await expect(page.getByRole('tab', { name: 'Greeting.svelte' })).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download files as ZIP' }).click()
    ]);
    expect(download.suggestedFilename()).toBe('starter-focus.zip');
  });

  test('the result switches between light gray and charcoal with the preview theme', async ({ page }) => {
    await open(page, 'playground/?example=starter/focus');
    const preview = frame(page);
    await expect(preview.getByText('25:00')).toBeVisible();
    // A transparent frame can still paint an opaque canvas when its color scheme differs from its parent.
    const background = async () => {
      const png = await page.locator('.pl-stage iframe').screenshot({ animations: 'disabled' });
      return page.evaluate(async data => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const context = document.createElement('canvas').getContext('2d')!;
        context.drawImage(image, 0, 0);
        return Array.from(context.getImageData(12, 12, 1, 1).data);
      }, png.toString('base64'));
    };
    const gray = [242, 243, 245, 255];
    const charcoal = [36, 39, 45, 255];
    await expect.poll(background).toEqual(gray);
    await page.getByRole('button', { name: 'Toggle theme' }).first().click();
    await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect.poll(background).toEqual(charcoal);
    await page.getByRole('button', { name: 'Preview theme' }).click();
    await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect.poll(background).toEqual(gray);
  });

  test('the preview keeps device shortcuts, direction and theme on a solid background', async ({ page }) => {
    await open(page, 'playground/');
    const preview = frame(page);
    await expect(page.getByRole('button', { name: 'Dot grid' })).toHaveCount(0);
    const stage = page.locator('.pl-stage');
    const gray = 'rgb(242, 243, 245)';
    const charcoal = 'rgb(36, 39, 45)';
    await expect(stage).toHaveCSS('background-color', gray);
    await expect(stage).toHaveCSS('background-image', 'none');
    await expect(preview.getByText('Focus', { exact: true })).toBeVisible();
    await expect(preview.locator('body')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await page.getByRole('button', { name: 'Phone', exact: true }).click();
    await expect.poll(() => preview.locator('body').evaluate(() => innerWidth)).toBe(390);
    await expect(stage).toHaveCSS('background-color', charcoal);
    await expect(stage.locator('.device')).toHaveCSS('background-color', gray);
    await expect(stage.locator('.device')).toHaveCSS('border-top-left-radius', '38px');
    await page.getByRole('button', { name: 'Tablet', exact: true }).click();
    await expect.poll(() => preview.locator('body').evaluate(() => innerWidth)).toBe(768);
    await expect(stage).toHaveCSS('background-image', 'none');
    await page.getByRole('button', { name: 'LTR' }).click();
    await expect(preview.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.getByRole('button', { name: 'Preview theme' }).click();
    await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(stage).toHaveCSS('background-color', gray);
    await expect(stage.locator('.device')).toHaveCSS('background-color', charcoal);
    await page.getByRole('button', { name: 'Auto', exact: true }).click();
    await expect(stage).toHaveCSS('background-color', charcoal);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const splitter = page.getByRole('separator', { name: 'Editor width' });
    await splitter.press('ArrowRight');
    await expect(splitter).toHaveAttribute('aria-valuenow', '51');
  });

  test('the preview changes its real resolution, rotates and restores the scale on reload', async ({ page }) => {
    await open(page, 'playground/');
    const viewport = () => frame(page).locator('body').evaluate(() => [innerWidth, innerHeight]);
    const size = page.getByRole('combobox', { name: 'Preview resolution' });
    const scale = page.getByRole('combobox', { name: 'Preview scale' });
    const choose = async (box: Locator, label: string) => {
      await box.click();
      await page.getByRole('option', { name: label, exact: true }).click();
      await expect(box).toHaveText(label);
    };
    await expect(frame(page).getByText('Focus', { exact: true })).toBeVisible();
    for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1100, 800], [1440, 900]]) {
      await choose(size, `${width} × ${height}`);
      await expect.poll(viewport).toEqual([width, height]);
    }
    await choose(size, '390 × 844');
    await page.getByRole('button', { name: 'Rotate screen' }).click();
    await choose(scale, '75%');
    await page.reload();
    await expect(frame(page).getByText('Focus', { exact: true })).toBeVisible();
    await expect.poll(viewport).toEqual([844, 390]);
    await expect(scale).toHaveText('75%');
    await size.press('Enter');
    await page.getByRole('option', { name: 'Auto', exact: true }).click();
    await expect(scale).toBeDisabled();
    await expect.poll(viewport).toEqual(await page.locator('.pl-stage').evaluate(el => [el.clientWidth, el.clientHeight]));
  });

  test('resolution and zoom lists open inside the fullscreen preview @chromium', async ({ page }) => {
    await open(page, 'playground/');
    await expect(frame(page).getByText('Focus', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Expand preview' }).click();
    const preview = page.locator('.pl-preview:fullscreen');
    await preview.getByRole('combobox', { name: 'Preview resolution' }).click();
    await preview.getByRole('option', { name: '390 × 844' }).click();
    await preview.getByRole('combobox', { name: 'Preview scale' }).click();
    await preview.getByRole('option', { name: '50%', exact: true }).click();
    await preview.getByRole('button', { name: 'Exit full view' }).click();
    await expect(preview).toHaveCount(0);
    await expect(page.getByRole('combobox', { name: 'Preview scale' })).toHaveText('50%');
  });

  test('the editor uses site controls for the preview, auto-run and file dialog', async ({ page }) => {
    await open(page, 'playground/');
    await expect(page.locator('.controls .ads-select')).toHaveCount(2);
    await expect(page.locator('.actions .ads-checkbox')).toBeVisible();
    await page.getByRole('button', { name: 'New file' }).click();
    const dialog = page.getByRole('dialog', { name: 'New file' });
    const input = dialog.getByRole('textbox', { name: 'File name' });
    await expect(input).toBeFocused();
    await input.fill('my-panel.svelte');
    await expect(dialog).toContainText("import MyPanel from './my-panel.svelte';");
    await expect(dialog).toContainText('<MyPanel />');
    await input.fill('my-component.svelte');
    await input.press('Enter');
    await expect(dialog.getByRole('alert')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('tab')).toHaveCount(3);
  });

  test('a reload keeps the draft and preview, while another tab in the same browser starts clean', async ({ page, context }) => {
    await open(page, 'playground/?example=button/types');
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText('<p>Only this tab</p>');
    await expect(frame(page).getByText('Only this tab')).toBeVisible();
    await page.getByRole('button', { name: 'Phone', exact: true }).click();
    await page.reload();
    await expect(frame(page).getByText('Only this tab')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Phone', exact: true })).toHaveAttribute('aria-pressed', 'true');

    const other = await context.newPage();
    await open(other, 'playground/');
    await expect(frame(other).getByText('25:00')).toBeVisible();
    await expect(other.locator('.pl-tabs [role=tab]')).toHaveText(['App.svelte', 'nested.svelte', 'my-component.svelte']);
    await open(other, 'playground/?example=button/types');
    await expect(frame(other).locator('.ads-btn')).toHaveCount(5);
    await expect(other.getByRole('button', { name: 'Auto', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await other.close();

    await open(page, 'playground/');
    await expect(editor(page)).toHaveText('<p>Only this tab</p>');
    await expect(frame(page).getByText('Only this tab')).toBeVisible();
  });

  test('new files, logs, manual runs and session drafts are independent for each example', async ({ page }) => {
    await open(page, 'playground/?example=badge/basic');
    await expect(editor(page)).toBeVisible();
    await page.getByRole('button', { name: 'New file' }).click();
    await page.getByLabel('File name').fill('Greeting');
    await page.getByRole('button', { name: 'Create' }).click();
    const replace = async (code: string) => {
      await editor(page).click();
      await page.keyboard.press('ControlOrMeta+A');
      await page.keyboard.insertText(code);
    };
    await replace('<p>Local draft</p>');
    await page.getByRole('tab', { name: 'App.svelte' }).click();
    await page.getByLabel('Auto-run').uncheck();
    await replace('<script>import Greeting from "./Greeting.svelte"; console.log("hello")</script><Greeting />');
    await expect(frame(page).locator('.box').first()).toBeVisible();
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(frame(page).getByText('Local draft')).toBeVisible();
    await expect(page.getByRole('log')).toContainText('hello');
    await page.getByLabel('Auto-run').check();
    await open(page, 'playground/');
    await expect(frame(page).getByText('Local draft')).toBeVisible();
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await open(page, 'playground/?example=badge/basic');
    await expect(frame(page).getByText('Local draft')).toBeVisible();
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Reset' }).click();
    await page.reload();
    await expect(frame(page).locator('.box').first()).toBeVisible();
    await expect(page.getByRole('tab')).toHaveCount(1);
  });

  test('opens the example of the address and runs it in its frame', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(page.locator('.tools h1')).toHaveText('App.svelte');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await expect(editor(page)).toContainText('<Button type="primary">Primary</Button>');
    await expect(page.locator('main .crumbs')).toHaveCount(0);
    await expect(page.locator('.tools').getByRole('link', { name: 'Button' })).toHaveAttribute('href', /components\/button\/#example-types$/);
  });

  test('the widget examples show the full server capacity on a phone @chromium', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, 'playground/?example=starter/stack');
    await page.getByRole('tab', { name: 'Result', exact: true }).click();
    const preview = frame(page);
    await preview.getByRole('radio', { name: 'Turbo' }).check();
    const title = preview.locator('.ads-card-meta-title');
    await expect(title).toContainText('16 GB RAM');
    expect(await title.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  });

  test('the widget examples share state between the two local components', async ({ page }) => {
    await open(page, 'playground/?example=starter/pulse');
    await expect(editor(page)).toContainText("import Nested from './nested.svelte'");
    await expect(editor(page)).toContainText("import MyComponent from './my-component.svelte'");
    await page.getByRole('tab', { name: 'nested.svelte' }).click();
    await expect(editor(page)).toContainText("from 'svelte-ant-design'");
    const result = frame(page);
    await result.getByRole('switch', { name: 'Public access' }).click();
    await expect(result.locator('.ads-card .ads-badge')).toContainText('Offline');
    await expect(result.locator('.ads-card-meta')).toContainText('Stopped');
    await open(page, 'playground/?example=starter/stack');
    await result.getByRole('radio', { name: 'Turbo' }).check();
    await expect(result.locator('.ads-card-meta')).toContainText('8 vCPU · 16 GB RAM');
    await open(page, 'playground/?example=starter/focus');
    await result.getByRole('button', { name: 'Start' }).click();
    await expect(result.locator('.ads-typography')).toContainText('24:');
    await result.getByRole('button', { name: 'Reset timer' }).click();
    await expect(result.locator('.ads-typography')).toHaveText('25:00');
    await open(page, 'playground/?example=starter/pulse');
    await expect(page.getByRole('tab', { name: 'nested.svelte' })).toHaveAttribute('aria-selected', 'true');
  });

  test('the editor explains a mistaken named import without overwriting it', async ({ page }) => {
    await open(page, 'playground/?example=starter/stack');
    await page.getByRole('button', { name: 'New file' }).click();
    await page.getByLabel('File name').fill('Test');
    await expect(page.getByRole('dialog')).toContainText("import Test from './Test.svelte';");
    await page.getByRole('button', { name: 'Create' }).click();
    await page.getByRole('tab', { name: 'App.svelte' }).click();
    const replace = async (code: string) => {
      await editor(page).click();
      await page.keyboard.press('ControlOrMeta+A');
      await page.keyboard.insertText(code);
    };
    await replace('<script lang="ts">import { Test } from "./Test.svelte"</script><Test />');
    await expect(page.locator('.pl-problem')).toContainText("import Test from './Test.svelte';");
    await expect(editor(page)).toContainText('import { Test }');
    await replace('<script lang="ts">import Test from "./Test.svelte"</script><Test />');
    await expect(frame(page).getByText('Test', { exact: true })).toBeVisible();
    await open(page, 'playground/?example=button/types');
    await expect(page.getByRole('tab')).toHaveCount(1);
    await open(page, 'playground/?example=starter/stack');
    await expect(frame(page).getByText('Test', { exact: true })).toBeVisible();
  });

  test('storage errors replace the saved check mark', async ({ page }) => {
    await page.addInitScript(() => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith('ads:playground:')) throw new Error('Storage disabled');
        write.call(this, key, value);
      };
    });
    await open(page, 'playground/');
    await expect(page.locator('.tools').getByRole('status')).toHaveText(/Session storage unavailable/);
    await expect(page.locator('.tools').getByRole('status')).toBeVisible();
  });

  test('"/" typed in the editor stays in the code: it does not take the focus to the search of the header', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+End');
    await page.keyboard.press('Enter');
    await page.keyboard.type('a/b');
    await expect(editor(page)).toBeFocused();
    await expect(editor(page)).toContainText('a/b');
    await expect(page.getByRole('searchbox').first()).toHaveValue('');
  });

  test('without an address it opens Focus on first visit, and an unknown example offers a way out', async ({ page }) => {
    await open(page, 'playground/');
    await expect(page.getByRole('tab')).toHaveText(['App.svelte', 'nested.svelte', 'my-component.svelte']);
    await expect(frame(page).getByText('25:00')).toBeVisible();
    await expect(page.locator('.tools h1')).toHaveText('App.svelte');
    await expect(page.locator('.tools a')).toHaveCount(0);
    await expect(page.locator('.tools').getByRole('status')).toHaveAccessibleName('Saved in this tab');
    await expect(frame(page).getByText('Focus', { exact: true })).toBeVisible();
    await open(page, 'playground/?example=button/nothing');
    await expect(page.getByRole('alert')).toContainText('There is no such example');
    await expect(page.getByRole('alert').getByRole('link', { name: 'Components overview' })).toBeVisible();
    await expect(page.locator('.pl-preview iframe')).toHaveCount(0);
  });

  test('an edit runs at once; a compile error shows its place and the frame keeps the last example; Reset brings the code back', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    const reset = page.locator('.playground .actions').getByRole('button', { name: 'Reset' });
    await expect(reset).toBeDisabled();
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+End');
    // insertText: typed characters would meet the closing tags the editor adds by itself.
    await page.keyboard.insertText('\n<Button danger>Edited</Button>');
    await expect(frame(page).getByRole('button', { name: 'Edited' })).toBeVisible();
    await expect(reset).toBeEnabled();

    await page.keyboard.insertText('\n<Button');
    await expect(page.locator('.pl-problem')).toHaveText(/^Compile error \(App\.svelte:\d+:\d+\): /);
    await expect(frame(page).getByRole('button', { name: 'Edited' })).toBeVisible();

    await reset.click();
    await page.getByRole('dialog').getByRole('button', { name: 'Reset' }).click();
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await expect(frame(page).getByRole('button', { name: 'Edited' })).toHaveCount(0);
    await expect(page.locator('.pl-problem')).toBeHidden();
    await expect(editor(page)).not.toContainText('Edited');
    await expect(reset).toBeDisabled();
  });

  test('an edit of the styles is drawn at once, a rule that is gone is gone, and Reset brings the styles back', async ({ page }) => {
    await open(page, 'playground/?example=badge/basic');
    const box = frame(page).locator('.box').first();
    await expect(box).toHaveCSS('width', '40px');
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText('<p class="mine">Text</p>\n<style>\n  .mine { width: 91px; }\n  :global(body) { padding-top: 7px; }\n</style>');
    const mine = frame(page).locator('.mine');
    await expect(mine).toHaveCSS('width', '91px');
    await expect(frame(page).locator('body')).toHaveCSS('padding-top', '7px');

    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText('<p class="mine">Text</p>\n<style>\n  .mine { width: 92px; }\n</style>');
    await expect(mine).toHaveCSS('width', '92px');
    await expect(frame(page).locator('body')).toHaveCSS('padding-top', '0px');

    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Reset' }).click();
    await expect(box).toHaveCSS('width', '40px');
  });

  test('an error while the example runs is shown under the editor', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+End');
    await page.keyboard.insertText("\n{(() => { throw new Error('boom'); })()}");
    await expect(page.locator('.pl-problem')).toHaveText(/^Error in the example: .*boom/);
  });

  test('an example with a part has a tab per file, and an edit of the part runs too', async ({ page }) => {
    await open(page, 'playground/?example=icon/component');
    const tabs = page.getByRole('tablist', { name: 'Files of the example' }).getByRole('tab');
    await expect(tabs).toHaveText(['App.svelte', 'panda-svg.part.svelte']);
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
    await expect(frame(page).locator('.ads-icon svg')).toHaveCount(3);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(editor(page)).toContainText('<svg');
    await editor(page).click();
    await page.keyboard.press('ControlOrMeta+End');
    await page.keyboard.insertText('\n<b class="added">part</b>');
    await expect(frame(page).locator('b.added')).toHaveCount(3);
  });

  test('the frame follows the theme of the site', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    const theme = await page.locator('html').getAttribute('data-theme');
    await expect(frame(page).locator('html')).toHaveAttribute('data-theme', theme!);
    await page.getByRole('button', { name: 'Toggle theme' }).first().click();
    await expect(frame(page).locator('html')).not.toHaveAttribute('data-theme', theme!);
  });

  test('Tab leaves the editor: the keyboard is never trapped in it, and the focus frames the whole code block', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await editor(page).click();
    await expect(editor(page)).toBeFocused();
    // The focus frames the whole code block, the tabs and the messages included.
    const block = page.locator('.pl-code');
    await expect(block).not.toHaveCSS('box-shadow', 'none');
    const before = await editor(page).evaluate((element) => element.textContent);
    await page.keyboard.press('Tab');
    await expect(editor(page)).not.toBeFocused();
    // Nothing was typed into the code.
    expect(await editor(page).evaluate((element) => element.textContent)).toBe(before);
    await expect(block).toHaveCSS('box-shadow', 'none');
  });

  test('hovering a property of a component shows its type, its default and its description, with a link to its page', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    const attribute = page.locator('.pl-editor .cm-line', { hasText: '<Button type="dashed">' }).getByText('type', { exact: true });
    await attribute.hover();
    const tip = page.locator('.cm-tooltip-hover .pl-tip');
    await expect(tip.locator('.pl-tip-name')).toHaveText('type');
    await expect(tip.locator('.pl-tip-type')).toHaveText("'primary' | 'default' | 'dashed' | 'text' | 'link'");
    await expect(tip).toContainText('A short name for a pair of color and variant.');
    await expect(tip.locator('.pl-tip-default')).toHaveText("Default: 'default'");
    await expect(tip.getByRole('link', { name: 'Button on its page' })).toHaveAttribute('href', /components\/button\/#api$/);
  });

  test('hovering a component names it and how many properties it has; plain HTML gets no tip', async ({ page }) => {
    await open(page, 'playground/?example=select/basic');
    await expect(frame(page).locator('.ads-select')).toHaveCount(1);
    await page.locator('.pl-editor .cm-line', { hasText: /^<Select$/ }).getByText('Select', { exact: true }).hover();
    const tip = page.locator('.cm-tooltip-hover .pl-tip');
    await expect(tip.locator('.pl-tip-name')).toHaveText('Select');
    await expect(tip).toContainText(/Properties: \d+/);
    await page.mouse.move(0, 0);
    await expect(tip).toHaveCount(0);
    await page.locator('.pl-editor .cm-line', { hasText: '<span role="status">' }).getByText('span', { exact: true }).first().hover();
    await page.waitForTimeout(600);
    await expect(page.locator('.cm-tooltip-hover')).toHaveCount(0);
  });

  test('the keyboard shows the tip at the cursor with Ctrl+Shift+Space, and Escape hides it', async ({ page }) => {
    await open(page, 'playground/?example=select/basic');
    await expect(frame(page).locator('.ads-select')).toHaveCount(1);
    // A click in the name puts the cursor there; the pointer then leaves, so the tip is the keyboard's, not the hover's.
    await page.locator('.pl-editor .cm-line', { hasText: 'placeholder=' }).getByText('placeholder', { exact: true }).click();
    await page.mouse.move(0, 0);
    await page.keyboard.press('Control+Shift+Space');
    const tip = page.locator('.cm-tooltip .pl-tip');
    await expect(tip.locator('.pl-tip-name')).toHaveText('placeholder');
    await page.keyboard.press('Escape');
    await expect(tip).toHaveCount(0);
    await expect(editor(page)).toBeFocused();
  });

  test('the properties of a component complete in its tag, those already set left out, with their types', async ({ page }) => {
    await open(page, 'playground/?example=select/basic');
    await expect(frame(page).locator('.ads-select')).toHaveCount(1);
    await page.locator('.pl-editor .cm-line', { hasText: 'aria-label="City"' }).click();
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await page.keyboard.type('mo');
    const list = page.locator('.cm-tooltip-autocomplete');
    const first = list.getByRole('option').first();
    await expect(first).toContainText('mode');
    await expect(first).toContainText("'multiple' | 'tags' | 'default'");
    // CodeMirror takes Enter as a new line in the first moments of a list, so a fast typist does not accept by mistake.
    await page.waitForTimeout(150);
    await page.keyboard.press('Enter');
    await expect(page.locator('.pl-editor .cm-activeLine')).toHaveText('  mode');
    // Ctrl+Space lists all of them in an empty place of the tag; a property set already is not offered again.
    await page.keyboard.press('Enter');
    await page.keyboard.press('Control+Space');
    await expect(list.getByRole('option').first()).toBeVisible();
    const labels = await list.locator('.cm-completionLabel').allTextContents();
    // The properties of Select come first, before the attributes of HTML.
    const own = labels.slice(0, labels.indexOf('accesskey') === -1 ? labels.length : labels.indexOf('accesskey'));
    expect(own).toContain('showSearch');
    expect(own).toContain('allowClear');
    expect(own).not.toContain('aria-busy');
    // Set in the example already (and mode just now): not offered again.
    for (const set of ['options', 'placeholder', 'mode']) expect(labels).not.toContain(set);
  });

  test('the list of a component tag has its properties in a section, then the attributes of HTML in one of their own', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await page.locator('.pl-editor .cm-line', { hasText: '<Button>Default</Button>' }).click();
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await page.keyboard.insertText('<Button ');
    await page.keyboard.press('Control+Space');
    const list = page.locator('.cm-tooltip-autocomplete');
    await expect(list.locator('completion-section')).toHaveText(['Properties of Button', 'HTML attributes']);
    const labels = await list.locator('.cm-completionLabel').allTextContents();
    const html = labels.indexOf('accesskey');
    expect(html).toBeGreaterThan(0);
    // Every property of Button comes before the first attribute of HTML.
    for (const name of ['danger', 'size', 'type', 'loading']) expect(labels.indexOf(name), name).toBeLessThan(html);
    // An attribute that is a property too is listed once, as the property.
    expect(labels.filter((label) => label === 'disabled')).toHaveLength(1);
  });

  test('a property with a set of values offers them after = and inside the quotes, and Tab puts the value in', async ({ page }) => {
    await open(page, 'playground/?example=button/types');
    await expect(frame(page).locator('.ads-btn')).toHaveCount(5);
    await page.locator('.pl-editor .cm-line', { hasText: '<Button>Default</Button>' }).click();
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await page.keyboard.insertText('<Button size');
    const list = page.locator('.cm-tooltip-autocomplete');
    // Right after =: the values in the order of the type, written whole with their quotes.
    await page.keyboard.type('=');
    await expect(list.locator('.cm-completionLabel')).toHaveText(['large', 'medium', 'middle', 'small']);
    await page.keyboard.press('Tab');
    await expect(page.locator('.pl-editor .cm-activeLine')).toHaveText('<Button size="large"');
    // Inside the quotes: typing narrows the list; Tab replaces what was typed.
    await page.keyboard.press('ArrowLeft');
    for (let i = 0; i < 'large'.length; i++) await page.keyboard.press('Backspace');
    await page.keyboard.type('sm');
    await expect(list.locator('.cm-completionLabel')).toHaveText(['small']);
    await page.keyboard.press('Tab');
    await expect(page.locator('.pl-editor .cm-activeLine')).toHaveText('<Button size="small"');
    // A boolean: true and false, true first, in braces.
    await page.keyboard.press('End');
    await page.keyboard.type(' danger=');
    await expect(list.locator('.cm-completionLabel')).toHaveText(['true', 'false']);
    await page.keyboard.press('Enter');
    await expect(page.locator('.pl-editor .cm-activeLine')).toHaveText('<Button size="small" danger={true}');
    // With no list open, Tab still leaves the editor.
    await page.keyboard.press('Escape');
    await page.keyboard.press('Tab');
    await expect(editor(page)).not.toBeFocused();
  });

  test('every example of a component page links to its playground', async ({ page }) => {
    await open(page, 'components/button/');
    // The name says the link opens a new tab.
    const links = page.locator('section.demo').getByRole('link', { name: 'Edit in the playground (opens in a new tab)' });
    await expect(links).toHaveCount(demos.length);
    for (let i = 0; i < demos.length; i++) {
      await expect(links.nth(i)).toHaveAttribute('href', new RegExp(`/playground/\\?example=button/${demos[i].slug}$`));
      await expect(links.nth(i)).toHaveAttribute('target', '_blank');
      await expect(links.nth(i)).toHaveAttribute('rel', 'noopener');
    }
    // A new tab: the page of the component stays where it was.
    const [tab] = await Promise.all([page.context().waitForEvent('page'), links.nth(1).click()]);
    await expect(tab).toHaveURL(new RegExp(`/playground/\\?example=button/${demos[1].slug}$`));
    await expect(frame(tab).locator('.ads-btn').first()).toBeVisible();
    await expect(page).toHaveURL(/components\/button\/$/);
  });

  test('every example of the site runs in the frame of the playground', async ({ page }) => {
    // One frame, every example sent to it in turn: a module the build of the playground left out would fail here.
    test.slow();
    const examples = new URL('../src/docs/examples/', import.meta.url);
    const { compile } = await import('svelte/compiler');
    const { compileFiles } = await import('../src/docs/playground/compile-files.ts');
    await open(page, 'playground/frame.html');
    const failed: string[] = [];
    let count = 0;
    for (const component of readdirSync(examples)) {
      for (const file of readdirSync(new URL(`${component}/`, examples)).filter((name) => /^\d+-[\w-]+\.svelte$/.test(name))) {
        const source = readFileSync(new URL(`${component}/${file}`, examples), 'utf8');
        const files: Record<string, string> = { 'App.svelte': source };
        for (const [, part] of source.matchAll(/from '\.\/([\w.-]+\.part\.svelte)'/g)) files[part] = readFileSync(new URL(`${component}/${part}`, examples), 'utf8');
        const result = compileFiles(compile, { id: ++count, files });
        if (!result.ok) {
          failed.push(`${component}/${file}: ${result.message}`);
          continue;
        }
        const answer = await page.evaluate(
          ({ app, parts, id }) =>
            new Promise<{ type: string; message?: string }>((resolve) => {
              const listen = (event: MessageEvent) => {
                if (event.data?.type === 'playground:ok' || event.data?.type === 'playground:error') {
                  removeEventListener('message', listen);
                  resolve(event.data);
                }
              };
              addEventListener('message', listen);
              postMessage({ type: 'playground:run', app, parts, id }, location.origin);
            }),
          { app: result.app, parts: result.parts, id: count }
        );
        if (answer.type !== 'playground:ok') failed.push(`${component}/${file}: ${answer.message}`);
      }
    }
    expect(count).toBeGreaterThan(400);
    expect(failed).toEqual([]);
  });
});
