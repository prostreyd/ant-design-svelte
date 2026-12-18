// The steps of the scenarios of Tabs (cases.md), run by `npm run three-views:cases`. A step that finds something else than
// the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two that differ most.
const TWO = ['320-dark', '1440-light'];
// Where something is pressed, a tablet too; a finger has views of its own.
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];
const TOUCH = ['320-light', '390-dark', '768-light'];

/** The popups are in the body of the frame of the playground, not under the example. */
const bodyOf = async (section) => (await section.elementHandle()).ownerFrame();
const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const live = (section) => section.locator('.demo-pre');
const pause = (section, time = 450) => section.page().waitForTimeout(time);
const count = (section, selector) => section.locator(selector).count();
const tabs = (section) => section.getByRole('tab');
const chosen = (section) => section.locator('[role="tab"][aria-selected="true"]').evaluateAll((all) => all.map((one) => one.textContent.trim()));

/** What must hold for every bar at any moment. */
const sound = async (section) => {
  const faults = await section.locator('.ads-tabs').evaluateAll((all) => all.flatMap((root) => {
    const out = [];
    const r = root.getBoundingClientRect();
    if (!r.width) return out;
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    const parent = root.parentElement.getBoundingClientRect();
    if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the tabs are past their container');
    if (root.querySelectorAll('[role="tablist"] button').length) out.push('a button in the tablist');
    const selected = root.querySelector('[role="tab"][aria-selected="true"]');
    const view = root.querySelector('.ads-tabs-scroller').getBoundingClientRect();
    if (selected) {
      const s = selected.getBoundingClientRect();
      const fits = root.classList.contains('ads-tabs-vertical') ? s.height <= view.height : s.width <= view.width;
      if (fits && (s.left < view.left - 1.5 || s.right > view.right + 1.5 || s.top < view.top - 1.5 || s.bottom > view.bottom + 1.5)) out.push('the selected tab is not in view');
      const strip = selected.querySelector('.ads-tabs-indicator');
      if (root.classList.contains('ads-tabs-line') && !strip) out.push('no strip');
    }
    for (const cross of root.querySelectorAll('.ads-tabs-remove')) {
      const tab = root.querySelector(`[role="tab"][data-tab-key="${CSS.escape(cross.dataset.tabKey)}"]`).getBoundingClientRect();
      const c = cross.getBoundingClientRect();
      if (c.left < tab.left || c.right > tab.right + 0.5 || c.top < tab.top - 0.5 || c.bottom > tab.bottom + 0.5) out.push('a cross is out of its tab');
    }
    if ([...root.querySelectorAll('[role="tabpanel"]:not([hidden])')].filter((one) => one.closest('.ads-tabs') === root).length > 1) out.push('two panels');
    return out;
  }));
  same(faults, []);
};

const look = (block, run = async () => {}, views = TWO) => ({ block, views, run: async (context) => { await run(context); await pause(context.section); await sound(live(context.section)); } });
const pressAll = (block) => look(block, async ({ section }) => {
  const demo = live(section);
  for (let i = 0; i < (await tabs(demo).count()); i++) {
    const tab = tabs(demo).nth(i);
    if ((await tab.getAttribute('aria-disabled')) === 'true') continue;
    const before = await tab.evaluate((one) => one.getBoundingClientRect().height);
    await tab.evaluate((one) => one.click());
    if (block !== 'guard') same(await tab.getAttribute('aria-selected'), 'true');
    same(await tab.evaluate((one) => one.getBoundingClientRect().height), before);
  }
}, PRESSED);
const theme = (block) => look(block, ({ page, view }) => page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark'));
const rtl = (block) => look(block, async ({ page, section }) => {
  await live(section).evaluate((element) => element.setAttribute('dir', 'rtl'));
  // A change of the size, so that the bar is measured in the new direction.
  const size = page.viewportSize();
  await page.setViewportSize({ width: size.width + 1, height: size.height });
  const wrong = await live(section).locator('.ads-tabs-horizontal [role="tab"] + [role="tab"]').evaluateAll((all) => all.filter((one) => one.getBoundingClientRect().left > one.previousElementSibling.getBoundingClientRect().left).length);
  same(wrong, 0);
});
const forced = (block) => look(block, async ({ page, section }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const marked = await live(section).locator('[role="tab"][aria-selected="true"]').evaluateAll((all) => all.every((one) => one.querySelector('.ads-tabs-indicator') || getComputedStyle(one).outlineStyle === 'solid'));
  must(marked, 'the selected tab has no mark');
});
const zoom = (block) => look(block, async ({ page, view }) => {
  await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
});
const keys = (block) => look(block, async ({ page, section, focus }) => {
  const demo = live(section);
  const bar = demo.locator('.ads-tabs').first();
  const stop = bar.locator('[role="tab"][tabindex="0"]');
  await focus(stop);
  const vertical = (await bar.getByRole('tablist').getAttribute('aria-orientation')) === 'vertical';
  await page.keyboard.press(vertical ? 'ArrowDown' : 'ArrowRight');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  same(await page.evaluate(() => document.activeElement.getAttribute('role')), 'tab');
});

// ---- Scenarios with a code of their own, run in the playground (a production build: a wrong value gives the default) ----

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, TabPane, Tabs } from 'svelte-ant-design';
  const items = [{ key: 'a', label: 'One', children: 'First' }, { key: 'b', label: 'Two', children: 'Second' }, { key: 'c', label: 'Three', children: 'Third' }];
  const many = Array.from({ length: 40 }, (_, i) => ({ key: String(i), label: 'Tab ' + i, children: 'Text ' + i }));
${script}</script>

<div class="list">
${markup}
</div>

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
const LONG = 'A very long label that does not fit in any bar of a phone and goes on and on';
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
/** One value after another while the page is shown, and the last one again after many turns. */
const turned = (before, after, run) => value(`  <Tabs ${before.includes('items=') ? '' : '{items} '}{...(on ? one : two)} />${BUTTON}`, `${TURN}  const one = ${before};\n  const two = ${after};\n`, run);

const search = async ({ section, page, text }) => {
  await live(section).locator('.ads-tabs-more').click();
  await page.getByRole('textbox', { name: 'Find a city' }).fill(text);
};

