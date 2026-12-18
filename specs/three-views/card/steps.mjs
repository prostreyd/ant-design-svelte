// The steps of the scenarios of Card (cases.md), run by `npm run three-views:cases`. A step that finds something else than
// the scenario expects throws, and the report names it.
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];
const MOUSE = ['1100-dark', '1440-light'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
const live = (section) => section.locator('.demo-pre');
const pause = (section, time = 300) => section.page().waitForTimeout(time);
const count = (section, selector) => section.locator(selector).count();
const part = (section, name) => section.locator(`.ads-card-${name}`);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const css = (locator, name) => locator.evaluate((one, property) => getComputedStyle(one)[property], name);
const tabs = (section) => section.getByRole('tab');
const chosen = (section) => section.locator('[role="tab"][aria-selected="true"]').evaluateAll((all) => all.map((one) => one.textContent.trim()));

/** What must hold for every card at any moment. */
const sound = async (section) => {
  const faults = await section.locator('.ads-card').evaluateAll((all) => all.flatMap((root) => {
    const out = [];
    const r = root.getBoundingClientRect();
    if (!r.width) return out;
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    const parent = root.parentElement.getBoundingClientRect();
    if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the card is past its container');
    for (const name of ['header', 'cover', 'body', 'actions']) {
      const own = [...root.children].find((one) => one.classList.contains(`ads-card-${name}`));
      if (!own) continue;
      const p = own.getBoundingClientRect();
      if (p.left < r.left - 0.5 || p.right > r.right + 0.5 || p.top < r.top - 0.5) out.push(`${name} is past the card`);
    }
    const title = root.querySelector(':scope > .ads-card-header .ads-card-title');
    const extra = root.querySelector(':scope > .ads-card-header .ads-card-extra');
    if (title && extra) {
      const [a, b] = [title.getBoundingClientRect(), extra.getBoundingClientRect()];
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5) out.push('the title and the corner overlap');
      if (extra.scrollWidth > extra.clientWidth + 1) out.push('the corner is past its box');
    }
    const body = [...root.children].find((one) => one.classList.contains('ads-card-body'));
    const tab = root.querySelector(':scope > .ads-card-header [role="tab"][aria-selected="true"]');
    if (tab && body && (tab.getAttribute('aria-controls') !== body.id || body.getAttribute('aria-labelledby') !== tab.id)) out.push('the tab and the body do not name each other');
    return out;
  }));
  same(faults, []);
};

const look = (block, run = async () => {}, views = TWO) => ({ block, views, run: async (context) => { await run(context); await pause(context.section); await sound(live(context.section)); } });

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, Card, CardGrid, CardMeta } from 'svelte-ant-design';
  const tabList = [{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }, { key: 'c', label: 'Three' }];
  const LONG = 'A very long text that does not fit in a card of a phone and goes on and on and on';
  const WORD = 'Averyverylongwordwithnoplacetobreakitinsidewhichiswiderthananycardofaphone';
${script}</script>

<div class="list">
${markup}
</div>

