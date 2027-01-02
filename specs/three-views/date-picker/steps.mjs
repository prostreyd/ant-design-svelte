// The steps of the scenarios of DatePicker and DateRangePicker (cases.md), run by `npm run three-views:cases`. A step that
// finds something else than the scenario expects throws, and the report names it. The examples at rest were looked at in all
// ten views (blocks.md), so most scenarios run in the two or four that differ most.
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
const pause = (section, time = 150) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const css = (locator, name) => locator.evaluate((one, key) => getComputedStyle(one)[key], name);
const texts = async (locator) => (await locator.allInnerTexts()).map((one) => one.trim());
/** The texts of the inputs that are longer than the room for them; `scrollWidth` is a whole number and misses a part of a pixel, which already brings the ellipsis. */
const cutTexts = (inputs) => inputs.evaluateAll((all) => all.filter((one) => {
  const style = getComputedStyle(one);
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = style.font;
  const room = one.getBoundingClientRect().width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  return one.scrollWidth > one.clientWidth || pen.measureText(one.value || one.placeholder).width > room;
}).map((one) => one.value || one.placeholder));
/** The heights of a field of each size: a screen under 400 px has smaller ones (specs/narrow-screens.md). */
const heights = (view) => (view.width < 400 ? { large: 36, medium: 28, small: 24 } : { large: 40, medium: 32, small: 24 });

const roots = (section) => section.locator('.ads-picker');
const input = (section, n = 0, end = 0) => roots(section).nth(n).locator('input').nth(end);
const panel = (scope) => scope.locator('.ads-picker-popup:visible');
const days = (scope) => panel(scope).locator('.ads-picker-cell-in-view');
const day = (scope, text) => days(scope).filter({ hasText: new RegExp(`^${text}$`) }).first();
const column = (scope, name) => panel(scope).locator(`[data-ads-column="${name}"]`);
const tagsOf = (section, n = 0) => roots(section).nth(n).locator('.ads-picker-tag');
const isOpen = async (scope) => (await panel(scope).count()) > 0;
const widths = (section) => roots(section).evaluateAll((all) => all.map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));

/** What must hold at any moment: for every field, and for the panel that is open. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const field of document.querySelectorAll(`${where} .ads-picker`)) {
      const r = field.getBoundingClientRect();
      if (!r.width) continue;
      const parent = field.parentElement.getBoundingClientRect();
      if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the field is past its container');
      if (!field.matches('.ads-picker-multiple') && r.height > 41) out.push(`the field is ${r.height} px high`);
      for (const part of field.querySelectorAll('.ads-picker-prefix, .ads-picker-suffix, .ads-picker-clear, .ads-picker-separator, .ads-picker-tag, .ads-picker-end')) {
        const p = part.getBoundingClientRect();
        if (!p.width || getComputedStyle(part).visibility === 'hidden') continue;
        if (p.right > r.right + 1 || p.left < r.left - 1 || p.top < r.top - 1 || p.bottom > r.bottom + 1) out.push(`${part.className.split(' ')[0]} is out of the field`);
      }
      if (!field.matches('.ads-picker-multiple')) for (const one of field.querySelectorAll('input')) if (one.getBoundingClientRect().width < 12) out.push('no room for the date');
    }
    for (const popup of document.querySelectorAll('.ads-picker-popup')) {
      const r = popup.getBoundingClientRect();
      if (!r.width || getComputedStyle(popup).visibility === 'hidden') continue;
      if (r.left < -1 || r.right > innerWidth + 1) out.push(`the panel is past the screen (${Math.round(r.left)} to ${Math.round(r.right)})`);
      // A panel with a time on a phone is higher than the room on either side of its field (specs/date-picker.md, the three
      // views check): the page scrolls to the rest of it. A panel that has room stands whole on the screen.
      const anchor = [...document.querySelectorAll('.ads-picker-open')].find((one) => one.getBoundingClientRect().width)?.getBoundingClientRect();
      const room = anchor ? Math.max(anchor.top, innerHeight - anchor.bottom) : innerHeight;
      const reached = r.top + scrollY >= -1 && r.bottom + scrollY <= document.documentElement.scrollHeight + 1;
      if ((r.top < -1 || r.bottom > innerHeight + 1) && !(r.height + 8 > room && reached)) out.push(`the panel is above or under the screen (${Math.round(r.top)} to ${Math.round(r.bottom)} of ${innerHeight})`);
      for (const one of popup.querySelectorAll('*')) {
        const style = getComputedStyle(one);
        if (one.closest('.ads-picker-time-column, .ads-picker-sr, .ads-picker-cell-inner > *') || style.visibility === 'hidden') continue;
        const p = one.getBoundingClientRect();
        if (p.width && (p.right > r.right + 1 || p.left < r.left - 1 || (p.bottom > r.bottom + 1 && !one.closest('.ads-picker-presets > *')))) out.push(`${(one.className.baseVal ?? one.className).split(' ')[0] || one.tagName} is out of the panel`);
        if (one.matches('.ads-picker-extra, .ads-picker-title, .ads-picker-presets, .ads-picker-time-title') && style.overflowX !== 'hidden' && one.scrollWidth > one.clientWidth + 1) out.push(`a text goes out of ${one.className.split(' ')[0]}`);
      }
      for (const cell of popup.querySelectorAll('.ads-picker-cell-inner')) {
        const own = cell.getBoundingClientRect();
        const td = cell.parentElement.getBoundingClientRect();
        if (own.width > td.width + 1) { out.push('the content of a cell covers its neighbours'); break; }
      }
    }
    return [...new Set(out)].slice(0, 6);
  }, selector);
  same(faults, []);
};

const LIVE = '[data-three-views-current] .demo-pre';
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await run({ ...context, demo });
    await pause(context.section);
    await sound(context.scope, LIVE);
  }
});

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, DatePicker, DateRangePicker, SpaceCompact, Input } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the field of any phone and goes on';
  const WORD = 'W'.repeat(80);
  const at = (day: number, hour = 0, minute = 0) => new Date(2026, 5, day, hour, minute);
  const BAD = new Date(NaN);
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; box-sizing: border-box; width: 100%; max-width: 420px; padding: 8px; }
</style>`;
const value = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: svelte(markup, script),
  views,
  run: async (context) => {
    await run(context);
    await pause(context.section);
    await sound(context.scope, '#app');
  }
});
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <button type="button" data-turn onclick={() => (on = !on)}>turn</button>';
/** Presses the button of the page without a pointer, so that an open panel stays open. */
const press = async (section, times = 1) => {
  await section.locator('[data-turn]').evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section);
};
const D = (props) => `  <DatePicker aria-label="F" ${props} />`;
const R = (props) => `  <DateRangePicker aria-label="F" ${props} />`;
const open = async (section, n = 0, end = 0) => {
  await input(section, n, end).click();
  await pause(section, 200);
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const table = (names, name = 'api') => names.map((one) => `${one} (${name})`);

// ---- Every example ----
const EXAMPLES = {
  basic: [table(['value']), 'an empty field and a line', 1],
  pickers: [table(['picker']), 'a field for each of the four', 4],
  format: [table(['format', 'inputReadOnly', 'value']), 'today, written in three ways', 3],
  time: [[...table(['showTime', 'needConfirm', 'showNow', 'format']), ...table(['format', 'hourStep', 'minuteStep', 'secondStep', 'use12Hours', 'showSecond', 'defaultOpenValue'], 'time')], 'three empty fields', 3],
  'disabled-dates': [[...table(['disabledDate', 'disabledTime', 'minDate', 'maxDate']), 'hideDisabledOptions (time)', 'format (time)'], 'three empty fields', 3],
  confirm: [table(['needConfirm', 'extraFooter']), 'an empty field', 1],
  presets: [table(['presets']), 'an empty field and a line', 1],
  multiple: [table(['multiple', 'maxTagCount', 'maxTagPlaceholder', 'tagRender', 'order', 'value']), 'tags, folded in the second and the third field', 4],
  range: [table(['value'], 'range'), 'two ends, both empty', 1],
  'range-pickers': [[...table(['picker', 'showTime']), 'presets (range)', 'disabledTime (range)'], 'three empty ranges', 3],
  'range-ends': [table(['allowEmpty', 'disabled', 'disabledDate', 'order', 'separator', 'placeholder'], 'range'), 'a disabled start is gray', 4],
  'field-states': [table(['disabled', 'inputReadOnly', 'allowClear', 'placeholder']), 'a gray field, no cross in the third, an own one in the fourth', 4],
  sizes: [table(['size']), 'three heights, a date and a range of each are equal', 6],
  variants: [table(['variant']), 'a frame, a fill, nothing, a line', 4],
  status: [table(['status']), 'red and yellow', 2],
  icons: [table(['prefix', 'suffix', 'prevIcon', 'nextIcon', 'superPrevIcon', 'superNextIcon']), 'an own icon, none, the calendar', 3],
  cells: [table(['cellRender']), 'an empty field', 1],
  panel: [table(['open', 'pickerValue', 'mode', 'showWeek', 'placement', 'container']), 'four fields and a button', 4],
  locale: [[...table(['locale']), ...table(['calendar', 'texts', 'patterns'], 'locale')], 'Russian and Chinese', 3],
  events: [[], 'an empty field', 1],
  compact: [[], 'the three are joined', 1],
  semantic: [table(['classNames', 'styles']), 'a round field with a blue icon', 1]
};
for (const [block, [props, holds, count]] of Object.entries(EXAMPLES)) {
  const covers = [block, ...props];
  add(`${block}-1`, 'typical', covers, 'Look at the example', holds, look(block, async ({ demo }) => same(await roots(demo).count(), count)));
  add(`${block}-2`, 'typical', covers, 'Open every panel in turn and close it by Escape', 'each panel is on the screen, no field changes its size', look(block, async ({ demo, scope, page }) => {
    // On a phone the compact block takes its column once the page is alive.
    await pause(demo, 400);
    const before = await widths(demo);
    for (let i = 0; i < before.length; i++) {
      const free = roots(demo).nth(i).locator('input:enabled').first();
      if (!(await free.count())) continue;
      await roots(demo).nth(i).scrollIntoViewIfNeeded();
      await free.click();
      await pause(demo, 200);
      must(await isOpen(scope), `panel ${i + 1} did not open`);
      try { await sound(scope, LIVE); } catch (error) { throw new Error(`panel ${i + 1}: ${error.message}`); }
      same(await widths(demo), before);
      await page.keyboard.press('Escape');
      await pause(demo, 200);
      must(!(await isOpen(scope)), `panel ${i + 1} did not close`);
    }
  }, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site while the last panel is open', 'the field and the panel take the colors of the other theme', look(block, async ({ demo, page, view }) => {
    await demo.locator('.ads-picker input:enabled').last().click();
    await pause(demo, 200);
    await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark');
  }));
  add(`${block}-4`, 'edge [rtl]', covers, 'The example in `dir="rtl"`, the first panel open', 'the parts are mirrored', look(block, async ({ demo, scope }) => {
    await demo.evaluate((one) => one.setAttribute('dir', 'rtl'));
    await demo.locator('.ads-picker input:enabled').first().click();
    await pause(demo, 200);
    must(await isOpen(scope), 'the panel did not open');
  }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only]', [block], 'Every field focused in forced colors', 'an outline is drawn around each', look(block, async ({ demo, page, focus }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const all = demo.locator('.ads-picker:not(.ads-picker-disabled)');
    for (let i = 0; i < (await all.count()); i++) {
      await focus(all.nth(i).locator('input:enabled').first());
      same(await css(all.nth(i), 'outlineStyle'), 'solid');
    }
  }));
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), the first panel open', 'nothing is cut or overlapping', look(block, async ({ page, view, demo }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await demo.locator('.ads-picker input:enabled').first().click();
    await pause(demo, 200);
  }));
  add(`${block}-7`, 'edge [keyboard-only, escape-midway, tab-back, rapid]', covers, 'Down, Right, Down, Escape, Tab, Shift+Tab on the first field', 'the value stays, the panel is closed, the focus is back', look(block, async ({ demo, page, focus, scope }) => {
    const first = demo.locator('.ads-picker input:enabled').first();
    const before = await first.inputValue();
    await focus(first);
    await page.keyboard.press('ArrowDown');
    await pause(demo, 250);
    must(await panel(scope).evaluate((one) => one.contains(document.activeElement)), 'Down did not go into the panel');
    for (const key of ['ArrowRight', 'ArrowDown', 'Escape']) await page.keyboard.press(key);
    await pause(demo, 250);
    must(!(await isOpen(scope)), 'open after Escape');
    must(await first.evaluate((one) => one.closest('.ads-picker').contains(document.activeElement)), 'the focus did not return');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    must(await first.evaluate((one) => one.closest('.ads-picker').contains(document.activeElement)), 'the focus is not back');
    same(await first.inputValue(), before);
  }));
}