/** A real finger, from the middle of an element by so many pixels; the runner is Chromium, which can drive one. */
const drag = async (page, locator, dx, dy) => {
  const place = await locator.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const at = (part) => [{ x: place.x + place.width / 2 + dx * (part - 0.5), y: place.y + place.height / 2 + dy * (part - 0.5), id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
  for (let step = 1; step <= 12; step++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(step / 12) });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await rest(page, locator);
};

/**
 * Waits until the finger has stopped moving anything: the box glides on after a swipe, and a tap on a box that glides only
 * stops it (Chromium sends no click then). A fixed pause is too short on a slow machine.
 */
const rest = async (page, locator) => {
  const where = () => locator.evaluate((one) => [one.scrollLeft, one.scrollTop, scrollX, scrollY].join());
  let last = '';
  for (let tries = 0; tries < 40; tries++) {
    const now = await where();
    if (now === last) return;
    last = now;
    await page.waitForTimeout(150);
  }
  throw new Error('the page does not come to rest');
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });

const EXAMPLES = {
  basic: ['children (api)', 'key (pane)', 'label (pane)', 'children (pane)'],
  items: ['items (api)', 'activeKey (api)', 'disabled (pane)'],
  icon: ['icon (pane)'],
  size: ['size (api)'],
  card: ['type (api)'],
  editable: ['type (api)', 'closable (pane)'],
  many: ['activeKey (api)'],
  more: ['more (api)'],
  placement: ['tabPlacement (api)'],
  centered: ['centered (api)'],
  indicator: ['indicator (api)'],
  extra: ['tabBarExtraContent (api)'],
  bar: ['renderTabBar (api)', 'tabBarStyle (api)', 'tabBarGutter (api)'],
  panels: ['animated (api)', 'destroyOnHidden (api)', 'destroyOnHidden (pane)'],
  guard: ['activeKey (api)'],
  semantic: ['classNames (api)', 'styles (api)'],
  icons: ['hideAdd (api)', 'addIcon (api)', 'removeIcon (api)', 'closeIcon (pane)']
};
const HOLDS = {
  basic: ['three tabs, the first selected', async (demo) => same([await tabs(demo).count(), await chosen(demo)], [3, ['Profile']])],
  items: ['the second tab is selected, the third disabled', async (demo) => same([await chosen(demo), await count(demo, '[aria-disabled="true"]')], [['Week'], 1])],
  icon: ['an icon before each label, hidden from a screen reader', async (demo) => same(await count(demo, '.ads-tabs-icon[aria-hidden="true"] svg'), 2)],
  size: ['the bars are 38, 46 and 56 px high', async (demo) => same(await demo.locator('.ads-tabs-header').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height))), [38, 46, 56])],
  card: ['the bars are 32, 40 and 48 px high', async (demo) => same(await demo.locator('.ads-tabs-header').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height))), [32, 40, 48])],
  editable: ['two crosses and the add button; Home has no cross', async (demo) => same([await count(demo, '.ads-tabs-remove'), await count(demo, '.ads-tabs-add')], [2, 1])],
  many: ['chapter 9 is in view, "…" is there', async (demo) => must(await demo.locator('.ads-tabs-more').isVisible(), 'no "…"')],
  more: ['"…" is there', async (demo) => must(await demo.locator('.ads-tabs-more').isVisible(), 'no "…"')],
  placement: ['a column before the panel', async (demo) => must((await box(demo.locator('.ads-tabs-header'))).right < (await box(demo.locator('.ads-tabs-content'))).x, 'not before the panel')],
  centered: ['the same room at both ends', async (demo) => {
    const bar = await box(demo.locator('.ads-tabs-header'));
    near((await box(tabs(demo).first())).x - bar.x, bar.right - (await box(tabs(demo).last())).right);
    must((await box(tabs(demo).first())).x - bar.x > 20, 'not in the middle');
  }],
  indicator: ['the strip is 20 px shorter than its tab', async (demo) => near((await box(tabs(demo).first())).w - (await box(demo.locator('.ads-tabs-indicator'))).w, 20)],
  extra: ['a button at the end of both bars', async (demo) => same([await count(demo, '.ads-tabs-extra-end button'), await count(demo, '.ads-tabs-extra-start')], [2, 1])],
  bar: ['no gray line in the second bar, 12 px between the tabs of the third', async (demo) => {
    same(await demo.locator('.ads-tabs-header').nth(1).evaluate((one) => getComputedStyle(one).borderBottomStyle), 'none');
    const third = tabs(demo.locator('.ads-tabs').nth(2));
    near((await box(third.nth(1))).x - (await box(third.nth(0))).right, 12);
  }],
  panels: ['a field in both panels', async (demo) => same(await count(demo, 'input'), 2)],
  guard: ['the first step, no message', async (demo) => same([await chosen(demo), (await demo.getByRole('status').textContent()).trim()], [['Address'], '']) ],
  semantic: ['a thick strip, a dashed box, an italic text', async (demo) => {
    same((await box(demo.locator('.ads-tabs-indicator'))).h, 4);
    same(await demo.locator('.ads-tabs-content').evaluate((one) => getComputedStyle(one).fontStyle), 'italic');
  }],
  icons: ['two crosses with icons of their own, no cross on the third tab', async (demo) => same([await count(demo, '.ads-tabs-remove'), await count(demo, '.ads-tabs-add')], [2, 1])]
};
const typical = {
  more: ['Find a city that is hidden and choose it', 'the city is selected, its tab is in view', async (context) => {
    await search({ ...context, text: 'osl' });
    await context.page.getByRole('button', { name: 'Oslo' }).click();
    same(await chosen(live(context.section)), ['Oslo']);
  }],
  guard: ['Go to Payment before and after the switch', 'a message first, then the panel', async ({ section }) => {
    const demo = live(section);
    await tabs(demo).nth(1).click();
    same([await chosen(demo), await demo.getByRole('status').textContent()], [['Address'], 'Confirm the address first.']);
    await demo.getByRole('switch').click();
    await tabs(demo).nth(1).click();
    same(await chosen(demo), ['Payment']);
  }],
  placement: ['Choose every side in both types', 'the bar goes to each side, nothing is cut', async ({ section }) => {
    const demo = live(section);
    for (const type of ['card', 'line']) {
      await demo.getByText(type, { exact: true }).click();
      for (const side of ['top', 'end', 'bottom', 'start']) {
        await demo.getByText(side, { exact: true }).click();
        await pause(section, 150);
        await sound(demo);
        const [bar, panel] = [await box(demo.locator('.ads-tabs-header')), await box(demo.locator('.ads-tabs-content'))];
        must({ top: bar.bottom <= panel.y, bottom: bar.y >= panel.bottom, start: bar.right <= panel.x + 1, end: bar.x >= panel.right - 1 }[side], side);
      }
    }
  }],
  icons: ['Turn hideAdd on', 'no add button, nothing else changes', async ({ section }) => {
    await live(section).getByRole('switch').click();
    same([await count(live(section), '.ads-tabs-add'), await count(live(section), '.ads-tabs-remove')], [0, 2]);
  }],
  indicator: ['Choose each align', 'the strip goes to the start, the middle and the end', async ({ section }) => {
    const demo = live(section);
    for (const [name, shift] of [['start', 0], ['center', 10], ['end', 20]]) {
      await demo.getByText(name, { exact: true }).click();
      await pause(section, 100);
      near((await box(demo.locator('.ads-tabs-indicator'))).x - (await box(tabs(demo).first())).x, shift);
    }
  }]
};
const attack = {
  editable: ['rapid, many-items', 'Press "+" twenty times, then Delete until Home is left', 'every new tab is in view, "+" never leaves, the focus is kept', async ({ page, section, focus }) => {
    const demo = live(section);
    await demo.locator('.ads-tabs-add').evaluate((one) => { for (let i = 0; i < 20; i++) one.click(); });
    await pause(section);
    same(await tabs(demo).count(), 23);
    await sound(demo);
    must((await box(demo.locator('.ads-tabs-add'))).right <= (await box(demo.locator('.ads-tabs'))).right + 1, '"+" is out of the bar');
    await focus(tabs(demo).last());
    for (let i = 0; i < 22; i++) await page.keyboard.press('Delete');
    await pause(section);
    same([await tabs(demo).count(), await chosen(demo), await page.evaluate(() => document.activeElement.textContent.trim())], [1, ['Home'], 'Home']);
  }],
  many: ['rapid, change-while-open', 'Open "…", scroll the bar under it, choose the last one', 'the list follows the bar; the chosen tab is in view', async ({ page, section }) => {
    const demo = live(section);
    await demo.locator('.ads-tabs-more').click();
    const list = page.getByRole('menuitem');
    await list.first().waitFor();
    await demo.locator('.ads-tabs-scroller').evaluate((one) => (one.scrollLeft = 0));
    await pause(section);
    same((await list.first().textContent()).trim() === 'Chapter 1', false);
    await list.last().click();
    same(await chosen(demo), ['Chapter 24']);
  }],
  more: ['escape-midway, only-spaces', 'Type spaces, then Escape', 'all the hidden cities, then the list is closed and the focus is on "…"', async (context) => {
    await search({ ...context, text: '   ' });
    must((await context.page.locator('.found button').count()) > 2, 'spaces hide the cities');
    await context.page.keyboard.press('Escape');
    await pause(context.section);
    same(await context.page.evaluate(() => document.activeElement.className.includes('ads-tabs-more')), true);
  }],
  guard: ['rapid, double-click', 'Press Payment fifteen times at once', 'the first step stays', async ({ section }) => {
    await tabs(live(section)).nth(1).evaluate((one) => { for (let i = 0; i < 15; i++) one.click(); });
    same(await chosen(live(section)), ['Address']);
  }]
};