{#snippet picture()}
  <svg viewBox="0 0 300 100" role="img" aria-label="Teal"><rect width="300" height="100" fill="teal" /></svg>
{/snippet}
{#snippet button(index: number)}
  <Button type="text" block>Act {index}</Button>
{/snippet}

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; box-sizing: border-box; width: 100%; max-width: 480px; padding: 8px; }
</style>`;
const value = (markup, script, run = async () => {}, views = VALUES) => ({ code: svelte(markup, script), views, run: async (context) => { await run(context); await pause(context.section); await sound(context.section); } });
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <Button onclick={() => (on = !on)}>turn</Button>';
const press = async (section, times = 1) => {
  await section.getByRole('button', { name: 'turn' }).evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section, 150);
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });

const EXAMPLES = {
  basic: ['title (api)', 'extra (api)', 'size (api)', 'children (api)'],
  simple: ['children (api)'],
  variant: ['variant (api)'],
  cover: ['cover (api)', 'title (meta)', 'description (meta)'],
  meta: ['actions (api)', 'avatar (meta)'],
  actions: ['actions (api)'],
  hoverable: ['hoverable (api)'],
  columns: ['actions (api)'],
  loading: ['loading (api)'],
  cells: ['hoverable (grid)', 'children (grid)'],
  inner: ['type (api)'],
  tabs: ['tabList (api)', 'activeTabKey (api)'],
  'tab-props': ['tabProps (api)', 'tabBarExtraContent (api)'],
  long: ['title (api)', 'extra (api)'],
  semantic: ['classNames (api)', 'styles (api)', 'classNames (meta)', 'styles (meta)']
};
const HOLDS = {
  basic: ['a header of 56 and of 38 px, the link at its end', async (demo) => same(await part(demo, 'header').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height))), [56, 38])],
  simple: ['only a body', async (demo) => same([await part(demo, 'header').count(), await part(demo, 'body').count()], [0, 1])],
  variant: ['no border, a shadow', async (demo) => { same(await css(demo.locator('.ads-card'), 'borderTopWidth'), '0px'); must((await css(demo.locator('.ads-card'), 'boxShadow')) !== 'none', 'no shadow'); }],
  cover: ['the picture is as wide as the card, its upper corners are round', async (demo) => { near((await box(demo.locator('svg'))).w, (await box(demo.locator('.ads-card'))).w, 0.5); same(await css(part(demo, 'cover'), 'borderTopLeftRadius'), '8px'); }],
  meta: ['three buttons with names, of equal width', async (demo) => { for (const name of ['Edit', 'Share', 'Delete']) same(await demo.getByRole('button', { name }).count(), 1); const all = await demo.locator('.ads-card-action').evaluateAll((items) => items.map((one) => one.getBoundingClientRect().width)); near(Math.max(...all), Math.min(...all), 0.1); }],
  actions: ['two actions and one', async (demo) => same(await demo.getByRole('button').allTextContents().then((all) => all.map((one) => one.trim())), ['Approve', 'Refuse', 'Pay'])],
  hoverable: ['the link covers the whole card', async (demo) => { const hit = await demo.locator('.ads-card').evaluate((one) => { one.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = one.getBoundingClientRect(); return document.elementFromPoint(r.right - 8, r.bottom - 8)?.tagName; }); same(hit, 'A'); }],
  columns: ['side by side the cards are equally high; one under another each has its own height', async (demo) => { const all = await demo.locator('.ads-card').evaluateAll((items) => items.map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; })); if (all[0][0] === all[1][0]) same(new Set(all.map((one) => one[1])).size, 1); }],
  loading: ['four gray lines, aria-busy', async (demo) => same([await count(demo, '.ads-skeleton-line'), await count(demo, '.ads-card-body[aria-busy="true"]')], [4, 1])],
  cells: ['six cells, two in a row, no padding', async (demo) => { const body = await box(part(demo, 'body')); const cells = demo.locator('.ads-card-grid'); same(await cells.count(), 6); near((await box(cells.nth(1))).right, body.right); near((await box(cells.nth(0))).x, body.x); }],
  inner: ['two gray headers in a card with a plain one', async (demo) => same(await count(demo, '.ads-card-inner'), 2)],
  tabs: ['Ingredients is selected, Reviews disabled', async (demo) => same([await chosen(demo), await count(demo, '[aria-disabled="true"]')], [['Ingredients'], 1])],
  'tab-props': ['a button beside the tabs; cards in the middle of the second bar', async (demo) => same([await demo.getByRole('button', { name: 'Report' }).count(), await count(demo, '.ads-tabs-card')], [1, 1])],
  long: ['the first title is on one line, the headings are whole', async (demo) => { same(await css(part(demo, 'title').first(), 'whiteSpace'), 'nowrap'); same(await demo.locator('h3').evaluate((one) => one.scrollWidth <= one.clientWidth), true); }],
  semantic: ['a dashed border, a gray header', async (demo) => { same(await css(demo.locator('.ads-card'), 'borderTopStyle'), 'dashed'); same(await css(part(demo, 'actions'), 'borderTopStyle'), 'dashed'); }]
};
/** The second usual use: what can be pressed or pointed at is, otherwise the theme of the page changes there and back. */
const raised = (selector) => async ({ page, section }) => {
  const one = live(section).locator(selector).first();
  const before = await box(one);
  await one.hover();
  await pause(section);
  must((await css(one, 'boxShadow')) !== 'none', 'not raised');
  same((await box(one)).w, before.w);
  await page.mouse.move(0, 0);
};
const typical = {
  actions: ['Press every action', 'the line under the cards names the message and the action', async ({ section }) => { const demo = live(section); for (const [name, text] of [['Approve', 'Leave request: Approve'], ['Refuse', 'Leave request: Refuse'], ['Pay', 'New invoice: Pay']]) { const before = await box(demo.locator('.ads-card').nth(1)); await demo.getByRole('button', { name }).click(); same((await demo.getByRole('status').textContent()).trim(), text); same((await box(demo.locator('.ads-card').nth(1))).h, before.h); } }, PRESSED],
  meta: ['Press every action', 'nothing moves', async ({ section }) => { const demo = live(section); const before = await box(demo.locator('.ads-card')); for (const button of await demo.getByRole('button').all()) await button.click(); near((await box(demo.locator('.ads-card'))).h, before.h, 0.1); }, PRESSED],
  hoverable: ['Put the pointer on the card', 'it is raised and does not change its size', raised('.ads-card'), MOUSE],
  cells: ['Put the pointer on the first cell', 'it is raised and does not change its size', raised('.ads-card-grid'), MOUSE],
  loading: ['Turn the switch on and off', 'the content, then the lines again; the card keeps its width and its header', async ({ section }) => { const demo = live(section); const before = await box(part(demo, 'header')); await demo.getByRole('switch').click(); await demo.getByText('18 °C, light rain').waitFor(); near((await box(part(demo, 'header'))).w, before.w, 0.1); await demo.getByRole('switch').click(); same(await count(demo, '.ads-skeleton-line'), 4); }, PRESSED],
  tabs: ['Press every tab', 'the content follows, the disabled one does nothing', async ({ section }) => { const demo = live(section); await tabs(demo).nth(1).evaluate((one) => one.click()); same(await chosen(demo), ['Steps']); must((await part(demo, 'body').textContent()).includes('Mix everything'), 'another content'); await tabs(demo).nth(2).evaluate((one) => one.click()); same(await chosen(demo), ['Steps']); }, PRESSED],
  'tab-props': ['Press Week in each card', 'each card has a state of its own', async ({ section }) => { const demo = live(section); await demo.getByRole('tab', { name: 'Week' }).first().click(); same(await chosen(demo), ['Week', 'Day']); await demo.getByRole('tab', { name: 'Week' }).nth(1).click(); same(await chosen(demo), ['Week', 'Week']); }, PRESSED]
};
const turnTheme = async ({ page, view, section }) => { for (const next of [view.theme === 'dark' ? 'light' : 'dark', view.theme]) { await page.evaluate((name) => (document.documentElement.dataset.theme = name), next); await pause(section, 100); } };

for (const [slug, covers] of Object.entries(EXAMPLES)) {
  const [expected, holds] = HOLDS[slug];
  const all = [slug, ...covers];
  add(`${slug}-1`, 'typical', all, 'Look at the example', expected, look(slug, ({ section }) => holds(live(section)), PRESSED));
  const second = typical[slug] ?? ['Change the theme of the page there and back', `${expected}, as before`, async (context) => { await turnTheme(context); await holds(live(context.section)); }, TWO];
  add(`${slug}-2`, 'typical', all, second[0], second[1], look(slug, second[2], second[3]));
  add(`${slug}-3`, 'middle', [slug], 'Change the theme of the site while the example is shown', 'the background, the lines and the texts take the colors of the other theme', look(slug, async ({ page, view, section }) => { const card = live(section).locator('.ads-card').first(); const before = await css(card, 'backgroundColor'); await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark'); await pause(section); must((await css(card, 'backgroundColor')) !== before, 'the background stays'); }));
  add(`${slug}-4`, 'edge [rtl]', [slug], 'The example in `dir="rtl"`', 'the title at the right, the corner at the left, nothing past the card', look(slug, async ({ section }) => { await live(section).evaluate((one) => one.setAttribute('dir', 'rtl')); for (const row of await live(section).locator('.ads-card-header-row').all()) { if (!(await row.locator('.ads-card-title').count()) || !(await row.locator('.ads-card-extra').count())) continue; must((await box(row.locator('.ads-card-extra'))).x < (await box(row.locator('.ads-card-title'))).x, 'the corner is not at the left'); } }));
  add(`${slug}-5`, 'edge [forced-colors]', [slug], 'The example in forced colors', 'every card has a line around it', look(slug, async ({ page, section }) => { await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' }); same(await live(section).locator('.ads-card').evaluateAll((all) => all.every((one) => { const s = getComputedStyle(one); return parseFloat(s.borderTopWidth) > 0 || s.outlineStyle === 'solid'; })), true); }));
  add(`${slug}-6`, 'edge [zoom-200, large-font]', [slug], 'Zoom of 200 % (half of the width, not under 320 px)', 'nothing is cut or overlapping', look(slug, async ({ page, view }) => { await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 }); await page.evaluate(() => (document.documentElement.style.fontSize = '200%')); }));
}
add('hoverable-7', 'edge [keyboard-only]', ['hoverable'], 'Focus the link with the keyboard', 'the ring goes around the whole card and is not cut', look('hoverable', async ({ section, focus }) => { const link = live(section).getByRole('link'); await focus(link); same(await link.evaluate((one) => getComputedStyle(one, '::after').outlineStyle), 'solid'); }));
add('tabs-7', 'edge [keyboard-only]', ['tabs'], 'An arrow, Enter, then Tab', 'the next tab is selected, the focus goes to the body, its ring is whole', look('tabs', async ({ page, section, focus }) => { const demo = live(section); await focus(tabs(demo).first()); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter'); same(await chosen(demo), ['Steps']); for (let i = 0; i < 2 && (await page.evaluate(() => document.activeElement.getAttribute('role'))) !== 'tabpanel'; i++) await page.keyboard.press('Tab'); same(await css(part(demo, 'body'), 'outlineStyle'), 'solid'); }));
add('loading-7', 'edge [rapid, double-click]', ['loading'], 'Press the switch twenty-one times at once', 'the content, once', look('loading', async ({ section }) => { await live(section).getByRole('switch').evaluate((one) => { for (let i = 0; i < 21; i++) one.click(); }); await pause(section); same([await count(live(section), '.ads-card-meta'), await count(live(section), '.ads-skeleton')], [1, 0]); }));
add('actions-7', 'edge [keyboard-only]', ['actions'], 'Focus each action with the keyboard', 'the ring is whole in its cell', look('actions', async ({ section, focus }) => { for (const button of await live(section).getByRole('button').all()) { await focus(button); const [a, c] = [await box(button), await box(button.locator('xpath=ancestor::ul'))]; must(a.x - c.x >= 4 && c.right - a.right >= 4 && a.y - c.y >= 4 && c.bottom - a.bottom >= 4, 'the ring is cut'); } }));
add('meta-7', 'edge [touch-only, double-click]', ['meta'], 'Tap the first action twice', 'nothing moves', look('meta', async ({ section }) => { const button = live(section).getByRole('button').first(); const before = await box(button); await button.tap(); await button.tap(); near((await box(button)).w, before.w, 0.1); }, ['320-light', '390-dark', '768-light']));

/** Two edge scenarios of one property. */
const own = (id, covers, attacks, words, expected, step) => add(`p-${id}`, `edge [${attacks}]`, [covers], words, expected, step);
const TEXT = 'empty, only-spaces, long-text, rtl';
const ARABIC = 'نص طويل جدا لا يناسب بطاقة على شاشة الهاتف';

for (const name of ['title', 'extra']) {
  own(`${name}-text`, `${name} (api)`, TEXT, 'Odd texts', 'an empty one draws no header; a long one stays in the card', value(`  <Card ${name}="">text</Card>\n  <Card ${name}="   ">text</Card>\n  <Card ${name}={LONG}>text</Card>\n  <Card ${name}={WORD}>text</Card>\n  <div dir="rtl"><Card title="${ARABIC}" extra="${ARABIC}">text</Card></div>`, '', async ({ section }) => same(await part(section, 'header').count(), 4)));
  own(`${name}-number`, `${name} (api)`, 'zero, negative, huge, live-change', 'The number 0, then nothing; -5 and a billion', 'it is shown, then the header goes; the others as they are', value(`  <Card ${name}={on ? 0 : undefined}>text</Card>\n  <Card ${name}={-5}>text</Card>\n  <Card ${name}={1000000000}>text</Card>${BUTTON}`, TURN, async ({ section }) => { same((await part(section, name).allTextContents()).map((one) => one.trim()), ['0', '-5', '1000000000']); await press(section); same(await part(section, 'header').count(), 2); }));
}
own('title-both', 'title (api)', 'no-spaces, long-item', 'A long title beside a long corner', 'both stay in the header and do not overlap', value('  <Card title={LONG} extra={LONG}>text</Card>\n  <Card title={WORD} extra={WORD}>text</Card>\n  <Card size="small" title={WORD} extra={WORD}>text</Card>'));
own('extra-control', 'extra (api)', 'long-item, many-items', 'Three buttons in the corner', 'they wrap in the card', value('  <Card title={LONG}>\n    {#snippet extra()}<Button>Export</Button> <Button>Print</Button> <Button>Share</Button>{/snippet}\n    text\n  </Card>'));
own('cover-live', 'cover (api)', 'live-change', 'A picture that comes and goes', 'the corners of the card stay round', value(`  <Card cover={on ? picture : undefined}>text</Card>${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await part(section, 'cover').count(), 0); same(await css(part(section, 'body'), 'borderTopLeftRadius'), '7px'); }));
own('cover-odd', 'cover (api)', 'no-items, long-text', 'Only a picture, and a text in its place', 'round at all corners; the text stays in the card', value('  <Card cover={picture} />\n  <Card>\n    {#snippet cover()}<p>{WORD}</p>{/snippet}\n    text\n  </Card>', '', async ({ section }) => { same(await css(part(section, 'cover').first(), 'borderBottomLeftRadius'), '8px'); same(await part(section, 'cover').last().evaluate((one) => one.scrollWidth <= one.clientWidth), true); }));
own('actions-many', 'actions (api)', 'no-items, one-item, many-items', 'No action, one, twelve', 'no row; one wide cell; more rows', value('  <Card actions={[]}>text</Card>\n  <Card actions={[button]}>text</Card>\n  <Card actions={Array.from({ length: 12 }, () => button)}>text</Card>', '', async ({ section }) => { same(await part(section, 'actions').count(), 2); same(await section.locator('.ads-card-actions').nth(1).evaluate((one) => [...one.querySelectorAll('button')].every((item) => { const [a, b] = [item.getBoundingClientRect(), one.getBoundingClientRect()]; return a.left >= b.left && a.right <= b.right; })), true); }));
own('actions-long', 'actions (api)', 'long-item, no-spaces, live-change', 'Long texts and an action that goes', 'the texts wrap, the cells share the row again', value(`  <Card actions={[LONG, WORD, on && 'Third']}>text</Card>${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '.ads-card-action'), 3); await press(section); same(await count(section, '.ads-card-action'), 2); }));
own('children-odd', 'children (api)', 'no-items, no-spaces', 'No content, and a word without spaces', 'no body; the word wraps', value('  <Card title="T" />\n  <Card>{WORD}</Card>', '', async ({ section }) => same([await part(section, 'body').count(), await part(section, 'body').evaluate((one) => one.scrollWidth <= one.clientWidth)], [1, true])));
own('children-live', 'children (api)', 'live-change, rapid', 'Cells and a text change places many times', 'the padding follows', value(`  <Card>{#if on}<CardGrid>1</CardGrid>{:else}text{/if}</Card>${BUTTON}`, TURN, async ({ section }) => { same(await css(part(section, 'body'), 'paddingLeft'), '0px'); await press(section, 21); same(await css(part(section, 'body'), 'paddingLeft'), '24px'); }));
own('size-wrong', 'size (api)', 'wrong-value', 'A size that does not exist', 'the middle one', value("  <Card title=\"T\" size={'huge' as never}>text</Card>", '', async ({ section }) => near((await box(part(section, 'header'))).h, 56)));
own('size-live', 'size (api)', 'live-change, rapid', 'small and medium many times, with tabs', 'the header and the tabs of the last one', value(`  <Card title="T" {tabList} size={on ? 'small' : 'medium'}>text</Card>${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await count(section, '.ads-tabs-large'), 1); same(await css(part(section, 'body'), 'paddingLeft'), '24px'); }));
own('type-wrong', 'type (api)', 'wrong-value', 'A type that does not exist', 'a plain card', value("  <Card title=\"T\" type={'outer' as never}>text</Card>", '', async ({ section }) => same(await count(section, '.ads-card-inner'), 0)));
own('type-deep', 'type (api)', 'many-items, live-change', 'Four cards in one another', 'each has its own look', value(`  <Card title="1" size="small"><Card title="2" size="small" type={on ? 'inner' : undefined}><Card title="3" size="small" type="inner"><Card title="4">text</Card></Card></Card></Card>${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '.ads-card-inner'), 2); await press(section); same(await count(section, '.ads-card-inner'), 1); near((await box(part(section, 'header').last())).h, 56); }));
own('variant-wrong', 'variant (api)', 'wrong-value', 'A variant that does not exist', 'a border', value("  <Card variant={'filled' as never}>text</Card>", '', async ({ section }) => same(await css(section.locator('.ads-card'), 'borderTopWidth'), '1px')));
own('variant-live', 'variant (api)', 'live-change, rapid', 'With a picture, many times', 'the picture stays as wide as the card', value(`  <Card cover={picture} variant={on ? 'borderless' : 'outlined'}>text</Card>${BUTTON}`, TURN, async ({ section }) => { for (const times of [0, 21]) { await press(section, times); near((await box(part(section, 'cover'))).w, (await box(section.locator('.ads-card'))).w, 0.1); } }));
own('hoverable-live', 'hoverable (api)', 'live-change', 'On, then off under the pointer', 'the card comes down', value(`  <Card hoverable={on}>text</Card>${BUTTON}`, TURN, async ({ section }) => { await section.locator('.ads-card').hover(); must((await css(section.locator('.ads-card'), 'boxShadow')) !== 'none', 'not raised'); await press(section); same(await css(section.locator('.ads-card'), 'boxShadow'), 'none'); }, MOUSE));
own('hoverable-nested', 'hoverable (api)', 'many-items', 'A plain card in a raised one', 'only the outer one is raised', value('  <Card hoverable><Card data-inner>text</Card></Card>', '', async ({ section }) => { await section.locator('[data-inner]').hover(); same(await css(section.locator('[data-inner]'), 'boxShadow'), 'none'); }, MOUSE));
own('loading-odd', 'loading (api)', 'no-items, live-change', 'Loading with no content, then cells', 'the lines in a padding, then cells without one', value(`  <Card loading />\n  <Card loading={on}><CardGrid>1</CardGrid></Card>${BUTTON}`, TURN, async ({ section }) => { same(await css(part(section, 'body').nth(1), 'paddingLeft'), '24px'); await press(section); same(await css(part(section, 'body').nth(1), 'paddingLeft'), '0px'); }));
own('loading-tabs', 'loading (api)', 'change-while-open, rapid', 'A press on a tab while the card loads', 'the tab is selected, the body is still its panel', value('  <Card {tabList} loading>text</Card>', '', async ({ section }) => { await tabs(section).nth(1).click(); same(await chosen(section), ['Two']); }));
own('tabs-many', 'tabList (api)', 'no-items, one-item, many-items, long-item', 'No tabs, one, forty with a long one', 'no header; "…" at the end of the long bar', value("  <Card tabList={[]}>text</Card>\n  <Card tabList={tabList.slice(0, 1)}>text</Card>\n  <Card tabList={[{ key: 'x', label: LONG }, ...Array.from({ length: 40 }, (_, i) => ({ key: String(i), label: 'Tab ' + i }))]}>text</Card>", '', async ({ section }) => { same(await part(section, 'header').count(), 2); must(await section.locator('.ads-tabs-more').last().isVisible(), 'no "…"'); }));
own('tabs-live', 'tabList (api)', 'live-change, disabled-mix', 'The selected tab goes, then all of them', 'its neighbor is selected; then a plain body', value(`  <Card tabList={list}>text</Card>\n  <Button onclick={() => (list = list.slice(1))}>turn</Button>`, "  let list = $state([{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }]);\n", async ({ section }) => { await press(section); same(await chosen(section), ['Two']); await press(section); same(await count(section, '.ads-card-body[role]'), 0); }));
own('key-text', 'activeTabKey (api)', TEXT, 'Odd texts as keys', 'each one is selected', value(`  {#each odd as key (key)}<Card tabList={[{ key: 'first', label: 'First' }, { key, label: 'Odd' }]} activeTabKey={key}>text</Card>{/each}`, `  const odd = ['', '   ', 'A very long key that no one would ever write in a program of a real page', '${ARABIC}'];\n`, async ({ section }) => same(await chosen(section), ['Odd', 'Odd', 'Odd', 'Odd'])));
own('key-wrong', 'activeTabKey (api)', 'wrong-value, live-change', 'A key that no tab has, then a right one', 'no panel, then the panel of the tab', value(`  <Card {tabList} activeTabKey={on ? 'nothing' : 'b'}>text</Card>${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '[role="tabpanel"]'), 0); await press(section); same([await chosen(section), await count(section, '[role="tabpanel"]')], [['Two'], 1]); }));
own('bar-extra', 'tabBarExtraContent (api)', TEXT, 'Odd texts beside the tabs', 'the tabs keep their room', value(`  <Card {tabList} tabBarExtraContent="">text</Card>\n  <Card {tabList} tabBarExtraContent="   ">text</Card>\n  <Card {tabList} tabBarExtraContent={LONG}>text</Card>\n  <div dir="rtl"><Card {tabList} tabBarExtraContent="${ARABIC}">text</Card></div>`, '', async ({ section }) => { for (const bar of await section.locator('.ads-tabs-track').all()) must((await box(bar)).w >= 80, 'no room for the tabs'); }));
own('bar-extra-live', 'tabBarExtraContent (api)', 'live-change', 'The one of the card, then the one of tabProps', 'each is shown alone', value(`  <Card {tabList} tabBarExtraContent={on ? 'Own' : undefined} tabProps={{ tabBarExtraContent: 'Other' }}>text</Card>${BUTTON}`, TURN, async ({ section }) => { same(await section.getByText('Other').count(), 0); await press(section); same([await section.getByText('Own').count(), await section.getByText('Other').count()], [0, 1]); }));
own('tab-props-wrong', 'tabProps (api)', 'wrong-value', 'What a card has no place for', 'the tabs of the card, at the top', value("  <Card {tabList} tabProps={{ items: [], activeKey: 'z', tabPlacement: 'start' } as never}>text</Card>", '', async ({ section }) => same([await tabs(section).count(), await count(section, '.ads-tabs-top'), await chosen(section)], [3, 1, ['One']])));
own('tab-props-live', 'tabProps (api)', 'live-change, rapid', 'card and line, many times', 'the line of the header stays one line', value(`  <Card title="T" {tabList} tabProps={{ type: on ? 'card' : 'line' }}>text</Card>${BUTTON}`, TURN, async ({ section }) => { for (const times of [0, 21]) { await press(section, times); same(await css(section.locator('.ads-tabs-header'), 'borderBottomWidth'), '0px'); } }));
for (const [table, tag, piece] of [['api', 'Card', 'title'], ['meta', 'CardMeta', 'title']]) {
  const selector = table === 'api' ? '.ads-card-title' : '.ads-card-meta-title';
  const draw = (props) => (table === 'api' ? `<Card title="T" ${props}>text</Card>` : `<Card><CardMeta title="T" ${props} /></Card>`);
  own(`${table}-class-live`, `classNames (${table})`, 'live-change, wrong-value', 'Classes and a part that does not exist, then none', 'nothing stays', value(`  ${draw(`classNames={on ? ({ ${piece}: 'x', nothing: 'y' } as never) : undefined}`)}${BUTTON}`, TURN, async ({ section }) => { same(await count(section, `${selector}.x`), 1); await press(section); same(await count(section, '.x'), 0); }));
  own(`${table}-class-empty`, `classNames (${table})`, 'empty', 'Empty classes', 'as without them', value(`  ${draw(`classNames={{ ${piece}: '' }}`)}`, '', async ({ section }) => same(await count(section, selector), 1)));
  own(`${table}-styles-color`, `styles (${table})`, 'transparent, current-color', 'A transparent title and a border in the color of the text', 'both are drawn', value(`  ${draw(`styles={{ ${piece}: { color: 'transparent' }, root: { outline: '1px solid currentcolor' } }}`)}`, '', async ({ section }) => same(await css(section.locator(selector), 'color'), 'rgba(0, 0, 0, 0)')));
  own(`${table}-styles-live`, `styles (${table})`, 'live-change, wrong-value', 'A size, then nonsense', 'the size of the component is back', value(`  ${draw(`styles={{ ${piece}: { 'font-size': on ? '30px' : 'nope' } }}`)}${BUTTON}`, TURN, async ({ section }) => { same(await css(section.locator(selector), 'fontSize'), '30px'); await press(section); same(await css(section.locator(selector), 'fontSize'), '16px'); }));
  void tag;
}
own('avatar-live', 'avatar (meta)', 'live-change', 'An avatar that comes and goes', 'no room is left for it', value(`  <Card><CardMeta title="T" avatar={on ? face : undefined} /></Card>${BUTTON}\n  {#snippet face()}<b>A</b>{/snippet}`, TURN, async ({ section }) => { const before = (await box(part(section, 'meta-title'))).x; await press(section); must((await box(part(section, 'meta-title'))).x < before, 'the room stays'); }));
own('avatar-huge', 'avatar (meta)', 'long-item, long-text', 'A very wide avatar, and a text in its place', 'it stays in the card', value('  <Card><CardMeta title="T">{#snippet avatar()}<div style="width: 150px; height: 40px; background: teal"></div>{/snippet}</CardMeta></Card>\n  <Card><CardMeta title="T">{#snippet avatar()}{LONG}{/snippet}</CardMeta></Card>', '', async ({ section }) => same(await part(section, 'meta').evaluateAll((all) => all.every((one) => one.scrollWidth <= one.clientWidth + 1 && one.querySelector('.ads-card-meta-title').clientWidth > 40)), true)));
for (const name of ['title', 'description']) {
  own(`meta-${name}`, `${name} (meta)`, TEXT, 'Odd texts', 'an empty one draws nothing; a long one stays in the card', value(`  <Card><CardMeta ${name}="" /></Card>\n  <Card><CardMeta ${name}="   " /></Card>\n  <Card><CardMeta ${name}={LONG} /></Card>\n  <Card><CardMeta ${name}={WORD} /></Card>\n  <div dir="rtl"><Card><CardMeta ${name}="${ARABIC}" /></Card></div>`, '', async ({ section }) => { same(await part(section, `meta-${name}`).count(), 4); same(await part(section, 'meta-section').evaluateAll((all) => all.every((one) => one.scrollWidth <= one.clientWidth)), true); }));
  own(`meta-${name}-live`, `${name} (meta)`, 'zero, negative, huge, live-change', 'The number 0, then nothing; -5 and a billion', 'it is shown, then no empty part stays; the others as they are', value(`  <Card><CardMeta ${name}={on ? 0 : undefined} /></Card>\n  <Card><CardMeta ${name}={-5} /></Card>\n  <Card><CardMeta ${name}={1000000000} /></Card>${BUTTON}`, TURN, async ({ section }) => { same((await part(section, `meta-${name}`).allTextContents()).map((one) => one.trim()), ['0', '-5', '1000000000']); await press(section); same(await part(section, 'meta-section').count(), 2); }));
}
own('cell-hoverable', 'hoverable (grid)', 'live-change', 'Turned off under the pointer', 'the cell comes down', value(`  <Card><CardGrid hoverable={on}>1</CardGrid><CardGrid>2</CardGrid></Card>${BUTTON}`, TURN, async ({ section }) => { const cell = part(section, 'grid').first(); await cell.hover(); must((await css(cell, 'boxShadow')) !== 'none', 'not raised'); await press(section); same(await css(cell, 'boxShadow'), 'none'); }, MOUSE));
own('cell-raised', 'hoverable (grid)', 'many-items', 'The pointer on a cell in the middle of nine', 'its shadow lies over its neighbors', value('  <Card title="T">{#each Array.from({ length: 9 }, (_, i) => i) as i (i)}<CardGrid>{i}</CardGrid>{/each}</Card>', '', async ({ section }) => { const cell = part(section, 'grid').nth(4); await cell.hover(); same(await css(cell, 'zIndex'), '2'); }, MOUSE));
own('cell-children', 'children (grid)', 'no-items, no-spaces', 'No content, and a word without spaces', 'an empty cell; the word wraps in its cell', value('  <Card><CardGrid /><CardGrid style="width: 60%">{WORD}</CardGrid></Card>', '', async ({ section }) => same(await part(section, 'grid').evaluateAll((all) => all.every((one) => one.scrollWidth <= one.clientWidth + 1)), true)));
own('cell-children-live', 'children (grid)', 'live-change, rapid, many-items', 'Cells added and removed many times', 'three in a row, the lines stay', value(`  <Card>{#each Array.from({ length: on ? 2 : 7 }, (_, i) => i) as i (i)}<CardGrid style="padding: 12px">{i}</CardGrid>{/each}</Card>${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await part(section, 'grid').count(), 7); near((await box(part(section, 'grid').nth(2))).right, (await box(part(section, 'body'))).right); }));
// What the first set of scenarios did not try, and the second check found.
own('loading-row', 'loading (api)', 'live-change, no-items', 'Loading in a flex row and in an `inline-block`, then loaded', 'the lines are seen; then the card is as wide as its content', value(`  <div style="display: flex; gap: 8px; align-items: flex-start"><Card loading={on}>text</Card></div>\n  <div><div style="display: inline-block; max-width: 100%"><Card loading size="small" /></div></div>${BUTTON}`, TURN, async ({ section }) => { same(await section.locator('.ads-skeleton-line').evaluateAll((all) => all.every((one) => one.getBoundingClientRect().width > 100)), true); await press(section); must((await box(section.locator('.ads-card').first())).w < 100, 'the width stays'); }));
own('cover-hidden', 'cover (api)', 'live-change', 'A picture that is hidden, then shown', 'no room is kept for it', value(`  <Card>\n    {#snippet cover()}<div hidden={on} style="height: 100px; background: teal"></div>{/snippet}\n    text\n  </Card>${BUTTON}`, TURN, async ({ section }) => { near((await box(part(section, 'cover'))).h, 0); await press(section); must((await box(part(section, 'cover'))).h > 50, 'the picture is not shown'); }));
own('cell-high', 'children (grid)', 'one-item, many-items', 'One cell and four in a card of 260 px with actions', 'the cells reach the actions, one line there', value('  <Card style="height: 260px" actions={[button]}><CardGrid>1</CardGrid></Card>\n  <Card style="height: 260px" actions={[button]}>{#each [1, 2, 3, 4] as i (i)}<CardGrid>{i}</CardGrid>{/each}</Card>', '', async ({ section }) => { for (const card of await section.locator('.ads-card').all()) near((await box(part(card, 'grid').last())).bottom, (await box(part(card, 'actions'))).y); }));
own('tabs-close', 'tabProps (api)', 'no-items, keyboard-only', 'Close every closable tab with Delete, then Enter on "+"', 'the focus goes to "+", and a new tab is the panel of the body', value(`  <Card title="Files" tabList={list} tabProps={{ type: 'editable-card', onedit: (key, action) => { list = action === 'add' ? [...list, { key: 'new', label: 'New' }] : list.filter((one) => one.key !== key); } }}>text</Card>`, "  let list = $state([{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }]);\n", async ({ page, section, focus }) => { for (const left of [1, 0]) { await focus(section.locator('[role="tab"][aria-selected="true"]')); await page.keyboard.press('Delete'); await pause(section); same(await tabs(section).count(), left); } same(await section.locator('.ads-tabs-add').evaluate((one) => one.ownerDocument.activeElement === one), true); await page.keyboard.press('Enter'); await pause(section); same([await chosen(section), await count(section, '[role="tabpanel"]')], [['New'], 1]); }));
own('ring', 'children (api)', 'keyboard-only', 'The focus on a body of filled cells with actions under it', 'the ring is whole on its four sides', value('  <Card tabList={tabList} actions={[button]}><CardGrid style="width: 100%; background: gold">1</CardGrid></Card>', '', async ({ section, focus }) => { await focus(part(section, 'body')); same([await css(part(section, 'body'), 'outlineStyle'), await css(part(section, 'body'), 'outlineOffset')], ['solid', '0px']); }));
own('cell-corner', 'hoverable (grid)', 'rapid, touch-only', 'The pointer on each cell in turn, then a scroll of the body asked by a script', 'a corner cell takes the round corner; the cells do not move', value('  <Card title="T">{#each [1, 2, 3, 4, 5] as i (i)}<CardGrid>{i}</CardGrid>{/each}</Card>', '', async ({ section }) => { const cells = part(section, 'grid'); for (let i = 0; i < 5; i++) await cells.nth(i).hover(); await cells.nth(3).hover(); same(await css(cells.nth(3), 'borderBottomLeftRadius'), '7px'); same(await part(section, 'body').evaluate((one) => { one.scrollTop = 5; return one.scrollTop; }), 0); }, MOUSE));
// Layouts of a page around the cards.
add('layout-row', 'edge [long-text, no-spaces]', ['title (api)', 'children (api)'], 'Cards in a crowded flex row, in a low box with a scroll, with a margin, in a grid of two', 'they share the row, the body scrolls, the actions stay in the card', value(`  <div style="display: flex; gap: 8px"><Card title={LONG}>text</Card><Card title={LONG} tabList={tabList}>text</Card></div>
  <Card title="Low" style="height: 220px" styles={{ body: { overflow: 'auto' } }} actions={[button]}>{#each [1, 2, 3, 4, 5, 6] as n (n)}<p>Line {n}</p>{/each}</Card>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px"><Card title={WORD} size="small">{WORD}</Card><Card size="small" loading /></div>`, '', async ({ section }) => { const low = section.locator('.ads-card').nth(2); must((await box(part(low, 'actions'))).bottom <= (await box(low)).bottom, 'the actions are out'); }));

export const table = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
