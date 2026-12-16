// The steps of the scenarios of Badge (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The example at rest was looked at in all ten views
// (blocks.md), so most scenarios run in the two that differ most.
const TWO = ['320-dark', '1440-light'];
const ALL = undefined;

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}`);
const live = (section) => section.locator('.demo-pre');
/** What a screen reader gets from each badge, and its tooltip. */
const spoken = (section) => live(section).locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector('.ads-badge-spoken')?.textContent ?? null));
const tooltips = (section) => live(section).locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector('.ads-badge-indicator')?.getAttribute('title') ?? null));
const shown = (section) => live(section).locator('.ads-badge-indicator').allTextContents();

const look = (block, views = TWO) => ({ block, views, run: async () => {} });
const theme = (block) => ({
  block,
  views: TWO,
  run: ({ page, view }) => page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark')
});
const rtl = (block) => ({ block, views: TWO, run: ({ section }) => live(section).evaluate((element) => element.setAttribute('dir', 'rtl')) });
const forced = (block) => ({ block, views: TWO, run: ({ page }) => page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' }) });
const zoom = (block) => ({
  block,
  views: TWO,
  run: async ({ page, view }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  }
});
const inPlayground = (values) => ({ manual: `${values}, typed into the playground of the site and looked at in a window of 320 and of 1100 px` });

export default {
  'basic-1': look('basic'),
  'basic-2': { block: 'basic', views: TWO, run: async ({ section }) => {
    same(await spoken(section), ['5', null, '0', null]);
    same(await tooltips(section), ['5', null, '0', null]);
  } },
  'standalone-1': look('standalone'),
  'standalone-2': { block: 'standalone', views: TWO, run: async ({ section }) => {
    await section.getByRole('switch').click();
    same(await shown(section), ['25', '4', '0']);
  } },
  'overflow-1': look('overflow'),
  'overflow-2': { block: 'overflow', views: TWO, run: async ({ section }) => {
    same(await spoken(section), ['99', '100', '99', '1000']);
    same(await tooltips(section), ['99', '100', '99', '1000']);
    same(await shown(section), ['99', '99+', '10+', '999+']);
  } },
  'dot-1': look('dot'),
  'dot-2': { block: 'dot', views: TWO, run: async ({ section }) => same(await spoken(section), ['New notifications', null, null]) },
  'dynamic-1': { block: 'dynamic', views: ALL, run: async ({ section }) => {
    await section.getByRole('button', { name: 'More' }).click();
    await section.getByRole('button', { name: 'More' }).click();
    same(await shown(section), ['7', '']);
  } },
  'dynamic-2': { block: 'dynamic', views: ALL, run: async ({ section }) => {
    for (let i = 0; i < 7; i++) await section.getByRole('button', { name: 'Less' }).click();
    same(await shown(section), ['']);
  } },
  'dynamic-3': { block: 'dynamic', views: TWO, run: async ({ section }) => {
    await section.getByRole('button', { name: 'Random' }).click();
    const before = await shown(section);
    must(Number(before[0]) < 100, `the number is ${before[0]}`);
    await section.getByRole('switch').click();
    must((await live(section).locator('.ads-badge-dot').count()) === 0, 'the dot stays');
    await section.getByRole('switch').click();
    must((await live(section).locator('.ads-badge-dot').count()) === 1, 'the dot does not come back');
    same(await shown(section), before);
  } },
  'dynamic-4': { block: 'dynamic', views: TWO, run: async ({ section }) => {
    await section.getByRole('button', { name: 'More' }).evaluate((button) => { for (let i = 0; i < 15; i++) button.click(); });
    await section.page().waitForTimeout(100);
    same(await shown(section), ['20', '']);
  } },
  'dynamic-5': { block: 'dynamic', views: TWO, run: async ({ page, section, focus }) => {
    await focus(section.getByRole('button', { name: 'More' }));
    await page.keyboard.press('Enter');
    await focus(section.getByRole('switch'));
    await page.keyboard.press('Space');
    same(await shown(section), ['6']);
  } },
  'dynamic-6': { block: 'dynamic', views: TWO, run: async ({ page, section }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const less = section.getByRole('button', { name: 'Less' });
    for (let i = 0; i < 5; i++) await less.evaluate((button) => button.click());
    await page.waitForTimeout(80);
    await section.getByRole('button', { name: 'More' }).evaluate((button) => button.click());
    await page.waitForTimeout(700);
    same(await shown(section), ['1', '']);
    const look = await live(section).locator('.ads-badge-number').evaluate((mark) => [getComputedStyle(mark).opacity, mark.getBoundingClientRect().width]);
    same(look, ['1', 20]);
  } },
  'dynamic-7': forced('dynamic'),
  'link-1': { block: 'link', views: TWO, run: async ({ section }) => {
    must(await section.getByRole('link', { name: 'Inbox 5 unread messages', exact: true }).isVisible(), 'the first name');
    must(await section.getByRole('link', { name: 'Archive 5', exact: true }).isVisible(), 'the second name');
    same(await tooltips(section), ['5 unread messages', null, '5']);
  } },
  'link-2': { block: 'link', views: ALL, run: async ({ section }) => {
    const button = section.getByRole('button', { name: 'Read all' });
    const before = await button.boundingBox();
    await button.click();
    same(await button.boundingBox(), before);
    same(await shown(section), ['5', '5']);
  } },
  'link-3': { block: 'link', views: TWO, run: async ({ page, section, focus }) => {
    await focus(section.getByRole('link', { name: /Inbox/ }));
    await page.keyboard.press('Tab');
    must(await section.getByRole('link', { name: /Archive/ }).evaluate((link) => link === document.activeElement), 'Tab skips the link');
  } },
  'link-4': { block: 'link', views: TWO, run: async ({ page, section, focus }) => {
    const button = section.getByRole('button', { name: 'Read all' });
    await focus(button);
    await page.keyboard.press('Space');
    same(await shown(section), ['5', '5']);
    must(await button.evaluate((element) => element === document.activeElement), 'the focus is lost');
  } },
  'link-5': forced('link'),
  'link-6': zoom('link'),
  'offset-1': look('offset'),
  'offset-2': { block: 'offset', views: TWO, run: async ({ section }) => {
    const away = await live(section).locator('.ads-badge').nth(1).evaluate((badge) => {
      const center = (element) => { const r = element.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
      const [a, b] = [center(badge), center(badge.querySelector('.ads-badge-indicator'))];
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    });
    must(away < 1, `the center is ${away} px away`);
  } },
  'size-1': look('size'),
  'size-2': { block: 'size', views: TWO, run: async ({ section }) => {
    const heights = (selector) => live(section).locator(selector).evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height)));
    same(await heights('.ads-badge-indicator'), [20, 20, 20, 14, 14, 14]);
    same(await heights('.ads-badge'), [40, 40, 40, 40, 40, 40]);
  } },
  'status-1': look('status'),
  'status-2': { block: 'status', views: TWO, run: async ({ section }) => {
    const names = ['success', 'processing', 'default', 'error', 'warning'];
    same(await spoken(section), [null, null, null, null, null, ...names, null, null, null, null, null]);
  } },
  'colorful-1': look('colorful'),
  'colorful-2': { block: 'colorful', views: TWO, run: async ({ section, view }) => {
    // The last two have a color of their own.
    const ratios = await live(section).locator('.ads-badge-number').evaluateAll((all) => {
      const light = (color) => {
        const [r, g, b] = color.match(/[\d.]+/g).map(Number).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return all.map((one) => {
        const style = getComputedStyle(one);
        const [a, b] = [light(style.color), light(style.backgroundColor)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      });
    });
    const least = Math.min(...ratios);
    must(least >= (view.theme === 'dark' ? 4.5 : 3), `the least contrast is ${least.toFixed(2)}`);
  } },
  'ribbon-1': look('ribbon'),
  'ribbon-2': { block: 'ribbon', views: TWO, run: async ({ section }) => {
    const wider = await live(section).locator('.ads-badge-ribbon').evaluateAll((all) =>
      all.filter((one) => one.querySelector('.ads-badge-ribbon-strip').getBoundingClientRect().width > one.getBoundingClientRect().width + 0.5).length);
    same(wider, 0);
  } },
  'semantic-1': look('semantic'),
  'semantic-2': { block: 'semantic', views: TWO, run: async ({ section }) => {
    must((await live(section).locator('.ads-badge-indicator.square').count()) === 1, 'the class of the indicator');
    const style = await live(section).locator('.ads-badge-ribbon-content').evaluate((one) => [getComputedStyle(one).color, getComputedStyle(one).fontWeight]);
    same(style, ['rgb(29, 57, 196)', '600']);
  } },
  'basic-3': theme('basic'),
  'standalone-3': theme('standalone'),
  'overflow-3': theme('overflow'),
  'dot-3': theme('dot'),
  'offset-3': theme('offset'),
  'size-3': theme('size'),
  'status-3': theme('status'),
  'colorful-3': theme('colorful'),
  'ribbon-3': theme('ribbon'),
  'semantic-3': theme('semantic'),
  'basic-4': rtl('basic'),
  'basic-5': forced('basic'),
  'basic-6': zoom('basic'),
  'standalone-4': rtl('standalone'),
  'standalone-5': forced('standalone'),
  'standalone-6': zoom('standalone'),
  'overflow-4': rtl('overflow'),
  'overflow-5': forced('overflow'),
  'overflow-6': zoom('overflow'),
  'dot-4': rtl('dot'),
  'dot-5': forced('dot'),
  'dot-6': zoom('dot'),
  'offset-4': rtl('offset'),
  'offset-5': forced('offset'),
  'offset-6': zoom('offset'),
  'size-4': rtl('size'),
  'size-5': forced('size'),
  'size-6': zoom('size'),
  'status-4': rtl('status'),
  'status-5': forced('status'),
  'status-6': zoom('status'),
  'colorful-4': rtl('colorful'),
  'colorful-5': forced('colorful'),
  'colorful-6': zoom('colorful'),
  'ribbon-4': rtl('ribbon'),
  'ribbon-5': forced('ribbon'),
  'ribbon-6': zoom('ribbon'),
  'semantic-4': rtl('semantic'),
  'semantic-5': forced('semantic'),
  'semantic-6': zoom('semantic'),
  'v-count': inPlayground('count is -5, 1e21, 1.5, NaN, "007", " "; overflowCount is 0 and -1'),
  'v-text': inPlayground('A long text of a status, one of 80 letters without a space, emoji; a long word as count'),
  'v-empty': inPlayground('Empty strings in count, text and title, spaces in text, a ribbon with no text and one of spaces'),
  'v-live': inPlayground('Change every property in turn, every 100 ms, for three seconds'),
  'v-color': inPlayground('color is "nope", "", "transparent", "currentColor", "var(--ads-color-primary)"'),
  'v-ribbon': inPlayground('A ribbon with emoji, with Arabic, on a card of 60 px, with no card, on both sides at once'),
  'v-nested': inPlayground('A badge in a badge, on a disabled button, in an inline text of two lines, 200 badges'),
  'v-ribbon-start': inPlayground('A long text with placement="start", in both directions'),
  'v-ribbon-color': inPlayground('A preset with styles.content.color, a CSS color with styles.indicator.top, transparent'),
  'v-ribbon-snippet': inPlayground('text is a snippet: an icon with a short text, and with one too long'),
  'v-ribbon-side': inPlayground('A button turns the side and the text, once and twenty times more'),
  'v-ribbon-children': inPlayground('Over a picture, over a card that is a link, over a card with a button')
};