// ---- What a person does in the examples ----
add('basic-pick', 'typical', ['basic', 'value (api)'], 'Pick the 15th, open the panel again', 'the date is in the field and marked in the panel', look('basic', async ({ demo, scope }) => {
  const before = await widths(demo);
  await open(demo); await day(scope, 15).click(); await pause(demo, 250);
  must(/-15$/.test(await input(demo).inputValue()), 'no date'); same(await widths(demo), before);
  await open(demo); same(await texts(panel(scope).locator('.ads-picker-cell-selected')), ['15']);
}, PRESSED));
add('basic-type', 'edge [wrong-value, rapid]', ['basic', 'value (api)'], 'Type a day that its month does not have, press Tab', 'the text is thrown away', look('basic', async ({ demo, page }) => { await open(demo); await page.keyboard.type('2026-02-30'); await page.keyboard.press('Tab'); same(await input(demo).inputValue(), ''); }));
add('basic-climb', 'typical', ['basic'], 'Year, decade, then down again to the days', 'every panel is as wide as the one of days and on the screen', look('basic', async ({ demo, scope }) => {
  await open(demo);
  const w = (await box(panel(scope))).w;
  await panel(scope).locator('.ads-picker-title-button').last().click(); await sound(scope, LIVE); near((await box(panel(scope))).w, w);
  await panel(scope).locator('.ads-picker-title-button').click(); await sound(scope, LIVE); near((await box(panel(scope))).w, w);
  await days(scope).first().click(); await days(scope).first().click();
  must(await panel(scope).locator('.ads-picker-panel-date').count(), 'not back at the days');
}));
add('pickers-pick', 'typical', ['pickers', 'picker (api)'], 'Pick in each of the four', 'a week, a month, a quarter, a year', look('pickers', async ({ demo, scope }) => {
  for (let i = 0; i < 4; i++) { await roots(demo).nth(i).scrollIntoViewIfNeeded(); await open(demo, i); await days(scope).nth(2).click(); await pause(demo, 250); must(await input(demo, i).inputValue(), `field ${i + 1} is empty`); }
}));
add('format-read', 'edge [long-item]', ['format', 'format (api)'], 'Read the three dates', 'each text is whole', look('format', async ({ demo }) => { same(await cutTexts(demo.locator('.ads-picker input')), []); }, ['320-light', '390-light', '768-light', '1024-light', '1100-light', '1440-light']));
add('time-pick', 'typical', ['time', 'showTime (api)', 'needConfirm (api)'], 'A day, an hour, OK', 'the value comes with OK', look('time', async ({ demo, scope }) => {
  await open(demo); await day(scope, 15).click(); await column(scope, 'hour').getByText('02', { exact: true }).click(); await pause(demo);
  must((await demo.getByRole('status').first().innerText()).includes('nothing'), 'taken before OK');
  await panel(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo, 250);
  must((await demo.getByRole('status').first().innerText()).includes('02:00:00'), 'not taken');
}, PRESSED));
add('time-read', 'edge [long-item]', ['time', 'showTime (api)'], 'A date with its time stands in the field', 'the whole text can be read', look('time', async ({ demo, scope }) => {
  await open(demo); await day(scope, 15).click(); await panel(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo);
  same(await cutTexts(input(demo)), []);
}));
add('dates-weekend', 'edge [disabled-mix, double-click]', ['disabled-dates', 'disabledDate (api)'], 'Press a Saturday twice', 'nothing is chosen, the panel stays', look('disabled-dates', async ({ demo, scope }) => { await open(demo); await panel(scope).locator('.ads-picker-cell-disabled').first().dblclick({ force: true }); must(await isOpen(scope), 'closed'); same(await input(demo).inputValue(), ''); }));
add('confirm-ok', 'typical', ['confirm', 'needConfirm (api)', 'extraFooter (api)'], 'Pick a day, press OK', 'the day is confirmed under the field', look('confirm', async ({ demo, scope }) => { await open(demo); await day(scope, 15).click(); await panel(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo); must((await demo.getByRole('status').innerText()).includes('15'), 'not confirmed'); }));
add('presets-pick', 'typical', ['presets', 'presets (api)'], 'Press "In a week"', 'the date is in the field', look('presets', async ({ demo, scope }) => { await open(demo); await panel(scope).getByRole('button', { name: 'In a week' }).click(); await pause(demo); must(await input(demo).inputValue(), 'empty'); }));
add('multiple-pick', 'typical', ['multiple', 'multiple (api)', 'order (api)'], 'Add six dates, remove the first by its cross', 'the tags wrap, the panel follows the field', look('multiple', async ({ demo, scope }) => {
  await open(demo);
  for (const one of [20, 21, 22, 23, 24, 26]) await day(scope, one).click();
  await pause(demo, 250); same(await tagsOf(demo).count(), 8); await sound(scope, LIVE);
  const f = await box(roots(demo).first()); const p = await box(panel(scope));
  must(p.y >= f.bottom - 1 || p.bottom <= f.y + 1, 'the panel covers the field');
  await tagsOf(demo).first().getByRole('button').click(); await pause(demo); same(await tagsOf(demo).count(), 7);
}, PRESSED));
add('multiple-back', 'edge [rapid, keyboard-only]', ['multiple'], 'Backspace four times in the first field', 'no tag is left, the hint is back', look('multiple', async ({ demo, page, focus }) => { await focus(input(demo)); for (let i = 0; i < 4; i++) await page.keyboard.press('Backspace'); same(await tagsOf(demo).count(), 0); }));
add('range-pick', 'typical', ['range', 'value (range)'], 'Pick the 10th and the 20th', 'a range under the field, closed', look('range', async ({ demo, scope }) => {
  await open(demo); await day(scope, 10).click(); await pause(demo); must(await isOpen(scope), 'closed after one end'); await day(scope, 20).click(); await pause(demo, 250);
  must(!(await isOpen(scope)), 'open after two ends'); must(/-10$/.test(await input(demo, 0, 0).inputValue()) && /-20$/.test(await input(demo, 0, 1).inputValue()), 'wrong ends');
  same(await cutTexts(roots(demo).first().locator('input')), []);
}, PRESSED));
add('range-shade', 'middle', ['range'], 'The range is chosen, the panel is open again', 'the days between are shaded', look('range', async ({ demo, scope }) => { await open(demo); await day(scope, 10).click(); await day(scope, 20).click(); await pause(demo, 250); await open(demo); must((await panel(scope).locator('.ads-picker-cell-in-range').count()) === 9, 'not nine days'); }));
add('range-time', 'typical', ['range-pickers', 'showTime (api)'], 'Both ends with a time', 'both texts can be read', look('range-pickers', async ({ demo, scope }) => {
  await open(demo, 1);
  for (const one of [10, 20]) { await day(scope, one).click(); await column(scope, 'hour').getByText('10', { exact: true }).click(); await panel(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo, 250); }
  same(await cutTexts(roots(demo).nth(1).locator('input')), []);
}, [...PRESSED, '1024-light', '1100-light']));
add('texts-range-ends', 'typical', ['range-ends', 'placeholder (range)'], 'Look at the texts of the fields', 'each can be read whole', look('range-ends', async ({ demo }) => same(await cutTexts(demo.locator('.ads-picker input')), []), ['320-light', '390-dark', '768-light', '1024-light', '1100-light', '1440-dark']));
add('texts-locale', 'typical', ['locale', 'locale (api)'], 'Look at the texts of the fields', 'each can be read whole', look('locale', async ({ demo }) => same(await cutTexts(demo.locator('.ads-picker input')), []), ['320-light', '390-dark', '768-light', '1024-light', '1100-light', '1440-dark']));
add('range-fixed', 'edge [disabled-mix]', ['range-ends', 'disabled (range)'], 'Look at the disabled end', 'it is gray, the other is not', look('range-ends', async ({ demo }) => { const [a, b] = [await css(input(demo, 1, 0), 'color'), await css(input(demo, 1, 1), 'color')]; must(a !== b, `both ends are ${a}`); }));
add('range-week', 'typical', ['range-ends', 'disabledDate (range)'], 'Pick the 10th as the start of a short trip', 'the 17th is disabled, the 16th is not', look('range-ends', async ({ demo, scope }) => { await roots(demo).nth(2).scrollIntoViewIfNeeded(); await open(demo, 2); await day(scope, 10).click(); await pause(demo); same([await day(scope, 16).getAttribute('aria-disabled'), await day(scope, 17).getAttribute('aria-disabled')], [null, 'true']); }));
add('states-clear', 'typical', ['field-states', 'allowClear (api)'], 'Press the own cross', 'the field is empty and keeps its size, the panel is closed', look('field-states', async ({ demo, scope }) => { const before = await widths(demo); await roots(demo).nth(3).getByRole('button').click(); await pause(demo); same(await input(demo, 3).inputValue(), ''); same(await widths(demo), before); must(!(await isOpen(scope)), 'open'); }));
add('sizes-height', 'typical', ['sizes', 'size (api)'], 'Measure the six fields', 'a date and a range of one size are equal', look('sizes', async ({ demo, view }) => { const h = heights(view); same((await widths(demo)).map(([, one]) => one), [h.large, h.large, h.medium, h.medium, h.small, h.small]); }));
add('icons-press', 'typical', ['icons', 'suffix (api)'], 'Press the own icon', 'the panel opens', look('icons', async ({ demo, scope }) => { await roots(demo).first().locator('.ads-picker-suffix').click(); await pause(demo); must(await isOpen(scope), 'closed'); }));
add('icons-arrows', 'typical', ['icons', 'nextIcon (api)', 'superNextIcon (api)'], 'Press the four own arrows', 'the panel is back at its month', look('icons', async ({ demo, scope }) => { await roots(demo).nth(2).scrollIntoViewIfNeeded(); await open(demo, 2); const title = () => panel(scope).locator('.ads-picker-title').innerText(); const before = await title(); for (const one of ['next', 'super-next', 'prev', 'super-prev']) await panel(scope).locator(`.ads-picker-header-${one}`).click(); same(await title(), before); }));
add('panel-button', 'typical', ['panel', 'open (api)', 'pickerValue (api)'], 'Open the panel from the page, go to the next month', 'July 2026; the next opening by a press is counted', look('panel', async ({ demo, scope, page }) => { await demo.getByRole('button', { name: 'Open the panel' }).click(); await pause(demo, 250); must(await isOpen(scope), 'closed'); must((await panel(scope).locator('.ads-picker-title').innerText()).includes('Jun'), 'not June'); await panel(scope).locator('.ads-picker-header-next').click(); const said = await demo.getByRole('status').innerText(); must(said.includes('2026-7'), 'not told'); await page.keyboard.press('Escape'); await pause(demo, 250); await open(demo); const count = await demo.getByRole('status').innerText(); must(count.includes('Opened 1 time,'), count); }));
add('events-order', 'typical', ['events'], 'Pick, then clear, then leave', 'the calls stand in the list', look('events', async ({ demo, scope, page }) => { await open(demo); await day(scope, 15).click(); await pause(demo, 250); await roots(demo).getByRole('button').click(); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); must((await texts(demo.locator('li'))).some((one) => one.includes('onclear')), 'no onclear'); }));
add('compact-focus', 'edge [keyboard-only]', ['compact'], 'The keyboard focus on the field in the block', 'its frame is over the neighbours', look('compact', async ({ demo, focus }) => { await focus(input(demo)); must(Number(await css(roots(demo).first(), 'zIndex')) >= 3, 'under the neighbours'); }));