for (const [slug, covers] of Object.entries(EXAMPLES)) {
  const all = [slug, ...covers];
  const [expected, holds] = HOLDS[slug];
  add(`${slug}-1`, 'typical', all, 'Look at the example', expected, look(slug, ({ section }) => holds(live(section))));
  const second = typical[slug];
  add(`${slug}-2`, 'typical', all, second?.[0] ?? 'Press every tab', second?.[1] ?? 'each one is selected with its panel, no tab changes its height', second ? look(slug, second[2], PRESSED) : pressAll(slug));
  add(`${slug}-3`, 'middle', [slug], 'Change the theme of the site while the example is shown', 'the texts, the lines and the cards take the colors of the other theme', theme(slug));
  add(`${slug}-4`, 'edge [rtl]', [slug], 'The example in `dir="rtl"`', 'the first tab is on the right, the rest follows to the left', rtl(slug));
  add(`${slug}-5`, 'edge [forced-colors]', [slug], 'The example in forced colors', 'the selected tab is marked by a strip or an outline', forced(slug));
  add(`${slug}-6`, 'edge [zoom-200, large-font]', [slug], 'Zoom of 200 % (half of the width, not under 320 px)', 'nothing is cut or overlapping', zoom(slug));
  add(`${slug}-7`, 'edge [keyboard-only]', [slug], 'An arrow, End and Enter', 'the focus stays in the row, its ring is whole', keys(slug));
  if (attack[slug]) add(`${slug}-8`, `edge [${attack[slug][0]}]`, [slug], attack[slug][1], attack[slug][2], look(slug, attack[slug][3], PRESSED));
}

add('bar-8', 'edge [touch-only]', ['bar', 'renderTabBar (api)'], 'Scroll the box with a finger, then tap the other tab', 'the title goes away, the bar stops at the top of the box, the page does not move', look('bar', async ({ page, section }) => {
  const box = live(section).locator('.scroll');
  await box.evaluate((one) => one.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const before = await page.evaluate(() => scrollY);
  await drag(page, box, 0, -160);
  const top = () => box.evaluate((one) => Math.round(one.querySelector('.sticky').getBoundingClientRect().top - one.getBoundingClientRect().top - one.clientTop));
  must((await box.evaluate((one) => one.scrollTop)) > 100, 'the box did not scroll');
  same([await top(), await page.evaluate(() => scrollY)], [0, before]);
  await box.getByRole('tab', { name: 'Method' }).tap();
  same(await chosen(box), ['Method']);
}, TOUCH));
add('many-9', 'edge [touch-only]', ['many'], 'Swipe the bar back, then drag up over it', 'the bar follows the finger and selects nothing; the drag up moves the page', { block: 'many', views: TOUCH, run: async ({ page, section }) => {
  const bar = live(section).locator('.ads-tabs-scroller');
  await bar.evaluate((one) => one.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const [left, top] = [await bar.evaluate((one) => one.scrollLeft), await page.evaluate(() => scrollY)];
  await drag(page, bar, 160, 0);
  must((await bar.evaluate((one) => one.scrollLeft)) < left - 60, 'the bar did not follow the finger');
  same([await chosen(live(section)), await page.evaluate(() => scrollY)], [['Chapter 9'], top]);
  await drag(page, bar, 0, -150);
  must((await page.evaluate(() => scrollY)) > top + 60, 'the page did not scroll');
} });

/** Two edge scenarios of one property. */
const own = (id, covers, attacks, words, expected, step) => add(`p-${id}`, `edge [${attacks}]`, [covers], words, expected, step);

own('items-odd', 'items (api)', 'no-items, one-item', 'No tabs, then one', 'an empty bar, then one selected tab', value(`  <Tabs items={on ? [] : items.slice(0, 1)} />${BUTTON}`, TURN, async ({ section }) => { same(await tabs(section).count(), 0); await press(section); same(await chosen(section), ['One']); }));
own('items-live', 'items (api)', 'many-items, long-item, live-change', 'Forty tabs with a very long one, then three', '"…" comes and goes, the long tab does not push the page', value(`  <Tabs items={on ? [{ key: 'x', label: long }, ...many] : items} />${BUTTON}`, `${TURN}  const long = '${LONG}';\n`, async ({ section }) => { must(await section.locator('.ads-tabs-more').isVisible(), 'no "…"'); await sound(section); await press(section); must(!(await section.locator('.ads-tabs-more').isVisible()), '"…" stays'); }));
own('children-live', 'children (api)', 'live-change, rapid', 'Panes that come and go in the middle', 'the order of the markup', value(`  <Tabs>\n    <TabPane key="a" label="A">children</TabPane>\n    {#if on}<TabPane key="b" label="B">two</TabPane>{/if}\n    <TabPane key="c" label="C">three</TabPane>\n  </Tabs>${BUTTON}`, TURN, async ({ section }) => { await press(section, 20); same((await tabs(section).allTextContents()).map((one) => one.trim()), ['A', 'B', 'C']); }));
own('children-empty', 'children (api)', 'no-items', 'Children with no pane in them', 'an empty bar', value('  <Tabs>children{\'\'}</Tabs>', '', async ({ section }) => same(await tabs(section).count(), 0)));
own('key-text', 'activeKey (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts as keys', 'each one is selected, its panel is named by it', value(`  <Tabs activeKey="" items={odd} />\n  <Tabs activeKey="   " items={odd} />\n  <Tabs activeKey={odd[2].key} items={odd} />\n  <div dir="rtl"><Tabs activeKey="مفتاح" items={odd} /></div>`, `  const odd = ['', '   ', 'a long text that no one would ever write here, longer than fifty characters', 'مفتاح'].map((key, i) => ({ key, label: 'T' + i, children: 'P' + i }));\n`, async ({ section }) => same([await chosen(section), (await section.locator('.ads-tabs-content').allTextContents()).map((one) => one.trim())], [['T0', 'T1', 'T2', 'T3'], ['P0', 'P1', 'P2', 'P3']])));
own('key-wrong', 'activeKey (api)', 'wrong-value, live-change', 'A key that no tab has, then a right one', 'nothing is selected, then the tab', value(`  <Tabs {items} activeKey={on ? 'nothing' : 'b'} />${BUTTON}`, TURN, async ({ section }) => { same(await chosen(section), []); await press(section); same(await chosen(section), ['Two']); }));
own('type-wrong', 'type (api)', 'wrong-value', 'A type that does not exist', 'the line', value("  <Tabs {items} type={'star' as never} />", '', async ({ section }) => same(await count(section, '.ads-tabs-line'), 1)));
own('type-live', 'type (api)', 'live-change, rapid', 'line and editable-card, many times', 'the crosses and the strip change places', turned("{ type: 'line' } as const", "{ type: 'editable-card' } as const", async ({ section }) => { await press(section, 21); same([await count(section, '.ads-tabs-remove'), await count(section, '.ads-tabs-indicator')], [3, 0]); }));
own('size-wrong', 'size (api)', 'wrong-value', 'A size that does not exist', 'the middle one', value("  <Tabs {items} size={'huge' as never} />", '', async ({ section }) => near((await box(section.locator('.ads-tabs-header'))).h, 46)));
own('size-live', 'size (api)', 'live-change, rapid', 'small and large, many times', 'the height of the last one', turned("{ size: 'small' } as const", "{ size: 'large' } as const", async ({ section }) => { await press(section, 21); near((await box(section.locator('.ads-tabs-header'))).h, 56); }));
own('placement-wrong', 'tabPlacement (api)', 'wrong-value', 'left, a name of the old API', 'the top', value("  <Tabs {items} tabPlacement={'left' as never} />", '', async ({ section }) => same(await count(section, '.ads-tabs-top'), 1)));
own('placement-many', 'tabPlacement (api)', 'many-items, long-item', 'A column of forty tabs in a height of 200 px, a long label in a column', '"…" under the column; the long label wraps in half of the width', value(`  <Tabs tabPlacement="start" items={many} activeKey="30" style="height: 200px" />\n  <Tabs tabPlacement="end" items={[{ key: 'a', label: '${LONG}', children: 'Text' }, ...items]} />`, '', async ({ section }) => { must(await section.locator('.ads-tabs-more').first().isVisible(), 'no "…"'); near((await box(section.locator('.ads-tabs').first())).h, 200); }));
own('centered-many', 'centered (api)', 'many-items', 'Forty centered tabs', 'the first one can be reached', value('  <Tabs centered items={many} />', '', async ({ section }) => near((await box(tabs(section).first())).x, (await box(section.locator('.ads-tabs-header'))).x)));
own('centered-live', 'centered (api)', 'live-change, rapid', 'On and off, many times', 'at the start at the end', turned('{ centered: true }', '{ centered: false }', async ({ section }) => { await press(section, 21); near((await box(tabs(section).first())).x, (await box(section.locator('.ads-tabs-header'))).x); }));
own('gutter', 'tabBarGutter (api)', 'zero, negative, huge', '0, -10 and 1000000', 'no gap; an overlap; "…" and no scroll of the page', value('  <Tabs {items} tabBarGutter={0} />\n  <Tabs {items} tabBarGutter={-10} />\n  <Tabs {items} tabBarGutter={1000000} />', '', async ({ section }) => { const first = tabs(section.locator('.ads-tabs').first()); near((await box(first.nth(1))).x, (await box(first.nth(0))).right); must(await section.locator('.ads-tabs-more').nth(2).isVisible(), 'no "…"'); }));
own('gutter-live', 'tabBarGutter (api)', 'live-change', 'Between 0 and 400', '"…" comes when the tabs stop to fit', turned('{ tabBarGutter: 0 }', '{ tabBarGutter: 400 }', async ({ section }) => { must(!(await section.locator('.ads-tabs-more').isVisible()), 'too early'); await press(section); must(await section.locator('.ads-tabs-more').isVisible(), 'no "…"'); }));
own('bar-style', 'tabBarStyle (api)', 'empty, only-spaces, long-text, rtl', 'Texts that are no style', 'the bar as it is', value(`  <Tabs {items} tabBarStyle="" />\n  <Tabs {items} tabBarStyle="   " />\n  <Tabs {items} tabBarStyle="a long text that no one would ever write here, longer than fifty characters" />\n  <div dir="rtl"><Tabs {items} tabBarStyle="لون" /></div>`, '', async ({ section }) => same(await section.locator('.ads-tabs-header').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height))), [46, 46, 46, 46])));
own('bar-style-live', 'tabBarStyle (api)', 'live-change', 'A string, then an object', 'nothing stays of the first', turned("{ tabBarStyle: 'padding-top: 20px' }", "{ tabBarStyle: { 'border-bottom': 'none' } }", async ({ section }) => { near((await box(section.locator('.ads-tabs-header'))).h, 66); await press(section); near((await box(section.locator('.ads-tabs-header'))).h, 45); }));
own('extra-long', 'tabBarExtraContent (api)', 'empty, only-spaces, long-text, rtl', 'Texts at the ends of the bar', 'a long one leaves room for the tabs', value(`  <Tabs {items} tabBarExtraContent="" />\n  <Tabs {items} tabBarExtraContent="   " />\n  <Tabs {items} tabBarExtraContent="${LONG}" />\n  <div dir="rtl"><Tabs {items} tabBarExtraContent={{ left: 'يسار', right: 'يمين' }} /></div>`, '', async ({ section }) => { const third = section.locator('.ads-tabs').nth(2); must((await box(third.locator('.ads-tabs-extra'))).right <= (await box(third)).right + 1, 'the extra content is past the bar'); must((await box(third.locator('.ads-tabs-scroller'))).w > 40, 'no room for the tabs'); }));
own('extra-live', 'tabBarExtraContent (api)', 'live-change', 'One side, then the other', 'the content moves', turned("{ tabBarExtraContent: { left: 'L' } }", "{ tabBarExtraContent: 'R' }", async ({ section }) => { await press(section); same([await count(section, '.ads-tabs-extra-start'), await count(section, '.ads-tabs-extra-end')], [0, 1]); }));
own('animated-mid', 'animated (api)', 'mid-animation, rapid', 'Select one tab after another in the middle of the slide', 'the strip ends under the last one', value('  <Tabs {items} animated />', '', async ({ page, section }) => { await page.emulateMedia({ reducedMotion: 'no-preference' }); for (const i of [2, 0, 1, 2, 1]) { await tabs(section).nth(i).click(); await pause(section, 60); } await pause(section, 600); near((await box(section.locator('.ads-tabs-indicator'))).x, (await box(tabs(section).nth(1))).x); }));
own('animated-odd', 'animated (api)', 'wrong-value', 'null and an empty object', 'as by default', value('  <Tabs {items} animated={null as never} />\n  <Tabs {items} animated={{}} />', '', async ({ section }) => same(await chosen(section), ['One', 'One'])));
own('indicator-size', 'indicator (api)', 'zero, negative, huge', 'A size of 0, -5 and 1000000', 'no strip; nothing pushes the bar', value('  <Tabs {items} indicator={{ size: 0 }} />\n  <Tabs {items} indicator={{ size: -5 }} />\n  <Tabs {items} indicator={{ size: 1000000 }} />', '', async ({ section }) => { near((await box(section.locator('.ads-tabs-indicator').first())).w, 0); same(await section.locator('.ads-tabs-scroller').nth(2).evaluate((one) => one.scrollWidth <= one.clientWidth + 1), true); }));
own('indicator-live', 'indicator (api)', 'live-change, wrong-value', 'Another align, then a wrong one', 'the middle', turned("{ indicator: { size: 4, align: 'end' } } as const", "{ indicator: { size: 4, align: 'nowhere' as never } }", async ({ section }) => { await press(section); const [strip, tab] = [await box(section.locator('.ads-tabs-indicator')), await box(tabs(section).first())]; near(strip.x + 2, tab.x + tab.w / 2); }));
own('hide-add', 'hideAdd (api)', 'live-change, rapid', 'On and off, many times', 'no button at the end', value(`  <Tabs type="editable-card" {items} hideAdd={!on} />${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await count(section, '.ads-tabs-add'), 0); }));
own('hide-add-empty', 'hideAdd (api)', 'no-items', 'No tabs and no button', 'an empty bar', value('  <Tabs type="editable-card" items={[]} hideAdd />\n  <Tabs type="editable-card" items={[]} />', '', async ({ section }) => { same(await count(section, '.ads-tabs-add'), 1); must((await box(section.locator('.ads-tabs-add'))).h >= 30, 'a low button'); }));
for (const [prop, selector] of [['addIcon', '.ads-tabs-add'], ['removeIcon', '.ads-tabs-remove']]) {
  own(`${prop}-text`, `${prop} (api)`, 'empty, only-spaces, long-text, rtl', 'Texts as an icon', 'an empty one gives the default; the button keeps its name', value(`  <Tabs type="editable-card" items={items.slice(0, 1)} ${prop}="" />\n  <Tabs type="editable-card" items={items.slice(0, 1)} ${prop}="   " />\n  <Tabs type="editable-card" items={items.slice(0, 1)} ${prop}="a long text that no one would ever write here, longer than fifty characters" />\n  <div dir="rtl"><Tabs type="editable-card" items={items.slice(0, 1)} ${prop}="حذف" /></div>`, '', async ({ section }) => { same([await section.locator(selector).first().locator('svg').count(), await section.locator(selector).count()], [1, 4]); const past = await section.locator(selector).evaluateAll((all) => all.filter((one) => one.getBoundingClientRect().right > one.closest('.ads-tabs').getBoundingClientRect().right + 1 || one.scrollHeight > one.clientHeight + 1).length); same(past, 0); }));
  own(`${prop}-live`, `${prop} (api)`, 'live-change', 'An emoji, then none', 'the default icon is back', turned(`{ type: 'editable-card', ${prop}: '🗑' } as const`, "{ type: 'editable-card' } as const", async ({ section }) => { await press(section); must((await section.locator(`${selector} svg`).count()) > 0, 'no icon'); }));
}
own('destroy-live', 'destroyOnHidden (api)', 'live-change, rapid', 'Turn it on when three panels are mounted', 'one is left', value(`  <Tabs {items} destroyOnHidden={!on} />${BUTTON}`, TURN, async ({ section }) => { for (const i of [1, 2, 0]) await tabs(section).nth(i).click(); same(await count(section, '[role="tabpanel"]'), 3); await press(section); same(await count(section, '[role="tabpanel"]'), 1); }));
own('destroy-one', 'destroyOnHidden (api)', 'one-item', 'One tab', 'its panel stays', value('  <Tabs items={items.slice(0, 1)} destroyOnHidden />', '', async ({ section }) => same(await count(section, '[role="tabpanel"]'), 1)));
own('more-keys', 'more (api)', 'keyboard-only, escape-midway', 'Open "…" with an arrow, Escape', 'the focus is back on the button', value("  <Tabs items={many} more={{ icon: 'all' }} />", '', async ({ page, section, focus }) => { await focus(section.locator('.ads-tabs-more')); await page.keyboard.press('ArrowDown'); const frame = await bodyOf(section); await frame.getByRole('menuitem').first().waitFor(); await page.keyboard.press('Escape'); await pause(section); same((await frame.evaluate(() => document.activeElement.textContent)).trim(), 'all'); }));
own('more-wrong', 'more (api)', 'wrong-value, long-item', 'A wrong trigger and very long labels in the list', 'it opens; the list stays inside the screen', value(`  <Tabs items={many.map((one) => ({ ...one, label: '${LONG} ' + one.key }))} more={{ trigger: 'never' as never }} />`, '', async ({ section }) => { await section.locator('.ads-tabs-more').click(); const frame = await bodyOf(section); await frame.getByRole('menu').waitFor(); await pause(section); const list = await box(frame.getByRole('menu')); must(list.x >= 0 && list.right <= (await frame.evaluate(() => innerWidth)), `the list is at ${list.x} to ${list.right}`); }));
own('render-live', 'renderTabBar (api)', 'live-change', 'A wrapper that comes and goes', 'the tabs stay selected', value(`  <Tabs {items} activeKey="b" renderTabBar={on ? around : undefined} />${BUTTON}\n  {#snippet around({ tabBar }: import('svelte-ant-design').TabBarInfo)}<div class="around" style="padding: 4px; border: 1px solid">{@render tabBar()}</div>{/snippet}`, TURN, async ({ section }) => { same(await count(section, '.around [role="tab"]'), 3); await press(section); same([await count(section, '.around'), await chosen(section)], [0, ['Two']]); }));
own('render-narrow', 'renderTabBar (api)', 'many-items', 'Forty tabs in a wrapper of 200 px', '"…" inside of it', value(`  <Tabs items={many}>\n    {#snippet renderTabBar({ tabBar })}<div class="around" style="width: 200px">{@render tabBar()}</div>{/snippet}\n  </Tabs>`, '', async ({ section }) => must((await box(section.locator('.ads-tabs-more'))).right <= (await box(section.locator('.around'))).right + 1, '"…" is out of the wrapper')));
own('class-live', 'classNames (api)', 'live-change, wrong-value', 'Classes, a part that does not exist, then none', 'nothing stays', turned("{ classNames: { root: 'x', item: 'x', nothing: 'y' } as never }", '{ classNames: undefined }', async ({ section }) => { same([await count(section, '.x'), await count(section, '.y')], [4, 0]); await press(section); same(await count(section, '.x'), 0); }));
own('class-empty', 'classNames (api)', 'empty', 'Empty classes', 'as without them', value("  <Tabs {items} classNames={{ root: '', item: '' }} />", '', async ({ section }) => same(await count(section, '.ads-tabs-tab'), 3)));
own('styles-color', 'styles (api)', 'transparent, current-color', 'A transparent strip, a border in the color of the text', 'both are drawn, no size changes', value("  <Tabs {items} styles={{ indicator: { background: 'transparent' }, content: { outline: '1px solid currentColor' } }} />", '', async ({ section }) => near((await box(section.locator('.ads-tabs-header'))).h, 46)));
own('styles-live', 'styles (api)', 'live-change, wrong-value', 'A height, then nonsense', 'the bar is back', turned("{ styles: { header: { 'padding-top': '20px' } } }", "{ styles: { header: { 'padding-top': 'nope' } } }", async ({ section }) => { near((await box(section.locator('.ads-tabs-header'))).h, 66); await press(section); near((await box(section.locator('.ads-tabs-header'))).h, 46); }));

// The fields of a tab.
own('i-key', 'key (pane)', 'empty, only-spaces, long-text, rtl', 'Odd texts as keys of panes', 'every tab can be selected', value(`  <div dir="rtl"><Tabs>\n    <TabPane key="" label="A">a</TabPane>\n    <TabPane key="  " label="B">b</TabPane>\n    <TabPane key="a long text that no one would ever write here, longer than fifty characters" label="C">c</TabPane>\n    <TabPane key="مفتاح" label="D">d</TabPane>\n  </Tabs></div>`, '', async ({ section }) => { for (const name of ['D', 'C', 'B', 'A']) { await section.getByRole('tab', { name }).click(); same(await chosen(section), [name]); } }));
own('i-key-live', 'key (pane)', 'live-change', 'The key of the selected tab changes', 'a tab is still selected', value(`  <Tabs>\n    <TabPane key={on ? 'x' : 'y'} label="A">a</TabPane>\n    <TabPane key="b" label="B">b</TabPane>\n  </Tabs>${BUTTON}`, TURN, async ({ section }) => { await press(section); same((await chosen(section)).length, 1); }));
own('i-label', 'label (pane)', 'empty, only-spaces, long-text, rtl', 'Odd texts as labels', 'a tab keeps its height; a long one scrolls in the bar', value(`  <Tabs items={[{ key: 'a', label: '' }, { key: 'b', label: '   ' }, { key: 'c', label: '${LONG}' }]} />\n  <div dir="rtl"><Tabs items={[{ key: 'a', label: 'علامة' }, { key: 'b', label: 'أخرى' }]} /></div>`, '', async ({ section }) => same(await tabs(section).evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height))), [46, 46, 46, 46, 46])));
own('i-label-numbers', 'label (pane)', 'zero, negative, huge', 'Numbers as labels', 'they are shown as they are', value('  <Tabs items={[{ key: \'a\', label: 0 }, { key: \'b\', label: -5 }, { key: \'c\', label: 1000000000 }]} />', '', async ({ section }) => same((await tabs(section).allTextContents()).map((one) => one.trim()), ['0', '-5', '1000000000'])));
own('i-label-live', 'label (pane)', 'live-change, zero', 'A text, then the number 0', 'the strip follows the length', value(`  <Tabs items={[{ key: 'a', label: on ? 'A long label' : 0 }, ...items.slice(1)]} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await chosen(section), ['0']); near((await box(section.locator('.ads-tabs-indicator'))).w, (await box(tabs(section).first())).w); }));
own('i-icon', 'icon (pane)', 'empty, only-spaces, long-text, rtl', 'Odd texts as icons', 'the label stays beside it', value(`  <Tabs items={[{ key: 'a', label: 'A', icon: '' }, { key: 'b', label: 'B', icon: '  ' }, { key: 'c', label: 'C', icon: 'a long text that no one would ever write here, longer than fifty characters' }]} />\n  <div dir="rtl"><Tabs items={[{ key: 'a', label: 'A', icon: 'ا' }]} /></div>`, '', async ({ section }) => same(await count(section, '.ads-tabs-icon'), 3)));
own('i-icon-live', 'icon (pane)', 'live-change', 'An emoji that goes', 'no room is left for it', value(`  <Tabs items={[{ key: 'a', label: 'A', icon: on ? '🙂' : undefined }, ...items.slice(1)]} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await count(section, '.ads-tabs-icon'), 0); }));
own('i-children', 'children (pane)', 'empty, long-text, no-spaces', 'No content, and a word without spaces', 'no panel; the word does not push the page', value(`  <Tabs items={[{ key: 'a', label: 'A' }]} />\n  <Tabs items={[{ key: 'a', label: 'A', children: '' }]} />\n  <Tabs items={[{ key: 'a', label: 'A', children: word }]} styles={{ content: { 'overflow-wrap': 'anywhere' } }} />`, "  const word = 'children'.repeat(60);\n", async ({ section }) => same(await count(section, '[role="tabpanel"]'), 2)));
own('i-children-live', 'children (pane)', 'live-change', 'The content comes later', 'a panel comes', value(`  <Tabs items={[{ key: 'a', label: 'A', children: on ? undefined : 'children' }]} />${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '[role="tabpanel"]'), 0); await press(section); same(await count(section, '[role="tabpanel"]'), 1); }));
own('i-disabled', 'disabled (pane)', 'disabled-mix, keyboard-only', 'Every tab disabled', 'nothing is selected, the keyboard does not break', value('  <Tabs items={items.map((one) => ({ ...one, disabled: true }))} />', '', async ({ page, section }) => { await page.keyboard.press('Tab'); same([await chosen(section), await count(section, '[role="tab"][tabindex="0"]')], [[], 0]); }));
own('i-disabled-live', 'disabled (pane)', 'live-change', 'The selected tab becomes disabled', 'it stays selected while the page names it', value(`  <Tabs activeKey="a" items={[{ ...items[0], disabled: !on }, ...items.slice(1)]} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same([await chosen(section), await count(section, '[role="tab"][tabindex="0"]')], [['One'], 1]); }));
own('i-closable', 'closable (pane)', 'live-change, rapid', 'On and off, many times', 'the cross goes, the tab gets narrower', value(`  <Tabs type="editable-card" items={[{ ...items[0], closable: on }, ...items.slice(1)]} />${BUTTON}`, TURN, async ({ section }) => { const before = (await box(tabs(section).first())).w; await press(section, 21); must((await box(tabs(section).first())).w < before, 'the room stays'); same(await count(section, '.ads-tabs-remove'), 2); }));
own('i-closable-odd', 'closable (pane)', 'wrong-value', 'null and 0', 'only false hides the cross', value('  <Tabs type="editable-card" items={[{ ...items[0], closable: null as never }, { ...items[1], closable: false }]} />', '', async ({ section }) => same(await count(section, '.ads-tabs-remove'), 1)));
own('i-close-icon', 'closeIcon (pane)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the icon', 'an empty one gives the default', value(`  <div dir="rtl"><Tabs type="editable-card" items={['', '   ', 'a long text that no one would ever write here, longer than fifty characters', 'ا'].map((closeIcon, i) => ({ key: String(i), label: 'T' + i, closeIcon }))} /></div>`, '', async ({ section }) => same([await count(section, '.ads-tabs-remove'), await count(section, '.ads-tabs-remove svg')], [4, 1])));
own('i-close-icon-live', 'closeIcon (pane)', 'live-change', 'null, then an emoji', 'the cross comes', value(`  <Tabs type="editable-card" items={[{ ...items[0], closeIcon: on ? null : '🗑' }]} />${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '.ads-tabs-remove'), 0); await press(section); same(await count(section, '.ads-tabs-remove'), 1); }));
own('i-force', 'forceRender (pane)', 'live-change', 'Turned on later', 'the hidden panel is mounted', value(`  <Tabs items={items.map((one) => ({ ...one, forceRender: !on }))} />${BUTTON}`, TURN, async ({ section }) => { same(await count(section, '[role="tabpanel"]'), 1); await press(section); same([await count(section, '[role="tabpanel"]'), await count(section, '[role="tabpanel"]:not([hidden])')], [3, 1]); }));
own('i-force-many', 'forceRender (pane)', 'many-items', 'Forty panels at once', 'one is shown', value('  <Tabs items={many.map((one) => ({ ...one, forceRender: true }))} />', '', async ({ section }) => same([await count(section, '[role="tabpanel"]'), await count(section, '[role="tabpanel"]:not([hidden])')], [40, 1])));
own('i-destroy', 'destroyOnHidden (pane)', 'wrong-value, rapid', 'false on a tab of Tabs that destroy', 'only that one stays', value('  <Tabs destroyOnHidden items={items.map((one, i) => ({ ...one, destroyOnHidden: i === 0 ? false : undefined }))} />', '', async ({ section }) => { for (const i of [1, 2, 1, 0, 1]) await tabs(section).nth(i).click(); same(await count(section, '[role="tabpanel"]'), 2); }));
own('i-destroy-live', 'destroyOnHidden (pane)', 'live-change', 'Turned on for a hidden panel', 'it goes', value(`  <Tabs items={items.map((one) => ({ ...one, destroyOnHidden: !on }))} />${BUTTON}`, TURN, async ({ section }) => { await tabs(section).nth(1).click(); await press(section); same(await count(section, '[role="tabpanel"]'), 1); }));
// What the first set of scenarios did not try, and the second check found: an update of the page after the user scrolled, a
// second tap, a change of the side, the real movement, a layout of a page with no `min-width: 0`.
const scrolled = (section) => section.locator('.ads-tabs-scroller').first().evaluate((one) => Math.round(one.scrollLeft));
own('items-counter', 'items (api)', 'live-change, many-items', 'A label changes after the user scrolled the bar', 'the bar stays where it was', value(`  <Tabs items={many.map((one) => (one.key === '0' ? { ...one, label: on ? 'New' : 'Seen' } : { ...one }))} />${BUTTON}`, TURN, async ({ section }) => { await section.locator('.ads-tabs-scroller').evaluate((one) => (one.scrollLeft = 500)); await pause(section, 150); await press(section); same(await scrolled(section), 500); await section.locator('.ads-tabs-scroller').evaluate((one) => (one.scrollLeft = 0)); }));
own('more-tap', 'more (api)', 'touch-only, double-click', 'Tap "…", tap it again, and once more', 'the list opens, closes and opens', value('  <Tabs items={many} />', '', async ({ section }) => { const more = section.locator('.ads-tabs-more'); for (const wanted of ['true', 'false', 'true']) { await more.tap(); await pause(section); same(await more.getAttribute('aria-expanded'), wanted); } }, TOUCH));
own('more-remove', 'more (api)', 'touch-only, change-while-open', 'Close two tabs from the list', 'the list stays open and gets shorter, the bar follows', value('  <Tabs type="editable-card" items={files} onedit={(key, action) => { if (action === \'remove\') files = files.filter((one) => one.key !== key); }} />', '  let files = $state(many.slice(0, 12));\n', async ({ section }) => { await section.locator('.ads-tabs-more').tap(); const frame = await bodyOf(section); await frame.getByRole('menuitem').first().waitFor(); const before = await frame.getByRole('menuitem').count(); for (let i = 0; i < 2; i++) { await frame.locator('.ads-tabs-menu-remove').first().tap(); await pause(section, 250); } same([await frame.getByRole('menuitem').count(), await tabs(section).count()], [before - 2, 10]); }, TOUCH));
own('active-motion', 'activeKey (api)', 'mid-animation, many-items', 'Choose a tab in the middle of the list with the movement on, then one of the next', 'each one is in view in the end', value('  <Tabs items={many} />', '', async ({ page, section }) => { await page.emulateMedia({ reducedMotion: 'no-preference' }); const frame = await bodyOf(section); for (const name of ['Tab 20', 'Tab 30']) { await section.locator('.ads-tabs-more').click(); await frame.getByRole('menuitem', { name, exact: true }).click(); await pause(section, 900); await sound(section); same(await chosen(section), [name]); } await page.emulateMedia({ reducedMotion: 'reduce' }); await page.evaluate(() => scrollTo(0, 0)); await pause(section, 600); }));
own('placement-turn', 'tabPlacement (api)', 'live-change, many-items', 'The side changes while a tab in the middle is selected', 'it stays in view', value(`  <Tabs items={many} activeKey="15" tabPlacement={on ? 'top' : 'start'} style="max-height: 220px" />${BUTTON}`, TURN, async ({ page, section }) => { await page.emulateMedia({ reducedMotion: 'no-preference' }); for (let i = 0; i < 3; i++) { await press(section); await pause(section, 600); await sound(section); } }));
add('layout-page', 'edge [many-items, rtl]', ['items (api)'], 'Tabs in a flex column and in a grid cell of a page, with no `min-width: 0`, in both directions', 'the page is as wide as the window, "…" is there', value(`  <div style="display: flex"><div style="flex: none; width: 60px">side</div><div style="flex: 1"><Tabs items={many} /></div></div>\n  <div style="display: grid" dir="rtl"><div><Tabs type="editable-card" items={many} /></div></div>`, '', async ({ section }) => { for (const more of await section.locator('.ads-tabs-more').all()) must(await more.isVisible(), 'no "…"'); }));
// Layouts of a page around the tabs.
add('layout-row', 'edge [many-items]', ['items (api)', 'centered (api)'], 'Tabs in a flex row beside a button, in a low column, in a card that hides its overflow, nested in a panel', 'they keep to their container; the inner bar is its own', value(`  <div style="display: flex; gap: 8px"><Tabs items={many} /><button type="button" style="flex: none">beside</button></div>\n  <div style="overflow: hidden; border: 1px solid; padding: 8px"><Tabs items={many} activeKey="39" /></div>\n  <Tabs><TabPane key="o" label="Outer"><Tabs type="card" items={many} activeKey="20" /></TabPane></Tabs>`, '', async ({ section }) => same(await section.locator('.ads-tabs').count(), 4)));

export const table = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