const ratio = (scope, a, b) => scope.evaluate(([one, two]) => { const lum = (c) => { const [r, g, bl] = c.match(/[\d.]+/g).map(Number).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; }; const [x, y] = [lum(one), lum(two)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }, [a, b]);
add('status-focus', 'edge [keyboard-only]', ['status', 'status (api)'], 'The keyboard focus on the fields with a status', 'an outline, or a border that changes by 3:1', look('status', async ({ demo, scope, focus }) => {
  for (const n of [0, 1]) {
    const before = await css(roots(demo).nth(n), 'borderBottomColor');
    await focus(input(demo, n));
    await pause(demo, 250);
    const after = await css(roots(demo).nth(n), 'borderBottomColor');
    must((await css(roots(demo).nth(n), 'outlineStyle')) === 'solid' || (await ratio(scope, before, after)) >= 3, `field ${n + 1}: the border stays ${after}, no outline`);
  }
}));

// ---- Values that no example has, in the playground (a production build: a wrong value gives the default) ----
const lines = (all) => all.join('\n');
own('v-value', 'value (api)', 'wrong-value, huge, empty', 'An invalid date, a text, an empty one, undefined, the years 5 and 12026', 'the wrong ones are empty fields, no error', value(lines([D('value={BAD}'), D("value={'2026' as never}"), D('value={undefined}'), D("value={'' as never}"), D('value={new Date(-62000000000000)}'), D('value={new Date(12026, 0, 1)}')]), '', async ({ section, scope }) => { same(await input(section).inputValue(), ''); await open(section); await day(scope, 3).click(); }));
own('v-value-live', 'value (api)', 'live-change, change-while-open', 'The page changes the value while the panel is open', 'the field and the mark follow', value(`${D('value={on ? at(3) : at(9)}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await input(section).inputValue(), '2026-06-09'); same(await texts(panel(scope).locator('.ads-picker-cell-selected')), ['9']); }));
own('v-picker', 'picker (api)', 'wrong-value, live-change, change-while-open', 'year, then a kind that does not exist, with the panel open', 'the days', value(`${D("value={at(3)} picker={on ? 'year' : ('hour' as never)}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); must(await panel(scope).locator('.ads-picker-panel-date').count(), 'not the days'); }));
own('v-multiple', 'multiple (api)', 'many-items, no-items, wrong-value', 'Sixty dates, none, two of them wrong', 'the tags stay in the field', value(lines([D('multiple value={Array.from({ length: 60 }, (_, i) => at(i + 1))}'), D('multiple value={[]}'), D('multiple value={[BAD, at(1), null] as never}')]), '', async ({ section }) => { same(await tagsOf(section, 0).count(), 60); same(await tagsOf(section, 2).count(), 1); }));
own('v-multiple-one', 'multiple (api)', 'one-item, long-item', 'One tag with a long text, the field not in use', 'the field is one row high', value(D('multiple format="[A very long text beside the date] dddd D MMMM YYYY" value={[at(3)]}'), '', async ({ section, view }) => near((await box(roots(section).first())).h, heights(view).medium)));
own('v-multiple-full', 'multiple (api)', 'many-items', 'The tags fill the row to its end', 'no empty row under them', value(`  <div style="width: 266px">${D('multiple value={[at(3), at(4)]}')}</div>`, '', async ({ section }) => { const field = await box(roots(section).first()); const last = await box(tagsOf(section).last()); near(field.bottom - last.bottom, (await box(tagsOf(section).first())).y - field.y, 2); }));
own('v-format', 'format (api)', 'empty, only-spaces, long-text, rtl, emoji', 'Odd patterns', 'no error, a long one is cut in the field', value(lines(["format=\"\"", "format=\"   \"", "format=\"[A very long text that does not fit in the field of a phone] YYYY\"", "format=\"[نص] D MMMM\"", "format=\"🎂 D MMM\"", "format={[]}"].map((one) => D(`value={at(3)} ${one}`))), '', async ({ section }) => { const all = await roots(section).locator('input').evaluateAll((list) => list.map((one) => one.value)); same([all[0], all[5]], ['2026-06-03', '2026-06-03']); }));
own('v-format-fn', 'format (api)', 'wrong-value', 'A function, a new date is typed', 'the typed text is thrown away, the value stays', value(D('value={at(3)} format={(date) => `day ${date.getDate()}`}'), '', async ({ section, page }) => { await input(section).fill('day 5'); await page.keyboard.press('Tab'); same(await input(section).inputValue(), 'day 3'); }));
own('v-time', 'showTime (api)', 'live-change, change-while-open', 'The time goes and comes while the panel is open', 'the panel stays on the screen', value(`${D('showTime={on} value={at(3, 14, 30)}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); same(await panel(scope).locator('.ads-picker-time').count(), 1); await press(section); same(await panel(scope).locator('.ads-picker-time').count(), 0); await press(section); }));
own('v-time-wrong', 'showTime (api)', 'wrong-value', 'With several dates and with months', 'no columns of time', value(lines([D('showTime multiple value={[at(3)]}'), D('showTime picker="month"')]), '', async ({ section, scope }) => { await open(section, 1); same(await panel(scope).locator('.ads-picker-time').count(), 0); }));
own('v-dates', 'disabledDate (api)', 'disabled-mix, keyboard-only', 'Every date is disabled', 'gray cells, "Today" is off, Enter takes nothing', value(D('disabledDate={() => true}'), '', async ({ section, scope, page }) => { await open(section); await page.keyboard.press('ArrowDown'); await pause(section); await page.keyboard.press('Enter'); same(await input(section).inputValue(), ''); must(await panel(scope).getByRole('button', { name: 'Today' }).isDisabled(), 'Today is on'); }));
own('v-dates-live', 'disabledDate (api)', 'live-change, change-while-open', 'Turned on while the panel is open', 'the cells become gray', value(`${D('disabledDate={on ? undefined : () => true}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await panel(scope).locator('.ads-picker-cell:not(.ads-picker-cell-disabled)').count(), 0); }));
own('v-times', 'disabledTime (api)', 'disabled-mix', 'Every hour is disabled', 'gray hours, OK and "Now" are off', value(D('showTime disabledTime={() => ({ disabledHours: () => Array.from({ length: 24 }, (_, i) => i) })}'), '', async ({ section, scope }) => { await open(section); await day(scope, 3).click(); must(await panel(scope).getByRole('button', { name: 'OK' }).isDisabled(), 'OK is on'); must(await panel(scope).getByRole('button', { name: 'Now' }).isDisabled(), 'Now is on'); }));
own('v-min', 'minDate (api)', 'wrong-value, huge', 'An invalid date; a date after maxDate; the last date there is', 'the first limits nothing; the others leave nothing to choose', value(lines([D('minDate={BAD}'), D('minDate={at(20)} maxDate={at(10)}'), D('minDate={new Date(8640000000000000)}')]), '', async ({ section, scope, page }) => { await open(section); same(await panel(scope).locator('.ads-picker-cell-disabled').count(), 0); await page.keyboard.press('Escape'); await pause(section, 250); await open(section, 1); same(await panel(scope).locator('.ads-picker-cell:not(.ads-picker-cell-disabled)').count(), 0); }));
own('v-max', 'maxDate (api)', 'wrong-value, live-change, change-while-open', 'It moves before the value while the panel is open; an invalid one', 'the value stays, its day is gray', value(`${D('value={at(20)} maxDate={on ? BAD : at(10)}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await input(section).inputValue(), '2026-06-20'); same(await day(scope, 20).getAttribute('aria-disabled'), 'true'); }));
own('v-max-selected', 'maxDate (api)', 'disabled-mix', 'The chosen day is past the limit', 'its number can be read on the mark', value(D('value={at(20)} maxDate={at(10)}'), '', async ({ section, scope }) => { await open(section); const cell = panel(scope).locator('.ads-picker-cell-selected .ads-picker-cell-inner'); const r = await ratio(scope, await css(cell, 'color'), await css(cell, 'backgroundColor')); must(r >= 3, `the contrast is ${r.toFixed(1)}`); }));
own('v-confirm', 'needConfirm (api)', 'live-change, change-while-open, escape-midway', 'It is turned off while a date waits', 'no error, Escape drops the date', value(`${D('needConfirm={on}')}${BUTTON}`, TURN, async ({ section, scope, page }) => { await open(section); await day(scope, 3).click(); await press(section); await page.keyboard.press('Escape'); await pause(section); same(await input(section).inputValue(), ''); }));
own('v-now', 'showNow (api)', 'live-change, change-while-open', 'It goes while the panel is open', 'no foot is left', value(`${D('showNow={on}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await panel(scope).locator('.ads-picker-footer').count(), 0); }));
own('v-week', 'showWeek (api)', 'live-change, change-while-open', 'It comes while the panel is open', 'the panel keeps its width', value(`${D('showWeek={!on}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); const before = (await box(panel(scope))).w; await press(section); near((await box(panel(scope))).w, before); same(await panel(scope).locator('th.ads-picker-week').count(), 6); }));
own('v-presets', 'presets (api)', 'long-item, only-spaces, empty', 'Two long labels, an empty one, one of spaces, a short one', 'each label is whole, on as many lines as it takes', value(D("presets={[{ label: LONG, value: at(1) }, { label: WORD, value: at(2) }, { label: '', value: at(3) }, { label: '   ', value: at(5) }, { label: 'Short', value: at(4) }]}"), '', async ({ section, scope }) => { await open(section); const all = panel(scope).locator('.ads-picker-preset'); same([await all.count(), await all.evaluateAll((list) => list.filter((one) => one.scrollWidth > one.clientWidth || one.scrollHeight > one.clientHeight).length)], [5, 0]); must((await box(all.nth(0))).h > (await box(all.nth(4))).h * 1.5, 'the long label takes one line'); }, ['320-light', '768-light', '1440-dark']));
own('v-presets-many', 'presets (api)', 'many-items', 'Forty of them', 'the panel stays on the screen, the list scrolls', value(D('presets={Array.from({ length: 40 }, (_, i) => ({ label: `In ${i} days`, value: at(i + 1) }))}'), '', async ({ section, scope }) => { await open(section); const p = await box(panel(scope)); must(p.h < 640, `the panel is ${Math.round(p.h)} px high`); }));
own('v-presets-wrong', 'presets (api)', 'wrong-value, disabled-mix', 'An invalid date, and one that is disabled', 'both are off', value(D("maxDate={at(10)} presets={[{ label: 'Bad', value: BAD }, { label: 'Late', value: at(20) }]}"), '', async ({ section, scope }) => { await open(section); for (const name of ['Bad', 'Late']) must(await panel(scope).getByRole('button', { name }).isDisabled(), `${name} is on`); }));
own('v-mode', 'mode (api)', 'wrong-value, live-change, change-while-open', 'decade, then a panel that does not exist', 'the days', value(`${D("mode={on ? 'decade' : ('week' as never)}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); must(await panel(scope).locator('.ads-picker-panel-date').count(), 'not the days'); }));
own('v-view', 'pickerValue (api)', 'wrong-value', 'An invalid date', 'the month of today, no error', value(D('pickerValue={BAD}'), '', async ({ section, scope }) => { await open(section); must(!(await panel(scope).innerText()).includes('Invalid'), 'Invalid Date is shown'); }));
own('v-view-live', 'pickerValue (api)', 'live-change, change-while-open, huge', 'It moves to the year 9999 while the panel is open', 'December 9999', value(`${D('pickerValue={on ? at(1) : new Date(253399622400000)}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); must((await panel(scope).locator('.ads-picker-title').innerText()).includes('9999'), 'not moved'); }));
own('v-placeholder', 'placeholder (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts, also with several dates', 'a long one is cut before the icon', value(lines([D('placeholder=""'), D('placeholder="   "'), D('placeholder={LONG}'), D('placeholder="نص طويل"'), D('multiple placeholder={LONG}')])));
own('v-disabled', 'disabled (api)', 'live-change, change-while-open, disabled-mix', 'Turned on while the panel is open, with everything else', 'the panel closes, no cross, the size stays', value(`${D('value={at(3)} status="error" disabled={!on}')}\n${D('multiple value={[at(3), at(4)]} disabled')}${BUTTON}`, TURN, async ({ section, scope }) => { const before = await widths(section); await open(section); await press(section); await pause(section, 200); must(!(await isOpen(scope)), 'open'); same(await widths(section), before); }));
own('v-readonly', 'inputReadOnly (api)', 'readonly, keyboard-only', 'Typing and Backspace in a read-only field with tags', 'nothing is removed', value(D('inputReadOnly multiple value={[at(3), at(4)]}'), '', async ({ section, page, focus }) => { await focus(input(section)); await page.keyboard.type('1'); await page.keyboard.press('Backspace'); same(await tagsOf(section).count(), 2); }));
own('v-readonly-clear', 'inputReadOnly (api)', 'readonly, touch-only', 'A date is picked in the panel', 'taken; the field cannot be typed in', value(D('inputReadOnly'), '', async ({ section, scope }) => { await open(section); await day(scope, 3).click(); must(await input(section).inputValue(), 'empty'); }));
own('v-readonly-cross', 'inputReadOnly (api)', 'readonly, no-items', 'The cross of a read-only date, of a range and of one of two tags is pressed', 'two empty fields, one tag left, no panel open, the fields keep their size', value(lines([D('inputReadOnly value={at(3)}'), R('inputReadOnly value={[at(3), at(9)]}'), D('inputReadOnly multiple value={[at(3), at(4)]}')]), '', async ({ section, scope }) => {
  const before = await widths(section);
  await roots(section).nth(0).locator('.ads-picker-clear').click();
  await roots(section).nth(1).locator('.ads-picker-clear').click();
  await tagsOf(section, 2).first().getByRole('button').click();
  await pause(section);
  same([await input(section).inputValue(), await input(section, 1).inputValue(), await input(section, 1, 1).inputValue(), await tagsOf(section, 2).count()], ['', '', '', 1]);
  must(!(await isOpen(scope)), 'a panel is open');
  same((await widths(section)).slice(0, 2), before.slice(0, 2));
}));
own('v-clear', 'allowClear (api)', 'long-text, empty, wrong-value', 'An icon of a long text, an empty one, an empty object', 'the text is cut, the date can be read', value(lines([D('value={at(3)} allowClear={{ clearIcon: LONG }}'), D("value={at(3)} allowClear={{ clearIcon: '' }}"), D('value={at(3)} allowClear={{}}')])));
own('v-size', 'size (api)', 'wrong-value, live-change', 'small, then a size that does not exist', 'the middle one', value(`${D("size={on ? 'small' : ('huge' as never)}")}${BUTTON}`, TURN, async ({ section, view }) => { await press(section); near((await box(roots(section).first())).h, heights(view).medium); }));
own('v-size-tags', 'size (api)', 'many-items', 'Tags in the three sizes', 'the rows wrap, the tags stay inside', value(lines(['large', 'medium', 'small'].map((one) => D(`size="${one}" multiple value={[at(1), at(2), at(3), at(4), at(5), at(6)]}`)))));
own('v-variant', 'variant (api)', 'wrong-value, live-change, rapid', 'underlined and a variant that does not exist, many times', 'a border on every side', value(`${D("variant={on ? 'underlined' : ('star' as never)}")}${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await css(roots(section).first(), 'borderTopStyle'), 'solid'); must((await css(roots(section).first(), 'borderTopWidth')) !== '0px', 'no border'); }));
own('v-variant-mix', 'variant (api)', 'disabled-mix', 'Every variant with each status, and disabled', 'red, yellow and gray in each', value(lines(['outlined', 'filled', 'borderless', 'underlined'].flatMap((one) => ['status="error"', 'status="warning"', 'disabled'].map((other) => D(`variant="${one}" ${other} value={at(3)}`))))));
own('v-status', 'status (api)', 'wrong-value, live-change', 'error, then a status that does not exist', 'an error in production as the default, no exception', value(`${D("status={on ? 'warning' : ('sad' as never)}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await roots(section).count(), 1); }));
const TEXTS = (name) => lines([D(`${name}=""`), D(`${name}="   "`), D(`${name}={LONG}`), D(`${name}={WORD}`), D(`${name}="نص"`), R(`${name}={LONG}`), D(`${name}={LONG} multiple value={[at(3), at(4)]}`)]);
own('v-prefix', 'prefix (api)', 'empty, only-spaces, long-text, no-spaces, rtl', 'Odd texts, also in a range and with tags', 'a long one is cut, the date keeps its room', value(TEXTS('prefix')));
own('v-suffix', 'suffix (api)', 'empty, only-spaces, long-text, no-spaces, rtl', 'Odd texts, also in a range and with tags', 'a long one is cut, the date keeps its room', value(TEXTS('suffix')));
const ARROWS = { prevIcon: 'the month before', nextIcon: 'the month after', superPrevIcon: 'the year before', superNextIcon: 'the year after' };
for (const [name, words] of Object.entries(ARROWS)) own(`v-${name.toLowerCase()}`, `${name} (api)`, 'long-text, wrong-value', `A text in place of an arrow (${words})`, 'the head keeps to the panel', value(`  <DatePicker aria-label="F">{#snippet ${name}()}LONG text of a button{/snippet}</DatePicker>`, '', async ({ section }) => open(section)));
own('v-cell', 'cellRender (api)', 'long-text, empty, emoji', 'A long text in the cells of days; nothing; emoji', 'a text keeps to its cell', value(lines(['{text} <b>sold out</b>', "{''}", '👩‍👩‍👧'].map((one) => `  <DatePicker aria-label="F">{#snippet cellRender({ text })}<!-- {text} -->${one}{/snippet}</DatePicker>`)), '', async ({ section, scope }) => { await open(section); await sound(scope, '#app'); }));
own('v-footer', 'extraFooter (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts', 'a long one wraps', value(lines([D('extraFooter={LONG.repeat(3)}'), D('extraFooter=""'), D('extraFooter="   "'), D('extraFooter="نص"')]), '', async ({ section }) => open(section)));
own('v-footer-word', 'extraFooter (api)', 'no-spaces', 'One word of 80 letters, also beside a time', 'it wraps in the panel', value(D('showTime extraFooter={WORD}'), '', async ({ section }) => open(section)));
own('v-tag', 'tagRender (api)', 'long-text, no-spaces', 'A long own tag', 'it stays in the field', value('  <DatePicker aria-label="F" multiple value={[at(3)]}>{#snippet tagRender({ label })}<b>{label} {WORD}</b>{/snippet}</DatePicker>', '', async ({ section }) => { const f = await box(roots(section).first()); const slot = section.locator('.ads-picker-tag-slot'); same(await css(slot, 'overflowX'), 'clip'); const b = await box(slot); must(b.right <= f.right + 1, `the tag ends ${Math.round(b.right - f.right)} px past the field`); }));
own('v-tag-empty', 'tagRender (api)', 'empty, live-change', 'An empty own tag', 'the field keeps its height', value('  <DatePicker aria-label="F" multiple value={[at(3)]}>{#snippet tagRender()}{""}{/snippet}</DatePicker>', '', async ({ section, view }) => near((await box(roots(section).first())).h, heights(view).medium)));
own('v-count', 'maxTagCount (api)', 'zero, negative, huge', '0, -3 and 1000000 with three dates', 'one folded tag; the wrong one hides nothing or all, no error; three tags', value(lines([0, -3, 1000000].map((one) => D(`multiple maxTagCount={${one}} value={[at(3), at(4), at(5)]}`))), '', async ({ section }) => { same(await texts(tagsOf(section, 0)), ['+ 3 ...']); same(await tagsOf(section, 2).count(), 3); must((await texts(tagsOf(section, 1))).every((one) => one !== '+ 4 ...' && one !== '+ 1 ...'), 'a wrong count'); }));
own('v-count-live', 'maxTagCount (api)', 'live-change, wrong-value', 'responsive, then nothing', 'every tag is shown', value(`${D("multiple maxTagCount={on ? 'responsive' : undefined} value={[at(3), at(4), at(5), at(6)]}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await tagsOf(section).count(), 4); }));
own('v-rest', 'maxTagPlaceholder (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts', 'a long one is cut in the field', value(lines(['""', '"   "', '{LONG}', '"نص"', '{LONG} maxTagCount="responsive"'].map((one) => D(`multiple maxTagCount={1} maxTagPlaceholder=${one} value={[at(3), at(4), at(5)]}`.replace('maxTagCount={1} maxTagPlaceholder={LONG} maxTagCount="responsive"', 'maxTagCount="responsive" maxTagPlaceholder={LONG}'))))));
own('v-order', 'order (api)', 'live-change, wrong-value', 'Off, two of the same day', 'the order of the page', value(`${D('multiple order={!on} value={[at(9), at(3)]}')}${BUTTON}`, TURN, async ({ section }) => { same(await texts(tagsOf(section)), ['2026-06-09', '2026-06-03']); }));
own('v-open', 'open (api)', 'rapid, live-change', 'Turned twenty-one times', 'open', value(`  <DatePicker aria-label="F" open={!on} />${BUTTON}`, TURN, async ({ section, scope }) => { await press(section, 21); await pause(section, 250); must(await isOpen(scope), 'closed'); }));
own('v-placement', 'placement (api)', 'wrong-value, change-while-open, live-change', 'topRight, then a side that does not exist', 'under the field, at its left edge, moved in where it would pass the screen', value(`  <div style="height: 420px"></div>\n${D("placement={on ? 'topRight' : ('middle' as never)}")}${BUTTON}`, TURN, async ({ section, scope, view }) => { await open(section); await press(section); await pause(section, 200); const p = await box(panel(scope)); const f = await box(roots(section).first()); if (f.x + p.w + 8 <= view.width) near(p.x, f.x, 20); else must(p.x <= f.x && p.right <= view.width, 'not moved in'); }));
own('v-container', 'container (api)', 'wrong-value, change-while-open', 'A function that gives nothing', 'the panel is in the body', value(D('container={() => undefined as never}'), '', async ({ section, scope }) => { await open(section); must(await isOpen(scope), 'closed'); }));
own('v-locale', 'locale (api)', 'live-change, change-while-open', 'Russian, then English, with the panel open', 'the names change', value(`${D('value={at(3)} locale={on ? ru : undefined}')}${BUTTON}`, `  import ru from 'svelte-ant-design/locales/ru';\n${TURN}`, async ({ section, scope }) => { await open(section); must(/июн/i.test(await panel(scope).innerText()), 'not Russian'); await press(section); must(/Jun/.test(await panel(scope).innerText()), 'not English'); }));
const EN = "  import en from 'svelte-ant-design/locales/en';\n";
own('v-calendar', 'calendar (locale)', 'wrong-value, long-item', 'Names of months and days of forty letters, the week starts on Saturday', 'the head and the days keep to the panel', value(D("value={at(3)} locale={{ ...en, calendar: { name: 'long', weekStart: 6, months: Array(12).fill('Monthmonthmonthmonthmonthmonthmonthmonth'), monthsShort: Array(12).fill('Monthmonthmonthmonthmonthmonthmonthmonth'), weekdays: Array(7).fill('Weekdayweekday'), weekdaysShort: Array(7).fill('Weekdayweekday'), weekdaysMin: Array(7).fill('Weekday'), formats: {}, ordinal: (n: number) => `${n}` } as never }}"), EN, async ({ section }) => open(section)));
own('v-texts', 'texts (locale)', 'long-text, no-spaces', 'Long names of "Today" and "OK"', 'the foot keeps to the panel', value(D('showTime locale={{ ...en, texts: { ...en.texts, now: LONG, ok: LONG } }}'), EN, async ({ section }) => open(section)));
own('v-patterns', 'patterns (locale)', 'long-text, empty', 'A long pattern of the month, an empty one', 'the head keeps to the panel', value(lines(["'[A long word before] MMMM'", "''"].map((one) => D(`locale={{ ...en, patterns: { ...en.patterns, monthButton: ${one} } }}`))), EN, async ({ section, scope, page }) => { await open(section, 1); await sound(scope, '#app'); await page.keyboard.press('Escape'); await pause(section, 250); await open(section); }));
own('v-class', 'classNames (api)', 'wrong-value, empty', 'A part that does not exist, an empty class', 'nothing changes', value(D("classNames={{ star: 'x', root: '', popup: 'mine' } as never}"), '', async ({ section, scope }) => { await open(section); same(await panel(scope).evaluate((one) => one.classList.contains('mine')), true); }));
own('v-styles', 'styles (api)', 'wrong-value', 'Large cells, a value that is no color', 'the panel shows them, no error', value(D("styles={{ cell: { height: '44px' }, header: { color: 'nothing' }, root: { width: '100%' } }}"), '', async ({ section }) => open(section)));

// ---- The range ----
own('r-value', 'value (range)', 'wrong-value, empty', 'An invalid end, the ends in the wrong order, an empty list, an empty text', 'the wrong end is empty, no error', value(lines([R('value={[BAD, at(3)]}'), R('value={[at(9), at(3)]}'), R('value={[] as never}'), R("value={'' as never}"), R('value={[null, at(3)]}')]), '', async ({ section, scope }) => { same(await input(section, 0, 0).inputValue(), ''); await open(section, 1); await sound(scope, '#app'); }));
own('r-value-live', 'value (range)', 'live-change, change-while-open', 'The page empties it while the panel is open', 'both inputs are empty', value(`${R('value={on ? [at(3), at(9)] : null}')}${BUTTON}`, TURN, async ({ section }) => { await open(section); await press(section); same([await input(section, 0, 0).inputValue(), await input(section, 0, 1).inputValue()], ['', '']); }));
own('r-placeholder', 'placeholder (range)', 'empty, only-spaces, long-text, rtl', 'Odd texts at each end', 'cut before the arrow and before the icon', value(lines([R("placeholder={['', '   ']}"), R('placeholder={[LONG, LONG]}'), R("placeholder={['نص', 'نص']}")])));
own('r-disabled', 'disabled (range)', 'disabled-mix, live-change, change-while-open', 'Both, then only the end', 'the disabled end is gray, the other opens', value(`${R('value={[at(3), at(9)]} disabled={on ? true : [false, true]}')}${BUTTON}`, TURN, async ({ section, scope }) => { await press(section); await open(section); must(await isOpen(scope), 'closed'); must((await css(input(section, 0, 0), 'color')) !== (await css(input(section, 0, 1), 'color')), 'the disabled end looks like the other'); }));
own('r-empty', 'allowEmpty (range)', 'keyboard-only, wrong-value', 'Both ends may be empty, one is typed, then Tab twice', 'the start alone is taken', value(R('allowEmpty={[true, true]}'), '', async ({ section, page }) => { await open(section); await page.keyboard.type('2026-06-03'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await pause(section, 200); same(await input(section).inputValue(), '2026-06-03'); }));
own('r-separator', 'separator (range)', 'empty, only-spaces, long-text, rtl', 'Odd texts', 'a long one is cut, the ends keep their room', value(lines([R('value={[at(3), at(9)]} separator=""'), R('value={[at(3), at(9)]} separator="   "'), R('value={[at(3), at(9)]} separator={LONG}'), R('value={[at(3), at(9)]} separator="إلى"')])));
own('r-order', 'order (range)', 'rapid, live-change', 'The 20th, then the 10th, with order and without', 'swapped; as chosen', value(lines([R(''), R('order={false}')]), '', async ({ section, scope }) => { for (const n of [0, 1]) { await open(section, n); await day(scope, 20).click(); await day(scope, 10).click(); await pause(section, 300); } must(/-10$/.test(await input(section, 0, 0).inputValue()), 'not swapped'); must(/-20$/.test(await input(section, 1, 0).inputValue()), 'swapped without order'); }));
own('r-dates', 'disabledDate (range)', 'disabled-mix', 'Every date is disabled', 'nothing can be chosen, nothing breaks', value(R('disabledDate={() => true}'), '', async ({ section, scope }) => { await open(section); await day(scope, 3).click({ force: true }); same(await input(section).inputValue(), ''); }));
own('r-times', 'disabledTime (range)', 'disabled-mix', 'Every hour of the end is disabled', 'the start can be confirmed, the end cannot', value(R("showTime disabledTime={(_, end) => (end === 'end' ? { disabledHours: () => Array.from({ length: 24 }, (_, i) => i) } : {})}"), '', async ({ section, scope }) => { await open(section); await day(scope, 3).click(); await panel(scope).getByRole('button', { name: 'OK' }).click(); await pause(section, 200); await day(scope, 9).click(); must(await panel(scope).getByRole('button', { name: 'OK' }).isDisabled(), 'OK is on'); }));
own('r-presets', 'presets (range)', 'many-items, long-item', 'Thirty of them, one long, beside two calendars', 'the panel stays on the screen', value(R('presets={Array.from({ length: 30 }, (_, i) => ({ label: i ? `Last ${i} days` : LONG, value: [at(1), at(i + 1)] as [Date, Date] }))}'), '', async ({ section, scope }) => { await open(section); const p = await box(panel(scope)); must(p.h < 640, `the panel is ${Math.round(p.h)} px high`); }));
own('r-presets-wrong', 'presets (range)', 'wrong-value', 'Invalid ends', 'the choice is off, no error', value(R("presets={[{ label: 'Bad', value: [BAD, BAD] }]}"), '', async ({ section, scope }) => { await open(section); must(await panel(scope).getByRole('button', { name: 'Bad' }).isDisabled(), 'Bad is on'); }));

// ---- The time ----
const T = (options, more = '') => D(`value={at(3, 14, 30)} showTime={{ ${options} }} ${more}`);
own('t-format', 'format (time)', 'empty, only-spaces, long-text, rtl', 'Odd patterns', 'columns are shown, no error', value(lines([T("format: ''"), T("format: '   '"), T("format: '[A very long text before] HH:mm'"), T("format: 'HH [نص] mm'")]), '', async ({ section, scope, page }) => { for (const n of [0, 1, 2, 3]) { await open(section, n); must((await panel(scope).locator('.ads-picker-time-column').count()) > 0, `no columns in field ${n + 1}`); await sound(scope, '#app'); await page.keyboard.press('Escape'); await pause(section, 250); } }));
for (const [name, col, limit] of [['hourStep', 'hour', 24], ['minuteStep', 'minute', 60], ['secondStep', 'second', 60]]) {
  own(`t-${name.toLowerCase()}`, `${name} (time)`, 'zero, negative, huge', '0, -5 and 1000000', 'every number; every number; one number', value(lines([0, -5, 1000000].map((one) => T(`${name}: ${one}`))), '', async ({ section, scope, page }) => { const counts = []; for (const n of [0, 1, 2]) { await open(section, n); counts.push(await column(scope, col).getByRole('option').count()); await page.keyboard.press('Escape'); await pause(section, 250); } same(counts, [limit, limit, 1]); }));
}
own('t-fraction', 'minuteStep (time)', 'wrong-value', 'A step of 1.5', 'whole minutes only', value(T('minuteStep: 1.5'), '', async ({ section, scope }) => { await open(section); must((await texts(column(scope, 'minute').getByRole('option'))).every((one) => !one.includes('.')), 'a minute with a fraction'); }));
own('t-twelve', 'use12Hours (time)', 'live-change, change-while-open', 'It comes while the panel is open', 'a column of AM and PM, the panel on the screen', value(`${T('use12Hours: !on')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await texts(column(scope, 'period').getByRole('option')), ['AM', 'PM']); must(await input(section).evaluate((one) => one.scrollWidth <= one.clientWidth), 'the text is cut'); }));
own('t-second', 'showSecond (time)', 'live-change, change-while-open', 'The seconds go while the panel is open', 'two columns', value(`${T('showSecond: on')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await panel(scope).locator('.ads-picker-time-column').count(), 2); }));
own('t-open', 'defaultOpenValue (time)', 'wrong-value', 'An invalid date', 'the start of today, no error', value(D('showTime={{ defaultOpenValue: BAD }}'), '', async ({ section, scope }) => { await open(section); await day(scope, 3).click(); must(!(await input(section).inputValue()).includes('Invalid'), 'Invalid Date is in the field'); }));
own('t-hide', 'hideDisabledOptions (time)', 'no-items, disabled-mix, keyboard-only', 'Every hour and minute is hidden', 'empty columns, the arrows do not break', value(D('showTime={{ hideDisabledOptions: true }} disabledTime={() => ({ disabledHours: () => Array.from({ length: 24 }, (_, i) => i), disabledMinutes: () => Array.from({ length: 60 }, (_, i) => i) })}'), '', async ({ section, scope, page }) => { await open(section); await day(scope, 3).click(); await column(scope, 'second').getByRole('option').first().focus(); await page.keyboard.press('ArrowLeft'); same(await column(scope, 'hour').getByRole('option').count(), 0); }));

// ---- Methods ----
const FIELD = '  let field: DatePicker;\n';
const CALL = (call, props = '') => `  <DatePicker aria-label="F" bind:this={field} ${props} />\n  <button type="button" data-call onclick={() => ${call}}>call</button>`;
const focused = (section) => input(section).evaluate((one) => one === one.ownerDocument.activeElement);
add('m-focus', 'typical', ['focus (method)'], 'focus() from a button', 'the field has the focus, the panel is closed', value(CALL('field.focus()'), FIELD, async ({ section, scope }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); must(!(await isOpen(scope)), 'open'); }));
own('m-focus-rapid', 'focus (method)', 'rapid', 'focus() five times', 'the focus is in the field', value(CALL('{ for (let i = 0; i < 5; i++) field.focus({ preventScroll: true }); }'), FIELD, async ({ section }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); }));
own('m-focus-disabled', 'focus (method)', 'disabled-mix', 'focus() of a disabled field', 'nothing happens, no error', value(CALL('field.focus()', 'disabled'), FIELD, async ({ section }) => { await section.locator('[data-call]').click(); must(!(await focused(section)), 'a disabled field has the focus'); }));
const LATER = '  <DatePicker aria-label="F" bind:this={field} onfocus={() => setTimeout(() => field.blur(), 300)} />';
add('m-blur', 'typical', ['blur (method)'], 'blur() with the panel open', 'no focus, the panel is closed', value(LATER, FIELD, async ({ section, scope }) => { await open(section); await pause(section, 500); must(!(await focused(section)), 'the focus stayed'); must(!(await isOpen(scope)), 'open'); }));
own('m-blur-rapid', 'blur (method)', 'rapid', 'blur() after each of five', 'no focus, no error', value(LATER, FIELD, async ({ section }) => { for (let i = 0; i < 5; i++) await input(section).focus(); await pause(section, 600); must(!(await focused(section)), 'the focus stayed'); }));
own('m-blur-other', 'blur (method)', 'wrong-value', 'blur() while another element has the focus', 'that one keeps it', value(CALL('field.blur()'), FIELD, async ({ section }) => { const button = section.locator('[data-call]'); await button.focus(); await button.press('Enter'); must(await button.evaluate((one) => one === one.ownerDocument.activeElement), 'the focus was lost'); }));

// Layouts of a page around the fields.
add('layout', 'edge [long-text, rtl]', ['value (api)', 'multiple (api)', 'value (range)'], 'In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions', 'every field keeps to its place', value(lines(['ltr', 'rtl'].map((dir) => `  <div dir="${dir}" style="display: grid; gap: 8px; grid-template-columns: minmax(0, 1fr)">
    <div style="display: flex; gap: 8px"><span style="flex: 1 0 120px">A label beside the field</span><DatePicker aria-label="F" value={at(3)} /></div>
    <div style="display: flex; gap: 8px"><DatePicker aria-label="F" multiple value={[at(3), at(4), at(5)]} /><Button>Go</Button></div>
    <div style="display: flex; gap: 8px"><DatePicker aria-label="F" multiple maxTagCount="responsive" value={[at(3), at(4), at(5)]} /><Button>Go</Button></div>
    <div style="display: flex; gap: 8px"><DateRangePicker aria-label="F" value={[at(3), at(9)]} /><Button>Go</Button></div>
    <SpaceCompact block><DatePicker aria-label="F" value={at(3)} /><Input aria-label="F" value="a" /></SpaceCompact>
    <div>Text <DatePicker aria-label="F" style="width: 130px" value={at(3)} /> and <Button>Go</Button></div>
  </div>`))));
add('compact-input', 'edge [long-item]', ['compact', 'value (api)'], 'A date and a range beside an Input in a compact block of 404 px', 'the dates can be read', value(lines(['  <SpaceCompact block><DatePicker aria-label="F" value={at(3)} /><Input aria-label="F" value="a" /></SpaceCompact>', '  <SpaceCompact block><DateRangePicker aria-label="F" value={[at(3), at(9)]} /><Input aria-label="F" value="a" /></SpaceCompact>']), '', async ({ section }) => { const cut = await roots(section).locator('input').evaluateAll((all) => all.map((one) => one.scrollWidth - one.clientWidth)); must(cut.every((one) => one <= 0), `cut by ${cut.join(', ')} px`); }, ['1440-dark']));
own('r-separator-rtl', 'separator (range)', 'rtl', 'A text and the arrow in `dir="rtl"`', 'the letters are not mirrored, the arrow points back', value(`  <div dir="rtl" style="display: grid; gap: 8px">${R('value={[at(3), at(9)]} separator="to"')}${R('value={[at(3), at(9)]}')}</div>`, '', async ({ section }) => { const all = section.locator('.ads-picker-separator'); same([await css(all.nth(0), 'transform'), await css(all.nth(1), 'transform')], ['none', 'matrix(-1, 0, 0, 1, 0, 0)']); }));
// A low window: a phone on its side, a small laptop.
add('low-window', 'edge [zoom-200]', ['time', 'range-pickers'], 'A window of 320 px in height, the panel with a time', 'every part of the panel can be reached by scrolling', look('time', async ({ demo, scope, page, view }) => {
  await page.setViewportSize({ width: Math.max(view.width, 568), height: 320 });
  await open(demo);
  const ok = panel(scope).getByRole('button', { name: 'OK' });
  await day(scope, 15).evaluate((one) => one.click());
  await ok.scrollIntoViewIfNeeded();
  const b = await box(ok);
  must(b.y >= 0 && b.bottom <= 320, `OK stands at ${Math.round(b.y)} of 320`);
}));

// ---- What a user does in several steps: the exact result in the field and in the application ----
const DAY = `  const on10 = (hour = 0, minute = 0) => new Date(2020, 0, 10, hour, minute);
  const written = (one: Date | null | undefined) => (one ? \`\${one.getMonth() + 1}/\${one.getDate()}/\${one.getFullYear()} \${one.toTimeString().slice(0, 8)}\` : 'empty');
  let date = $state<Date | null>(on10(9));
  let range = $state<[Date | null, Date | null] | null>([on10(9), on10(17)]);
  let sent = $state(0);
`;
const story = (id, level, covers, words, expected, markup, run, views = VALUES) => add(id, level, covers, words, expected, value(`${markup}\n  <p data-out>{written(date)}</p><p data-outs>{range ? range.map(written).join(' / ') : 'empty'}</p><p data-sent>{sent}</p>`, DAY, run, views));
const said = (section, name = 'out') => section.locator(`[data-${name}]`).innerText();
const button = (scope, name) => panel(scope).getByRole('button', { name, exact: true });
const hour = (scope, text) => column(scope, 'hour').getByRole('option', { name: text, exact: true });
const key = async ({ section, page }, ...keys) => { for (const one of keys) { await page.keyboard.press(one); await pause(section); } };

story('s-given', 'edge [change-while-open]', table(['value', 'extraFooter']), 'Hour 11 waits for OK, a button of the application in the panel sets 20 January, noon', 'the field shows the new date at once, OK does not bring 11 back', '  <DatePicker aria-label="F" showTime bind:value={date}>{#snippet extraFooter()}<Button size="small" onclick={() => (date = new Date(2020, 0, 20, 12))}>Noon</Button>{/snippet}</DatePicker>', async ({ section, scope }) => {
  await open(section);
  await hour(scope, '11').click();
  same(await input(section).inputValue(), '2020-01-10 11:00:00');
  await button(scope, 'Noon').click();
  await pause(section, 350);
  same([await input(section).inputValue(), await said(section)], ['2020-01-20 12:00:00', '1/20/2020 12:00:00']);
  await button(scope, 'OK').click({ force: true });
  await pause(section, 350);
  same([await input(section).inputValue(), await said(section)], ['2020-01-20 12:00:00', '1/20/2020 12:00:00']);
});
story('s-unread', 'edge [wrong-value, keyboard-only]', table(['needConfirm', 'showTime']), 'Hour 11 waits for OK, "99" is typed over it, Enter', 'OK is off, the application keeps 9 o\'clock', D('showTime bind:value={date}'), async (c) => {
  await open(c.section);
  await hour(c.scope, '11').click();
  await input(c.section).fill('99');
  await pause(c.section, 350);
  must(await button(c.scope, 'OK').isDisabled(), 'OK can be pressed under "99"');
  await key(c, 'Enter');
  same(await said(c.section), '1/10/2020 09:00:00');
}, TWO);
story('s-form', 'middle', table(['value']), 'Enter in the field of a form: closed, with "99", with a date; then the submit button', 'the form is sent once, by the button', `  <form onsubmit={(event) => { event.preventDefault(); sent += 1; }}><DatePicker aria-label="F" bind:value={date} /> <button type="submit">Send</button></form>`, async (c) => {
  await input(c.section).focus();
  await key(c, 'Enter');
  same([await isOpen(c.scope), await said(c.section, 'sent')], [true, '0']);
  await input(c.section).fill('99');
  await key(c, 'Enter');
  await input(c.section).fill('2020-01-15');
  await key(c, 'Enter');
  same([(await said(c.section)).split(' ')[0], await said(c.section, 'sent')], ['1/15/2020', '0']);
  await key(c, 'Escape');
  await c.section.getByRole('button', { name: 'Send' }).click();
  same(await said(c.section, 'sent'), '1');
}, ['1440-light', '390-light']);
story('s-now', 'typical', table(['showNow', 'format']), '"Now" with `YYYY-MM-DD HH:mm`, then OK', 'the application gets the minute that the field shows, with zero seconds', D('showTime format="YYYY-MM-DD HH:mm" bind:value={date}'), async ({ section, scope }) => {
  await open(section);
  await scope.waitForFunction(() => new Date().getSeconds() > 0);
  await button(scope, 'Now').click();
  if (await isOpen(scope)) await button(scope, 'OK').click();
  await pause(section, 350);
  same((await said(section)).split(' ')[1], `${(await input(section).inputValue()).split(' ')[1]}:00`);
});
story('s-double', 'edge [double-click]', table(['showTime']), 'A double click on hour 12, then OK', '12:00:00 is taken', D('showTime bind:value={date}'), async ({ section, scope }) => {
  await open(section);
  await hour(scope, '12').dblclick();
  await pause(section, 350);
  await button(scope, 'OK').click();
  await pause(section, 350);
  same(await said(section), '1/10/2020 12:00:00');
}, PRESSED);
story('r-focus', 'edge [keyboard-only]', table(['showTime']), 'With the keys: Down at the end of a range of 10 January, 9:00 to 17:00', 'the focus stands on the day of the end; its hour in the column is 17', R('showTime bind:value={range}'), async (c) => {
  await input(c.section, 0, 1).focus();
  await key(c, 'ArrowDown');
  same(await c.scope.evaluate(() => document.activeElement?.closest('.ads-picker-popup') !== null && document.activeElement?.textContent.trim()), '10');
  same(await column(c.scope, 'hour').locator('[aria-selected="true"]').innerText(), '17');
}, ['1440-light', '1440-dark']);
story('r-preset', 'middle', table(['presets', 'disabled'], 'range'), 'The end, 10 January 17:00, is disabled; the presets 12 to 14 January and 5 to 8 January', 'the first cannot be pressed, the second gives the start 5 January; the end is not changed', `  <DateRangePicker aria-label="F" value={range} onchange={(next) => (range = next)} disabled={[false, true]} presets={[{ label: 'After', value: [new Date(2020, 0, 12), new Date(2020, 0, 14)] }, { label: 'Before', value: [new Date(2020, 0, 5), new Date(2020, 0, 8)] }]} />`, async ({ section, scope }) => {
  await open(section);
  must(await button(scope, 'After').isDisabled(), 'the preset that breaks the order can be pressed');
  await button(scope, 'Before').click();
  await pause(section, 350);
  const [start, end] = (await said(section, 'outs')).split(' / ');
  same([start.split(' ')[0], end], ['1/5/2020', '1/10/2020 17:00:00']);
});

// ---- The faults mended on 2026-12-29 and 2026-12-30: each scenario fails on the code before them ----
const PC = ['1440-light', '1440-dark'];
const fault = (id, level, covers, words, expected, markup, run, { views = VALUES, script = '', forced = false } = {}) => add(id, level, covers, words, expected, { ...value(markup, `${script.includes('locales/en') ? '' : EN}${DAY}${script}  const used = [en, date, range, sent].length;\n`, run, views), forced });
/** The accessible name of the cell that has the focus. */
const focusedDay = (scope) => scope.evaluate(() => document.activeElement?.closest('.ads-picker-cell')?.getAttribute('aria-label') ?? document.activeElement?.tagName);
const title = async (scope, n = 0) => (await panel(scope).locator('.ads-picker-title').nth(n).innerText()).replace(/\s+/g, ' ').trim();
/** Another tab takes the focus and gives it back: the active element of the page stays the same. */
const lookAway = async (scope) => {
  for (const names of [['blur', 'focusout'], ['focus', 'focusin']]) {
    await scope.evaluate((all) => all.forEach((name) => document.activeElement.dispatchEvent(new FocusEvent(name, { bubbles: name.length > 5 }))), names);
    await scope.waitForTimeout(100);
  }
};

fault('f-bind', 'typical', table(['value'], 'range'), 'A range bound to a variable with no value yet; the 10th and the 20th of January 2020 are pressed', 'two empty inputs, then 10 and 20 January in the inputs and in the variable', `${R('bind:value={none} pickerValue={on10()}')}\n  <p data-out>{none ? none.map(written).join(' / ') : 'nothing'}</p>`, async ({ section, scope }) => {
  same([await input(section, 0, 0).inputValue(), await input(section, 0, 1).inputValue(), await said(section)], ['', '', 'nothing']);
  await open(section);
  await day(scope, 10).click();
  await day(scope, 20).click();
  await pause(section, 350);
  same([await input(section, 0, 0).inputValue(), await input(section, 0, 1).inputValue(), await said(section)], ['2020-01-10', '2020-01-20', '1/10/2020 00:00:00 / 1/20/2020 00:00:00']);
}, { views: PRESSED, script: '  let none = $state<[Date | null, Date | null] | null | undefined>();\n' });

fault('f-week', 'middle', [...table(['locale']), 'calendar (locale)'], 'Two English fields on January 2020: the weeks of the first start on Monday, of the second on Sunday', 'the 10th stands under "Fr" in both; the first cells are 30 and 29 December', lines([D("value={on10()} locale={{ ...en, calendar: { name: 'en', weekStart: 1 } } as never}"), D('value={on10()} locale={en}')]), async ({ section, scope, page }) => {
  const seen = [];
  for (const n of [0, 1]) {
    await open(section, n);
    seen.push(await panel(scope).evaluate((one) => {
      const names = [...one.querySelectorAll('.ads-picker-weekday')].map((name) => name.textContent.trim());
      const cells = [...one.querySelectorAll('.ads-picker-cell')].map((cell) => cell.getAttribute('aria-label'));
      return [names[0], cells[0], names[cells.indexOf('January 10, 2020') % 7]];
    }));
    await page.keyboard.press('Escape');
    await pause(section, 300);
  }
  await open(section);
  same(seen, [['Mo', 'December 30, 2019', 'Fr'], ['Su', 'December 29, 2019', 'Fr']]);
});

fault('f-double', 'edge [double-click]', table(['value']), 'On 10 January 2020 the months are opened and May is pressed by a double click', 'the days of May are shown; the field and the application keep 10 January', `${D('bind:value={date}')}\n  <p data-out>{written(date)}</p>`, async ({ section, scope }) => {
  await open(section);
  await panel(scope).locator('.ads-picker-title-month').click();
  await day(scope, 'May').dblclick();
  await pause(section, 350);
  same([await title(scope), await input(section).inputValue(), await said(section)], ['May 2020', '2020-01-10', '1/10/2020 09:00:00']);
}, { views: PRESSED });

fault('f-away', 'edge [keyboard-only, change-while-open]', table(['value'], 'range'), 'The start is typed over as 2020-01-05, another window takes the focus and gives it back, then Down', 'the text stays, the panel is open, the focus stands on 5 January', R('value={range}'), async (c) => {
  await open(c.section);
  await input(c.section).fill('2020-01-05');
  await lookAway(c.scope);
  same([await input(c.section).inputValue(), await isOpen(c.scope)], ['2020-01-05', true]);
  await key(c, 'ArrowDown');
  same(await focusedDay(c.scope), 'January 5, 2020');
}, { views: PC });

fault('f-away-half', 'edge [escape-midway]', table(['value'], 'range'), 'Half of a date, "2020-01-", is typed over the start, another window takes the focus and gives it back', 'the half stays in the field', R('value={range}'), async (c) => {
  await open(c.section);
  await input(c.section).fill('2020-01-');
  await lookAway(c.scope);
  same([await input(c.section).inputValue(), await isOpen(c.scope)], ['2020-01-', true]);
});

fault('f-required', 'middle', table(['value'], 'range'), 'A required range in a form: Send, then the 10th and the 20th are pressed', 'both inputs say that they are required, and after Send that they are wrong and why; the dates take it back', `  <Form initialValues={{}}><FormItem name="stay" label="Stay" rules={[{ required: true, message: 'Choose a stay' }]}>{#snippet children(field)}<DateRangePicker {...field.attrs as object} id={undefined} pickerValue={on10()} bind:value={field.value as never} />{/snippet}</FormItem><button type="submit">Send</button></Form>`, async ({ section, scope }) => {
  const told = () => section.locator('.ads-picker input').evaluateAll((all) => all.map((one) => [one.getAttribute('aria-required'), one.getAttribute('aria-invalid') === 'true', (one.getAttribute('aria-describedby') ?? '').split(' ').some((id) => id && document.getElementById(id)?.textContent.includes('Choose a stay'))]));
  same(await told(), [['true', false, false], ['true', false, false]]);
  await section.getByRole('button', { name: 'Send' }).click();
  await pause(section, 400);
  same(await told(), [['true', true, true], ['true', true, true]]);
  await open(section);
  await day(scope, 10).click();
  await day(scope, 20).click();
  await pause(section, 500);
  same((await told()).map((one) => one[1]), [false, false]);
}, { script: "  import { Form, FormItem } from 'svelte-ant-design';\n" });

const NOW = `  let shown = $state<Date | undefined>();\n  let kept = $state<Date | undefined>();\n  const month = (one: Date | undefined) => (one ? \`\${one.getFullYear()}-\${one.getMonth() + 1}\` : 'nothing');\n  const here = new Date();\n  const after = (n: number) => month(new Date(here.getFullYear(), here.getMonth() + n, 1));\n`;
const PERIOD = "\n  <p data-out>{month(shown)}</p><p data-now>{after(0)} {after(1)}</p>";
fault('f-view-bind', 'middle', table(['pickerValue']), '`bind:pickerValue` with an empty variable: open, the next month, Escape, open again', 'opening alone writes nothing; the variable gets the next month, and the present one at the second opening', `${D('bind:pickerValue={shown}')}${PERIOD}`, async (c) => {
  const [present, next] = (await said(c.section, 'now')).split(' ');
  await open(c.section);
  const seen = [await said(c.section)];
  await panel(c.scope).getByRole('button', { name: 'Next month' }).click();
  await pause(c.section);
  seen.push(await said(c.section));
  await key(c, 'Escape');
  await pause(c.section, 300);
  await open(c.section);
  same([...seen, await said(c.section)], ['nothing', next, present]);
}, { script: NOW });
fault('f-view-kept', 'edge [change-while-open]', table(['pickerValue', 'onpanelchange']), 'The page writes the month back in `onpanelchange`, without `bind:`: the next month, Escape, open again', 'the panel shows the next month again', `${D('pickerValue={kept} onpanelchange={(next) => (kept = next)}')}\n  <p data-out>{month(kept)}</p>`, async (c) => {
  await open(c.section);
  const first = await title(c.scope);
  await panel(c.scope).getByRole('button', { name: 'Next month' }).click();
  await pause(c.section);
  const next = await title(c.scope);
  must(first !== next, 'the panel did not move');
  await key(c, 'Escape');
  await pause(c.section, 300);
  await open(c.section);
  same(await title(c.scope), next);
}, { script: NOW });

fault('f-ring', 'edge [keyboard-only]', table(['picker']), 'With the keys: Down into the chosen week of 10 January 2020', 'the ring of the 10th has the color of its number, not of the filled row', D('picker="week" value={on10()}'), async (c) => {
  await input(c.section).focus();
  await key(c, 'ArrowDown');
  same(await focusedDay(c.scope), 'January 10, 2020');
  const [ring, style, text, row] = await c.scope.evaluate(() => { const cell = document.activeElement; const inner = getComputedStyle(cell.querySelector('.ads-picker-cell-inner')); return [inner.outlineColor, inner.outlineStyle, inner.color, getComputedStyle(cell).backgroundColor]; });
  same([ring, style], [text, 'solid']);
  must(ring !== row, `the ring and the row are both ${row}`);
}, { views: PC });

fault('f-paste', 'middle', table(['value']), '2020-03-05 is put into the closed field that holds 10 January, then Down', 'March 2020 is shown and the focus stands on the 5th', D('value={on10()}'), async (c) => {
  await input(c.section).focus();
  await input(c.section).fill('2020-03-05');
  await pause(c.section, 300);
  same(await title(c.scope), 'Mar 2020');
  await key(c, 'ArrowDown');
  same(await focusedDay(c.scope), 'March 5, 2020');
}, { views: ['390-light', '1440-light', '1440-dark'] });
fault('f-end', 'typical', table(['value'], 'range'), 'With the keys: Down at the end of 10 to 20 January 2020', 'the focus stands on 20 January', R('value={[on10(), new Date(2020, 0, 20)]}'), async (c) => {
  await input(c.section, 0, 1).focus();
  await key(c, 'ArrowDown');
  same(await focusedDay(c.scope), 'January 20, 2020');
}, { views: PC });

fault('f-width', 'middle', table(['format', 'showTime']), 'Fields as wide as their content: with a time, with 12 hours, a long date, a range with a time', 'every text is whole', ['  <DatePicker aria-label="F" style="width: auto" value={on10(10, 35)} showTime />', '  <DatePicker aria-label="F" style="width: auto" value={on10(22, 35)} showTime={{ use12Hours: true }} />', '  <DatePicker aria-label="F" style="width: auto" value={new Date(2020, 8, 23)} format="dddd, D MMMM YYYY" />', '  <DateRangePicker aria-label="F" style="width: auto" value={[on10(10, 35), on10(22, 35)]} showTime format="YYYY-MM-DD HH:mm" />'].map((one) => `  <div style="display: flex">${one.trim()}</div>`).join('\n'), async ({ section }) => {
  same(await section.locator('.ads-picker').evaluateAll((all) => all.every((one) => one.clientWidth < one.parentElement.clientWidth)), true);
  same(await cutTexts(section.locator('.ads-picker input')), []);
}, { views: ['1100-light', '1440-dark'] });

fault('f-weeks', 'typical', ['picker (api)', 'value (range)'], 'A range of weeks from 8 to 22 January 2020', 'two filled rows without a band, the seven days of 12 to 18 January shaded between them', R('picker="week" value={[new Date(2020, 0, 8), new Date(2020, 0, 22)]}'), async ({ section, scope }) => {
  await open(section);
  const band = (where) => panel(scope).first().locator(`${where} .ads-picker-cell-in-range`).evaluateAll((all) => all.map((one) => one.textContent.trim()));
  same(await panel(scope).locator('.ads-picker-row-selected').count(), 2);
  same([await band('.ads-picker-row-selected'), await band('.ads-picker-row')], [[], ['12', '13', '14', '15', '16', '17', '18']]);
});
fault('f-preview', 'typical', table(['value'], 'range'), 'The range is 10 to 24 January 2020: the 8th is pressed as the start, the pointer stands on the 16th, then a press', '9 to 15 are shaded and nothing after; the press gives 8 to 16', `${R('bind:value={range}')}\n  <p data-out>{range ? range.map(written).join(' / ') : 'empty'}</p>`, async ({ section, scope }) => {
  await open(section);
  await day(scope, 8).click();
  await day(scope, 16).hover();
  await pause(section);
  same([await texts(panel(scope).locator('.ads-picker-cell-in-hover')), await texts(panel(scope).locator('.ads-picker-cell-in-range'))], [['9', '10', '11', '12', '13', '14', '15'], []]);
  await day(scope, 16).click();
  await pause(section, 350);
  same(await said(section), '1/8/2020 00:00:00 / 1/16/2020 00:00:00');
  await open(section);
}, { views: ['1100-light', '1440-light', '1440-dark'], script: '  range = [on10(), new Date(2020, 0, 24)];\n' });

fault('f-today', 'edge [forced-colors]', table(['value']), 'The days of the present month, also in forced colors', 'today alone has a frame', D(''), async ({ section, scope }) => {
  await open(section);
  const framed = await panel(scope).locator('.ads-picker-cell').evaluateAll((cells) => {
    const ground = getComputedStyle(cells[0].closest('.ads-picker-popup')).backgroundColor;
    return cells.filter((cell) => { const color = getComputedStyle(cell.querySelector('.ads-picker-cell-inner')).borderTopColor; return color !== 'rgba(0, 0, 0, 0)' && color !== ground; }).map((cell) => cell.getAttribute('aria-current'));
  });
  same(framed, ['date']);
}, { forced: true });

fault('f-typed-tag', 'middle', table(['multiple']), 'With several dates 2020-01-15 is typed and the 12th is pressed', 'both are tags, the application is told once', `${D('multiple pickerValue={on10()} bind:value={many} onchange={() => (sent += 1)}')}\n  <p data-out>{sent}</p>`, async ({ section, scope }) => {
  await open(section);
  await input(section).fill('2020-01-15');
  await pause(section, 200);
  await day(scope, 12).click();
  await pause(section, 300);
  same([(await texts(tagsOf(section))).sort(), await said(section)], [['2020-01-12', '2020-01-15'], '1']);
}, { script: '  let many = $state<Date[]>([]);\n' });

fault('f-drawer', 'edge [zoom-200]', table(['showTime']), 'A date with a time in a drawer, in a window of 568 px in height', 'the whole panel is in the window and OK in sight; the last hour is reached by scrolling', `  <Drawer open title="Booking" size={300}><DatePicker aria-label="F" value={on10(9)} showTime /></Drawer>`, async ({ page, section, scope }) => {
  await page.addStyleTag({ content: '.pl-preview .pl-stage { height: 568px !important; }' });
  await scope.waitForFunction(() => innerHeight === 568);
  await pause(section, 400);
  await scope.locator('.ads-drawer-section .ads-picker input').click();
  await pause(section, 400);
  const p = await box(panel(scope));
  must(p.y >= 0 && p.bottom <= 568, `the panel stands at ${Math.round(p.y)} to ${Math.round(p.bottom)} of 568`);
  const ok = await box(button(scope, 'OK'));
  must(ok.y >= p.y && ok.bottom <= p.bottom && ok.h > 0, `OK stands at ${Math.round(ok.y)} to ${Math.round(ok.bottom)}`);
  await hour(scope, '23').scrollIntoViewIfNeeded();
  const last = await box(hour(scope, '23'));
  must(last.bottom <= ok.y + 1, `hour 23 ends at ${Math.round(last.bottom)}, under OK at ${Math.round(ok.y)}`);
}, { script: "  import { Drawer } from 'svelte-ant-design';\n", views: ['320-light', '390-dark', '1440-dark'] });

fault('f-limit', 'typical', table(['maxDate', 'pickerValue']), 'No value, the last day is 31 December 2008: open, then the month before', 'December 2008, "next" is off; then November 2008', D('maxDate={new Date(2008, 11, 31)}'), async ({ section, scope }) => {
  await open(section);
  same([await title(scope), await panel(scope).getByRole('button', { name: 'Next month' }).isDisabled()], ['Dec 2008', true]);
  await panel(scope).getByRole('button', { name: 'Previous month' }).click();
  await pause(section);
  same(await title(scope), 'Nov 2008');
}, { views: PRESSED });
fault('f-month', 'middle', table(['disabledDate']), 'Nothing before 10 January 2020: the months of 2020, then of 2019', 'no month of 2020 is off, every month of 2019 is', D('pickerValue={on10()} disabledDate={(one) => one < on10()}'), async ({ section, scope }) => {
  await open(section);
  await panel(scope).locator('.ads-picker-title-month').click();
  const off = () => panel(scope).locator('.ads-picker-cell[aria-disabled="true"]').count();
  const seen = [await off()];
  await panel(scope).locator('.ads-picker-header-super-prev').click();
  await pause(section);
  same([...seen, await off()], [0, 12]);
});
fault('f-same', 'typical', ['value (api)', 'onchange (api)'], 'The 10th, held with 9 o\'clock, is pressed again', 'no `onchange`, the application keeps 9 o\'clock', `${D('bind:value={date} onchange={() => (sent += 1)}')}\n  <p data-out>{sent} {written(date)}</p>`, async ({ section, scope }) => {
  await open(section);
  await day(scope, 10).click();
  await pause(section, 350);
  same(await said(section), '0 1/10/2020 09:00:00');
}, { views: PRESSED });
fault('f-once', 'typical', table(['onpanelchange']), 'The months are opened and May is pressed', 'one call for the months, one for May with the days', `${D('value={on10()} onpanelchange={(one, mode) => calls.push(`${mode} ${one.getMonth() + 1}`)}')}\n  <p data-out>{calls.join(', ')}</p>`, async ({ section, scope }) => {
  await open(section);
  await panel(scope).locator('.ads-picker-title-month').click();
  await pause(section);
  await day(scope, 'May').click();
  await pause(section, 300);
  same(await said(section), 'month 1, date 5');
}, { script: '  let calls = $state<string[]>([]);\n' });
fault('f-name', 'middle', table(['picker']), 'The names that the months give to voice control', 'each holds the text of its cell: "Jan 2020" for "Jan"', D('picker="month" value={on10()}'), async ({ section, scope }) => {
  await open(section);
  const cells = await days(scope).evaluateAll((all) => all.map((one) => [one.textContent.trim(), one.getAttribute('aria-label')]));
  same([cells.length, cells[0], cells.filter(([text, name]) => name !== `${text} 2020`)], [12, ['Jan', 'Jan 2020'], []]);
});
fault('f-cursor', 'typical', table(['value']), 'On 10 January 2020 the next month is pressed, the focus goes to the first day of February, Enter', '1 February is chosen in the field and in the application', `${D('bind:value={date}')}\n  <p data-out>{written(date)}</p>`, async (c) => {
  await open(c.section);
  await panel(c.scope).getByRole('button', { name: 'Next month' }).click();
  await pause(c.section);
  await panel(c.scope).locator('.ads-picker-cell[tabindex="0"]').focus();
  same(await focusedDay(c.scope), 'February 1, 2020');
  await key(c, 'Enter');
  await pause(c.section, 300);
  same([await input(c.section).inputValue(), (await said(c.section)).split(' ')[0]], ['2020-02-01', '2/1/2020']);
}, { views: PC });
fault('f-typed-time', 'middle', table(['showTime', 'value']), '2020-03-05 14:30:00 is typed over 10 January, minute 45 is pressed, then the 12th and OK', 'the column marks 14; the typed day and hour are kept, then the typed time', `${D('showTime bind:value={date}')}\n  <p data-out>{written(date)}</p>`, async ({ section, scope }) => {
  await open(section);
  await input(section).fill('2020-03-05 14:30:00');
  await pause(section, 200);
  same(await column(scope, 'hour').locator('[aria-selected="true"]').innerText(), '14');
  await column(scope, 'minute').getByRole('option', { name: '45', exact: true }).click();
  await pause(section, 200);
  same(await input(section).inputValue(), '2020-03-05 14:45:00');
  await day(scope, 12).click();
  await button(scope, 'OK').click();
  await pause(section, 350);
  same(await said(section), '3/12/2020 14:45:00');
}, { views: PRESSED });

const FORMS = "  import { Form, FormItem } from 'svelte-ant-design';\n";
/** A native form is reset from the script, so the focus stays where it is. */
const resetForm = async (section) => { await section.locator('[data-reset]').evaluate((one) => one.reset()); await pause(section); };
fault('f-reset', 'typical', [...table(['value']), 'value (range)'], 'A native form with a date and a range that the application holds is reset', 'every field still shows the date that is held', `<form data-reset>${D('bind:value={date}')}${R('bind:value={range}')}</form>\n  <p data-out>{written(date)}</p>`, async ({ section }) => {
  const shown = async () => [await input(section, 0).inputValue(), await input(section, 1, 0).inputValue(), await input(section, 1, 1).inputValue(), await said(section)];
  const before = await shown();
  must(before.slice(0, 3).every((one) => one.startsWith('2020-01-')), `the fields show ${before}`);
  await resetForm(section);
  same(await shown(), before);
}, { views: PRESSED });
fault('f-reset-typing', 'middle', table(['value']), 'The form is reset while 2020-03-05 is being typed over 10 January, then Tab', 'the typed text goes, 10 January is shown and kept', `<form data-reset>${D('bind:value={date}')}</form>\n  <p data-out>{written(date)}</p>`, async (c) => {
  await open(c.section);
  await input(c.section).fill('2020-03-05');
  await resetForm(c.section);
  same(await input(c.section).inputValue(), '2020-01-10');
  await key(c, 'Tab');
  await pause(c.section, 350);
  same([await input(c.section).inputValue(), await said(c.section)], ['2020-01-10', '1/10/2020 09:00:00']);
}, { views: PC });
fault('f-label', 'typical', [...table(['value'], 'range'), 'id (range)'], 'The label of a range in a form is pressed', 'the start has the focus', `  <Form initialValues={{}}><FormItem name="stay" label="Stay">{#snippet children(field)}<DateRangePicker {...field.attrs as object} bind:value={field.value as never} />{/snippet}</FormItem></Form>`, async ({ section }) => {
  await section.locator('label').first().click();
  await pause(section, 350);
  same(await section.locator('.ads-picker input').evaluateAll((all) => all.map((one) => one === document.activeElement)), [true, false]);
}, { script: FORMS });

// The status of the item around the field (specs/form.md, Revision S).
own('v-status-item', 'status (api)', 'empty, live-change', 'In an item with an error: no status, `status=""` and a warning; then the error goes', 'red, plain, yellow; then plain, plain, yellow', value(`  <Form><FormItem label="A" validateStatus={on ? 'error' : undefined} help="Help"><DatePicker aria-label="1" /><DatePicker aria-label="2" status="" /><DatePicker aria-label="3" status="warning" /></FormItem></Form>${BUTTON}`, "  import { Form, FormItem } from 'svelte-ant-design';\n" + TURN, async ({ section }) => {
  const seen = () => section.locator('.ads-picker').evaluateAll((all) => all.map((one) => /ads-picker-status-(\w+)/.exec(one.className)?.[1] ?? ''));
  same(await seen(), ['error', '', 'warning']);
  await press(section);
  same(await seen(), ['', '', 'warning']);
}));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
