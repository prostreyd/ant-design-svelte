// The steps of the scenarios of Select (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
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
/** The heights of a field of each size: a screen under 400 px has smaller ones (specs/narrow-screens.md). */
const heights = (view) => (view.width < 400 ? { large: 36, medium: 28, small: 24 } : { large: 40, medium: 32, small: 24 });

const roots = (section) => section.locator('.ads-select');
const combo = (section, n = 0) => section.getByRole('combobox').nth(n);
const popup = (scope) => scope.locator('.ads-select-popup:visible');
const options = (scope) => popup(scope).getByRole('option');
const shown = (section, n = 0) => roots(section).nth(n).locator('.ads-select-content').innerText().then((one) => one.trim());
const tagsOf = (section, n = 0) => roots(section).nth(n).locator('.ads-select-tag');

/** What must hold at any moment: for every field, and for the list that is open. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const field of document.querySelectorAll(`${where} .ads-select`)) {
      const r = field.getBoundingClientRect();
      if (!r.width) continue;
      const parent = field.parentElement.getBoundingClientRect();
      if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the field is past its container');
      if (!field.matches('.ads-select-multiple') && r.height > 41) out.push(`the field is ${r.height} px high`);
      for (const part of field.querySelectorAll('.ads-select-prefix, .ads-select-suffix, .ads-select-clear, .ads-select-content, .ads-select-tag')) {
        const p = part.getBoundingClientRect();
        if (!p.width || getComputedStyle(part).visibility === 'hidden') continue;
        if (p.right > r.right + 1 || p.left < r.left - 1 || p.top < r.top - 1 || p.bottom > r.bottom + 1) out.push(`${part.className.split(' ')[0]} is out of the field`);
      }
      const content = field.querySelector('.ads-select-content').getBoundingClientRect();
      if (content.width < 12) out.push('no room for the value');
    }
    for (const panel of document.querySelectorAll('.ads-select-popup')) {
      const r = panel.getBoundingClientRect();
      if (!r.width || getComputedStyle(panel).visibility === 'hidden') continue;
      if (r.left < -1 || r.right > innerWidth + 1) out.push('the list is past the screen');
      if (r.top < -1 || r.bottom > innerHeight + 1) out.push('the list is above or under the screen');
      if (panel.scrollWidth > panel.clientWidth + 1) out.push('the content of the list is wider than the list');
      for (const one of panel.querySelectorAll('.ads-select-option, .ads-select-group-label')) if (one.scrollWidth > one.clientWidth + 1) out.push(`a text goes out of ${one.className.split(' ')[0]}`);
    }
    return [...new Set(out)].slice(0, 5);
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
  import { Button, Form, FormItem, Select, SelectOption, SelectOptGroup, SpaceCompact, Input } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the field of any phone and goes on';
  const FRUIT = ['Apple', 'Banana', 'Cherry'];
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; box-sizing: border-box; width: 100%; max-width: 420px; padding: 8px; }
</style>`;
const value = (markup, script, run = async () => {}, views = VALUES) => ({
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
/** Presses the button of the page without a pointer, so that an open list stays open. */
const press = async (section, times = 1) => {
  await section.locator('[data-turn]').evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section);
};
const F = (props) => `  <Select aria-label="F" ${props} />`;
const open = async (section, n = 0) => {
  await roots(section).nth(n).click({ position: { x: 12, y: 10 } });
  await pause(section);
};
const pick = async (scope, name) => {
  await options(scope).filter({ hasText: name }).first().click();
  await scope.waitForTimeout(150);
};
const isOpen = async (scope) => (await popup(scope).count()) > 0;

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const table = (names, name = 'api') => names.map((one) => `${one} (${name})`);

// ---- Every example ----
const EXAMPLES = {
  basic: [[...table(['value', 'options', 'placeholder']), 'value (option)', 'label (option)', 'disabled (option)'], 'an empty field and two lines', async (demo) => same(await roots(demo).count(), 1)],
  search: [table(['showSearch', 'searchValue', 'filterOption', 'filterSort', 'optionFilterProp', 'notFoundContent', 'loading']), 'three empty fields', async (demo) => same(await roots(demo).count(), 3)],
  multiple: [table(['mode', 'maxTagCount', 'maxTagPlaceholder', 'maxTagTextLength', 'maxCount', 'autoClearSearchValue', 'allowClear']), 'tags, the third field folds the rest', async (demo) => same((await texts(tagsOf(demo, 2))).at(-1), '+ more')],
  tags: [table(['mode', 'tokenSeparators']), 'one tag, one empty field', async (demo) => same(await tagsOf(demo).count(), 1)],
  appearance: [table(['size', 'variant', 'status', 'disabled', 'prefix', 'suffix', 'loading', 'loadingIcon', 'allowClear', 'menuItemSelectedIcon', 'removeIcon']), 'the sizes, the variants, the statuses, the icons', async (demo, view) => { const h = heights(view); same((await roots(demo).evaluateAll((all) => all.slice(0, 5).map((one) => Math.round(one.getBoundingClientRect().height)))), [h.large, h.medium, h.medium, h.medium, h.small]); }],
  groups: [[...table(['fieldNames', 'options']), 'label (group)', 'disabled (option)'], 'an empty field and Kyrgyzstan', async (demo) => same(await shown(demo, 1), 'Kyrgyzstan')],
  custom: [table(['optionRender', 'labelRender', 'tagRender', 'popupRender', 'popupMatchSelectWidth']), 'an emoji, a tag with a border, an empty field', async (demo) => same(await roots(demo).count(), 3)],
  popup: [table(['placement', 'popupMatchSelectWidth', 'listHeight', 'container', 'open']), 'seven fields and a button', async (demo) => same(await roots(demo).count(), 7)],
  control: [table(['value', 'defaultActiveFirstOption']), 'a field, a checkbox, a field', async (demo) => same(await roots(demo).count(), 2)],
  labels: [table(['showSearch']), 'every field has a name', async (demo) => same(await roots(demo).count(), 4)],
  semantic: [table(['classNames', 'styles', 'prefix']), 'a dashed frame, a bold tag, a red cross', async (demo) => same(await css(roots(demo).first(), 'borderTopStyle'), 'dashed')],
  children: [[...table(['children', 'options']), ...table(['label', 'class', 'children'], 'group'), ...table(['value', 'label', 'disabled', 'class', 'children'], 'option')], 'Option B and an empty field', async (demo) => same(await shown(demo), 'Option B')],
  responsive: [table(['maxTagCount', 'maxTagPlaceholder']), 'one row of tags in both', async (demo, view) => near((await box(roots(demo).first())).h, heights(view).medium)]
};
const widths = (demo) => roots(demo).evaluateAll((all) => all.map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));
for (const [block, [props, holds, check]] of Object.entries(EXAMPLES)) {
  const covers = [block, ...props];
  add(`${block}-1`, 'typical', covers, 'Look at the example', holds, look(block, ({ demo, view }) => check(demo, view)));
  add(`${block}-2`, 'typical', covers, 'Open every list in turn and close it by Escape', 'each list is on the screen, no field changes its size', look(block, async ({ demo, scope, page }) => {
    const before = await widths(demo);
    for (let i = 0; i < before.length; i++) {
      if (await roots(demo).nth(i).evaluate((one) => one.matches('.ads-select-disabled'))) continue;
      await roots(demo).nth(i).scrollIntoViewIfNeeded();
      await open(demo, i);
      must(await isOpen(scope), `list ${i + 1} did not open`);
      await sound(scope, LIVE);
      same(await widths(demo), before);
      await page.keyboard.press('Escape');
      await pause(demo);
      must(!(await isOpen(scope)), `list ${i + 1} did not close`);
    }
  }, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site while the first list is open', 'the field and the list take the colors of the other theme', look(block, async ({ demo, page, view }) => {
    await open(demo);
    await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark');
  }));
  add(`${block}-4`, 'edge [rtl]', covers, 'The example in `dir="rtl"`, the first list open', 'the parts are mirrored, the list starts at the right edge of the field', look(block, async ({ demo, scope, view }) => {
    await demo.evaluate((one) => one.setAttribute('dir', 'rtl'));
    // The arrow, not the middle: in a mirrored field the middle can be the remove button of a tag.
    await roots(demo).first().locator('.ads-select-suffix').click();
    await pause(demo);
    // The list of `custom` is 320 px wide: on a phone of that width it takes the whole screen.
    if (block !== 'popup' && !(block === 'custom' && view.width === 320)) near((await box(popup(scope))).right, (await box(roots(demo).first())).right, 2);
  }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only]', [block], 'Every field focused in forced colors', 'an outline is drawn around each', look(block, async ({ demo, page, focus }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const all = demo.locator('.ads-select:not(.ads-select-disabled)');
    for (let i = 0; i < Math.min(8, await all.count()); i++) {
      await focus(all.nth(i).getByRole('combobox'));
      same(await css(all.nth(i), 'outlineStyle'), 'solid');
    }
  }));
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), the first list open', 'nothing is cut or overlapping', look(block, async ({ page, view, demo }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await open(demo);
  }));
  add(`${block}-7`, 'edge [keyboard-only, escape-midway, tab-back, rapid]', covers, 'Down, Down, Escape, Down, Tab, Shift+Tab on the first field', 'the value stays, the list is closed, the focus is back', look(block, async ({ demo, page, focus, scope }) => {
    await pause(demo);
    const before = await shown(demo);
    await focus(combo(demo));
    for (const key of ['ArrowDown', 'ArrowDown', 'Escape']) await page.keyboard.press(key);
    await pause(demo);
    must(!(await isOpen(scope)), 'open after Escape');
    for (const key of ['ArrowDown', 'Tab']) await page.keyboard.press(key);
    await pause(demo);
    must(!(await isOpen(scope)), 'open after Tab');
    await page.keyboard.press('Shift+Tab');
    must(await combo(demo).evaluate((one) => one.closest('.ads-select').contains(document.activeElement)), 'the focus is not back');
    same(await shown(demo), before);
  }));
}

// ---- What a person does in the examples ----
add('basic-pick', 'typical', ['basic', 'value (api)', 'options (api)', 'label (option)'], 'Pick Tashkent, open the list again', 'the label is in the field, the picked option is marked', look('basic', async ({ demo, scope }) => { await open(demo); await pick(scope, 'Tashkent'); same(await shown(demo), 'Tashkent'); await open(demo); same(await options(scope).filter({ hasText: 'Tashkent' }).getAttribute('aria-selected'), 'true'); }, PRESSED));
add('basic-disabled', 'edge [disabled-mix, double-click]', ['basic', 'disabled (option)'], 'Press the disabled option twice', 'nothing is picked, the list stays', look('basic', async ({ demo, scope }) => { await open(demo); await options(scope).filter({ hasText: 'Ulaanbaatar' }).dblclick({ force: true }); must(await isOpen(scope), 'closed'); same(await shown(demo), 'Pick a city'); }));
add('search-type', 'typical', ['search', 'filterOption (api)', 'filterSort (api)', 'searchValue (api)', 'optionFilterProp (api)'], 'Type "compilers", the team of two people', 'Dennis before Grace', look('search', async ({ demo, scope, page }) => { await combo(demo).click(); await page.keyboard.type('compilers', { delay: 15 }); await pause(demo); same(await texts(options(scope)), ['Dennis Ritchie', 'Grace Hopper']); }, PRESSED));
add('search-none', 'edge [no-items, no-spaces, long-text]', ['search', 'notFoundContent (api)', 'searchValue (api)'], 'Type a word of 120 letters', '"Nobody found"; the line under the field wraps', look('search', async ({ demo, scope, page }) => { await combo(demo).click(); await page.keyboard.insertText('W'.repeat(120)); await pause(demo); same(await popup(scope).locator('.ads-select-empty').innerText(), 'Nobody found'); }));
add('search-remote', 'edge [rapid, change-while-open]', ['search', 'loading (api)'], 'Type "cat" into the field of the server', 'a spinner, then one word; the field keeps its size', look('search', async ({ demo, scope, page }) => { const before = await widths(demo); await combo(demo, 2).click(); await page.keyboard.type('cat', { delay: 20 }); await pause(demo); must(await roots(demo).nth(2).locator('.ads-select-suffix').count(), 'no spinner'); await page.waitForTimeout(600); same(await texts(options(scope)), ['cats (cat)']); same(await widths(demo), before); }));
add('multiple-pick', 'typical', ['multiple', 'mode (api)', 'maxCount (api)'], 'Pick every language, then remove the first tag', 'the tags wrap, the list follows the field', look('multiple', async ({ demo, scope }) => { await open(demo); for (let i = 2; i < 8; i++) await options(scope).nth(i).click(); await pause(demo); const f = await box(roots(demo).first()); const p = await box(popup(scope)); must(p.y >= f.bottom - 1 || p.bottom <= f.y + 1, `the list lies over the field: ${JSON.stringify([f, p])}`); await sound(scope, LIVE); await tagsOf(demo).first().getByRole('button').click(); same(await tagsOf(demo).count(), 7); }, PRESSED));
add('multiple-back', 'edge [rapid, keyboard-only]', ['multiple'], 'Backspace four times in the first field', 'no tag is left', look('multiple', async ({ demo, page, focus }) => { await focus(combo(demo)); for (let i = 0; i < 4; i++) await page.keyboard.press('Backspace'); same(await tagsOf(demo).count(), 0); }));
add('multiple-limit', 'typical', ['multiple', 'maxCount (api)'], 'Pick a second language where two are the limit', 'the other options are gray', look('multiple', async ({ demo, scope }) => { await open(demo, 1); await options(scope).first().click(); await pause(demo); same(await options(scope).evaluateAll((all) => all.filter((one) => one.ariaDisabled === 'true').length), 6); }));
add('multiple-clear', 'typical', ['multiple', 'allowClear (api)'], 'Press the cross', 'empty, the focus is in the field, the list stays closed', look('multiple', async ({ demo, scope }) => { await roots(demo).first().getByRole('button', { name: 'Clear' }).click(); same(await tagsOf(demo).count(), 0); must(!(await isOpen(scope)), 'open'); }, PRESSED));
add('tags-type', 'typical', ['tags', 'tokenSeparators (api)'], 'Type "red, green, blue"', 'two tags, "blue" is being typed', look('tags', async ({ demo, page }) => { await combo(demo, 1).click(); await page.keyboard.type('red, green, blue', { delay: 10 }); await pause(demo); same((await texts(tagsOf(demo, 1))).length, 2); }));
add('tags-long', 'edge [long-text, no-spaces]', ['tags', 'value (api)'], 'A tag of 120 letters', 'the tag is cut in the field; the line under it wraps', look('tags', async ({ demo, page }) => { await combo(demo).click(); await page.keyboard.insertText('W'.repeat(120)); await pause(demo); await page.keyboard.press('Enter'); await page.keyboard.press('Escape'); same(await tagsOf(demo).count(), 2); }));
add('groups-search', 'typical', ['groups', 'label (group)'], 'Type "li"', 'Linus alone, under Engineers', look('groups', async ({ demo, scope, page }) => { await combo(demo).click(); await page.keyboard.type('li'); await pause(demo); same(await texts(options(scope)), ['Linus']); same(await texts(popup(scope).locator('.ads-select-group-label')), ['Engineers']); }));
add('custom-press', 'typical', ['custom', 'popupRender (api)', 'tagRender (api)'], 'Press the button in the list, then remove the custom tag', 'the button counts, the list stays; no tag', look('custom', async ({ demo, scope, page }) => { await open(demo, 2); await popup(scope).getByRole('button').click(); must(await isOpen(scope), 'closed'); same(await popup(scope).getByRole('button').innerText(), 'Add a person (1)'); await page.keyboard.press('Escape'); await demo.getByRole('button', { name: 'Remove linus' }).click(); same(await demo.locator('.chip').count(), 0); }));
add('popup-places', 'typical', ['popup', 'placement (api)'], 'Pick each placement, open the second list', 'above or under the field, at its left or right edge', look('popup', async ({ demo, scope, page }) => { for (const place of ['bottomRight', 'topLeft', 'topRight']) { await demo.evaluate((one) => scrollTo(0, one.getBoundingClientRect().top + scrollY - 330)); await open(demo); await pick(scope, place); await open(demo, 1); const f = await box(roots(demo).nth(1)); const p = await box(popup(scope)); must(place.startsWith('top') ? p.bottom <= f.y + 1 : p.y >= f.bottom - 1, `${place}: the wrong side`); await sound(scope, LIVE); await page.keyboard.press('Escape'); await pause(demo); } }, PRESSED));
add('popup-scroll', 'edge [many-items, keyboard-only]', ['popup', 'listHeight (api)'], 'End, then PageUp in the list of forty', 'the highlighted option is in view', look('popup', async ({ demo, scope, page, focus }) => { await focus(combo(demo, 4)); await page.keyboard.press('ArrowDown'); await page.keyboard.press('End'); await pause(demo); const list = await box(popup(scope).getByRole('listbox')); const last = await box(options(scope).last()); must(last.bottom <= list.bottom + 1, 'the last option is not in view'); await page.keyboard.press('PageUp'); await pause(demo); const active = await box(popup(scope).locator('.ads-select-option-active')); must(active.y >= list.y - 1, 'the highlight is not in view'); }));
add('popup-button', 'typical', ['popup', 'open (api)'], 'Open the list from the page, press outside', 'open, then closed and reported once', look('popup', async ({ demo, scope, page }) => { await demo.getByRole('button', { name: 'Open from the page' }).click(); await pause(demo); must(await isOpen(scope), 'not open'); await page.mouse.click(3, 3); await pause(demo); must(!(await isOpen(scope)), 'still open'); same(await demo.getByRole('status').innerText(), 'onopenchange(false)'); }, PRESSED));
add('control-locked', 'edge [wrong-value, double-click]', ['control', 'value (api)'], 'Pick another plan while it is locked, then unlocked', 'Free, then Pro', look('control', async ({ demo, scope }) => { await open(demo); await pick(scope, 'Pro'); same(await shown(demo), 'Free'); await demo.getByRole('checkbox').click(); await open(demo); await pick(scope, 'Pro'); same(await shown(demo), 'Pro'); }));
add('labels-press', 'typical', ['labels'], 'Press the label of a field that does not search', 'the field has the focus, the list is closed', look('labels', async ({ demo, scope }) => { await demo.getByText('Fruit', { exact: true }).click(); must(await combo(demo).evaluate((one) => one === document.activeElement), 'no focus'); must(!(await isOpen(scope)), 'open'); }));
add('children-insert', 'edge [live-change, rapid]', ['children', 'children (api)', 'children (group)'], 'Insert an option, reverse the group, open the list', 'the order of the markup', look('children', async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Insert an option' }).click(); await demo.getByRole('button', { name: 'Reverse the group' }).click(); await open(demo); same((await texts(options(scope))).slice(0, 5), ['Option A', 'Inserted in the middle', 'Option D', 'Option C', 'Option B']); }));
add('responsive-type', 'edge [long-text, rapid]', ['responsive', 'maxTagCount (api)'], 'Type a text longer than the row, then remove it', 'one row all the time', look('responsive', async ({ demo, page, view }) => { await combo(demo).click(); await page.keyboard.insertText('a long name '.repeat(8)); await pause(demo); near((await box(roots(demo).first())).h, heights(view).medium); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.press('Delete'); await pause(demo); near((await box(roots(demo).first())).h, heights(view).medium); }));

const ratio = (scope, a, b) => scope.evaluate(([one, two]) => { const lum = (c) => { const [r, g, bl] = c.match(/[\d.]+/g).map(Number).map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; }; const [x, y] = [lum(one), lum(two)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }, [a, b]);
add('status-focus', 'edge [keyboard-only]', ['appearance', 'status (api)'], 'The keyboard focus on the fields with a status', 'an outline, or a border that changes by 3:1', look('appearance', async ({ demo, scope, focus }) => {
  for (const name of ['Error', 'Warning']) {
    const field = demo.locator('.ads-select').filter({ has: demo.page().getByRole('combobox', { name, exact: true }) });
    const before = await css(field, 'borderBottomColor');
    await focus(field.getByRole('combobox'));
    await pause(demo);
    const after = await css(field, 'borderBottomColor');
    must((await css(field, 'outlineStyle')) === 'solid' || (await ratio(scope, before, after)) >= 3, `${name}: the border stays ${after}, no outline`);
  }
}));

// ---- Values that no example has, in the playground (a production build: a wrong value gives the default) ----
own('v-value', 'value (api)', 'empty, only-spaces, long-text, rtl, emoji, wrong-value', 'Values that no option has', 'each is shown as its own text; a long one is cut', value([F('options={FRUIT} value=""'), F('options={FRUIT} value="   "'), F('options={FRUIT} value={LONG}'), F('options={FRUIT} value="👩‍👩‍👧"'), F('options={FRUIT} value={0}'), F('options={FRUIT} value={NaN}'), `  <div dir="rtl">${F('options={FRUIT} value="نص عربي"')}</div>`].join('\n')));
own('v-value-live', 'value (api)', 'live-change, change-while-open', 'The page changes the value while the list is open', 'the field and the mark follow', value(`${F("options={FRUIT} value={on ? 'Apple' : 'Cherry'}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await shown(section), 'Cherry'); same(await texts(popup(scope).locator('[aria-selected="true"]')), ['Cherry']); }));
own('v-mode', 'mode (api)', 'wrong-value, live-change', 'multiple, then a mode that does not exist', 'one value without a tag', value(`${F("options={FRUIT} value={['Apple', 'Cherry']} mode={on ? 'multiple' : ('star' as never)}")}${BUTTON}`, TURN, async ({ section }) => { same(await tagsOf(section).count(), 2); await press(section); same([await tagsOf(section).count(), await shown(section)], [0, 'Apple']); }));
own('v-options', 'options (api)', 'no-items, one-item, many-items, long-item', 'No options, one, a thousand, long ones', 'an empty picture; the others fit the screen', value([F('options={[]}'), F("options={['Only']}"), F('options={Array.from({ length: 1000 }, (_, i) => i)}'), F('options={[LONG, LONG.repeat(3)]}')].join('\n'), '', async ({ section, scope, page }) => { for (let i = 0; i < 4; i++) { await open(section, i); must(await isOpen(scope), 'not open'); await sound(scope, '#app'); if (i < 3) { await page.keyboard.press('Escape'); await pause(section); } } }));
own('v-options-odd', 'options (api)', 'wrong-value, change-while-open, live-change', 'Entries that are no options, two of one value; replaced while open', 'the odd ones are left out; the new list is shown', value(`${F("options={on ? ([null, undefined, {}, true, 'a', 'a', { value: 'b' }] as never) : ['x']}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); same(await texts(options(scope)), ['a', 'a', 'b']); await press(section); same(await texts(options(scope)), ['x']); }));
own('v-names', 'fieldNames (api)', 'wrong-value, empty', 'Keys that the data does not have', 'an empty list, no error', value(F("options={[{ id: 1, name: '' }]} fieldNames={{ value: 'no', label: 'name' }}"), '', async ({ section, scope }) => { await open(section); same(await options(scope).count(), 0); }));
own('v-names-live', 'fieldNames (api)', 'live-change', 'The key of the label changes', 'the other label is shown', value(`${F("options={[{ value: 1, a: 'One', b: 'Eins' }]} value={1} fieldNames={{ label: on ? 'a' : 'b' }}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await shown(section), 'Eins'); }));
own('v-placeholder', 'placeholder (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts, in the three kinds of field', 'a long one is cut before the arrow', value([F('placeholder="" options={FRUIT}'), F('placeholder="   " options={FRUIT}'), F('placeholder={LONG} options={FRUIT}'), F('placeholder={LONG} showSearch options={FRUIT}'), F('placeholder={LONG} mode="multiple" options={FRUIT}'), `  <div dir="rtl">${F('placeholder="اختر فاكهة" options={FRUIT}')}</div>`].join('\n')));
own('v-placeholder-live', 'placeholder (api)', 'live-change, emoji', 'It comes and goes', 'the height stays', value(`${F("options={FRUIT} placeholder={on ? '🍎 Pick' : undefined}")}${BUTTON}`, TURN, async ({ section }) => { const before = await box(roots(section).first()); await press(section); near((await box(roots(section).first())).h, before.h, 0.1); }));
own('v-disabled', 'disabled (api)', 'live-change, change-while-open, disabled-mix', 'Turned on while the list is open, with everything else', 'the list closes, no cross, the size stays', value(`${F('options={FRUIT} value="Apple" allowClear status="error" disabled={!on}')}${BUTTON}`, TURN, async ({ section, scope }) => { const before = await box(roots(section).first()); await open(section); await press(section); must(!(await isOpen(scope)), 'still open'); near((await box(roots(section).first())).w, before.w, 0.1); }));
own('v-disabled-tags', 'disabled (api)', 'disabled-mix, double-click', 'A disabled field with tags, pressed twice', 'gray tags without crosses, no list', value(F('options={FRUIT} mode="multiple" value={[\'Apple\', \'Cherry\']} disabled'), '', async ({ section, scope }) => { await roots(section).first().dblclick({ force: true }); must(!(await isOpen(scope)), 'open'); same(await tagsOf(section).getByRole('button').count(), 0); }));
own('v-loading', 'loading (api)', 'live-change, rapid', 'On and off many times', 'no size changes', value(`${F('options={FRUIT} value="Apple" loading={!on}')}\n${F('options={FRUIT} mode="multiple" value={[\'Apple\']} loading={!on}')}${BUTTON}`, TURN, async ({ section }) => { const before = await widths(section); await press(section, 21); same(await widths(section), before); }));
own('v-loading-mix', 'loading (api)', 'disabled-mix', 'Loading and disabled, and without an arrow', 'a gray spinner; a spinner', value([F('options={FRUIT} loading disabled'), F('options={FRUIT} loading suffix={null}')].join('\n'), '', async ({ section }) => same(await section.locator('.ads-select-suffix').count(), 2)));
own('v-size', 'size (api)', 'wrong-value, live-change', 'small, then a size that does not exist', 'the middle one', value(`${F("options={FRUIT} size={on ? 'small' : ('huge' as never)}")}${BUTTON}`, TURN, async ({ section, view }) => { await press(section); near((await box(roots(section).first())).h, heights(view).medium); }));
own('v-size-tags', 'size (api)', 'many-items', 'Many tags in the three sizes', 'the rows wrap, the tags stay inside', value(['large', 'medium', 'small'].map((one) => F(`size="${one}" mode="multiple" options={FRUIT} value={['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape']}`)).join('\n')));
own('v-size-letters', 'size (api)', 'long-text', 'Letters that go under the line, in tags of the three sizes', 'no letter is cut at the bottom', value(['large', 'medium', 'small'].map((one) => F(`size="${one}" mode="multiple" options={FRUIT} value={['Apple', 'gypsy quay']}`)).join('\n'), '', async ({ section }) => {
  const cut = await tagsOf(section, 2).first().evaluate((tag) => {
    const text = tag.querySelector('[class*="tag-text"]');
    const range = document.createRange();
    range.selectNodeContents(text);
    const style = getComputedStyle(text);
    const pen = document.createElement('canvas').getContext('2d');
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const m = pen.measureText('gypq');
    const baseline = range.getBoundingClientRect().top + m.fontBoundingBoxAscent;
    return baseline + m.actualBoundingBoxDescent - text.getBoundingClientRect().bottom;
  });
  must(cut <= 0.25, `the letters are cut by ${cut.toFixed(2)} px`);
}, ['320-light', '768-light', '1440-dark']));
own('v-size-row', 'mode (api)', 'long-item', 'One long tag, no text typed, the field not in use', 'the field is one row high', value(F('mode="multiple" options={[LONG]} value={[LONG]}'), '', async ({ section, view }) => near((await box(roots(section).first())).h, heights(view).medium)));
own('v-variant', 'variant (api)', 'wrong-value, live-change, rapid', 'underlined and a variant that does not exist, many times', 'a border on every side', value(`${F("options={FRUIT} variant={on ? 'underlined' : ('star' as never)}")}${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await css(roots(section).first(), 'borderTopWidth'), '1px'); }));
own('v-variant-mix', 'variant (api)', 'disabled-mix', 'Every variant with each status, and disabled', 'red, yellow and gray in each', value(['outlined', 'filled', 'borderless', 'underlined'].map((one) => ['status="error"', 'status="warning"', 'disabled'].map((other) => F(`variant="${one}" ${other} options={FRUIT} value="Apple"`)).join('\n')).join('\n')));
own('v-status', 'status (api)', 'wrong-value, live-change', 'error, then a status that does not exist', 'a plain field that is not invalid', value(`${F("options={FRUIT} status={on ? 'error' : ('sad' as never)}")}${BUTTON}`, TURN, async ({ section }) => { same(await combo(section).getAttribute('aria-invalid'), 'true'); await press(section); must((await combo(section).getAttribute('aria-invalid')) !== 'true', 'still invalid'); }));
own('v-status-focus', 'status (api)', 'keyboard-only', 'The keyboard focus on every variant with an error', 'an outline around each', value(['outlined', 'filled', 'borderless', 'underlined'].map((one) => F(`variant="${one}" status="error" options={FRUIT}`)).join('\n'), '', async ({ section, focus }) => { for (let i = 0; i < 4; i++) { await focus(combo(section, i)); same([i, await css(roots(section).nth(i), 'outlineStyle')], [i, 'solid']); } }));
for (const name of ['prefix', 'suffix']) {
  own(`v-${name}`, `${name} (api)`, 'empty, only-spaces, long-text, rtl', 'Odd texts, with one value and with tags', 'a long one leaves room for the value', value([F(`options={FRUIT} value="Apple" ${name}=""`), F(`options={FRUIT} value="Apple" ${name}="   "`), F(`options={FRUIT} value="Apple" ${name}={LONG}`), F(`options={FRUIT} mode="multiple" value={['Apple']} ${name}={LONG}`), `  <div dir="rtl">${F(`options={FRUIT} value="Apple" ${name}="سعر"`)}</div>`].join('\n')));
  own(`v-${name}-live`, `${name} (api)`, 'live-change, change-while-open', 'It comes and goes while the list is open', 'the list stays, the height too', value(`${F(`options={FRUIT} value="Apple" ${name}={on ? undefined : 'kg'}`)}${BUTTON}`, TURN, async ({ section, scope }) => { const before = await box(roots(section).first()); await open(section); await press(section); must(await isOpen(scope), 'closed'); near((await box(roots(section).first())).h, before.h, 0.1); }));
}
own('v-clear', 'allowClear (api)', 'double-click, empty, long-text', 'A cross pressed twice; an empty name and a long icon', 'cleared once, the list stays closed; the long one leaves room', value([F('options={FRUIT} bind:value={v} allowClear'), F("options={FRUIT} value=\"Apple\" allowClear={{ label: '', clearIcon: LONG }}")].join('\n'), "  let v = $state<string | null>('Apple');\n", async ({ section }) => { await section.locator('.ads-select-clear').first().dblclick({ force: true }); await pause(section); same(await shown(section), ''); }));
own('v-clear-open', 'allowClear (api)', 'change-while-open, keyboard-only', 'Tab to the cross, Enter', 'empty, the focus is in the field', value(F('options={FRUIT} value="Apple" allowClear'), '', async ({ section, page, focus }) => { await focus(combo(section)); await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await pause(section); same(await shown(section), ''); must(await combo(section).evaluate((one) => one === one.ownerDocument.activeElement), 'the focus is lost'); }));
own('v-remove', 'removeIcon (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the icon of a tag', 'the tag stays inside the field', value([F('removeIcon="" mode="multiple" options={FRUIT} value={[\'Apple\']}'), F('removeIcon="   " mode="multiple" options={FRUIT} value={[\'Apple\']}'), F('removeIcon={LONG} mode="multiple" options={FRUIT} value={[\'Apple\']}'), `  <div dir="rtl">${F('removeIcon="حذف" mode="multiple" options={FRUIT} value={[\'Apple\']}')}</div>`].join('\n')));
own('v-remove-live', 'removeIcon (api)', 'live-change, emoji', 'An emoji, then none', 'the cross is back', value(`${F("removeIcon={on ? '🗑' : undefined} mode=\"multiple\" options={FRUIT} value={['Apple']}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await tagsOf(section).locator('svg').count(), 1); }));
own('v-mark', 'menuItemSelectedIcon (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the mark, the third list open', 'the text of the option keeps its room', value([F('menuItemSelectedIcon="" options={FRUIT} value="Apple"'), F('menuItemSelectedIcon="   " options={FRUIT} value="Apple"'), `  <div dir="rtl">${F('menuItemSelectedIcon="تم" options={FRUIT} value="Apple"')}</div>`, F('menuItemSelectedIcon={LONG} options={FRUIT} value="Apple"')].join('\n'), '', async ({ section, scope }) => { await open(section, 3); const one = options(scope).first(); const row = await box(one); const mark = await one.locator('.ads-select-option-state').evaluate((e) => Math.max(...[e, ...e.children].map((part) => part.getBoundingClientRect().right))); must(mark <= row.right + 1, `the mark is ${Math.round(mark - row.right)} px past the option`); }));
own('v-mark-live', 'menuItemSelectedIcon (api)', 'live-change, change-while-open', 'It changes while the list is open', 'the mark of the page', value(`${F("menuItemSelectedIcon={on ? undefined : '✔'} mode=\"multiple\" options={FRUIT} value={['Apple']}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await options(scope).first().locator('.ads-select-option-state').innerText(), '✔'); }));
own('v-wait', 'loadingIcon (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the spinner', 'a long one leaves room for the value', value([F('loadingIcon="" loading options={FRUIT} value="Apple"'), F('loadingIcon="   " loading options={FRUIT} value="Apple"'), F('loadingIcon={LONG} loading options={FRUIT} value="Apple"'), `  <div dir="rtl">${F('loadingIcon="جار" loading options={FRUIT} value="Apple"')}</div>`].join('\n')));
own('v-wait-live', 'loadingIcon (api)', 'live-change', 'A text, then none', 'the spinner is back', value(`${F("loadingIcon={on ? 'wait' : undefined} loading options={FRUIT}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.locator('.ads-select-suffix svg').count(), 1); }));
own('v-search', 'showSearch (api)', 'live-change, change-while-open', 'Turned on while the list is open', 'the list stays, the value too', value(`${F('options={FRUIT} value="Apple" showSearch={!on}')}${BUTTON}`, TURN, async ({ section }) => { await open(section); await press(section); same(await shown(section), 'Apple'); await combo(section).click(); }));
own('v-search-off', 'showSearch (api)', 'keyboard-only', 'Tags that do not search: Down, Enter, Backspace', 'a tag comes and goes', value(F('options={FRUIT} mode="multiple" showSearch={false}'), '', async ({ section, page, focus }) => { await focus(combo(section)); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await pause(section); same(await tagsOf(section).count(), 1); await page.keyboard.press('Backspace'); await pause(section); same(await tagsOf(section).count(), 0); }));
own('v-text', 'searchValue (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts given by the page, the lists open', 'the text of the page is in the field; nothing past it', value([F('searchValue="" open showSearch options={FRUIT}'), '  <div style="height: 330px"></div>', F('searchValue="   " open showSearch options={FRUIT}'), '  <div style="height: 200px"></div>', F('searchValue={LONG} open showSearch options={FRUIT}'), '  <div style="height: 200px"></div>', `  <div dir="rtl">${F('searchValue="تفاح" open showSearch options={FRUIT}')}</div>`].join('\n'), '', async ({ section }) => same(await combo(section, 2).inputValue(), 'A very long text that does not fit in the field of any phone and goes on')));
own('v-text-live', 'searchValue (api)', 'live-change, change-while-open', 'The page changes the text while the list is open', 'the list is filtered again', value(`${F("searchValue={on ? 'a' : 'ch'} showSearch options={FRUIT} open")}${BUTTON}`, TURN, async ({ section, scope }) => { await press(section); same(await texts(options(scope)), ['Cherry']); }));
own('v-filter', 'filterOption (api)', 'wrong-value, no-items', 'A function that keeps nothing', 'the empty picture', value(F('filterOption={() => false} showSearch options={FRUIT}'), '', async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('a'); await pause(section); same(await options(scope).count(), 0); }));
own('v-filter-live', 'filterOption (api)', 'live-change, change-while-open', 'Turned off while a text filters', 'the whole list is back', value(`${F('filterOption={on} showSearch options={FRUIT}')}${BUTTON}`, TURN, async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('ch'); await pause(section); same(await options(scope).count(), 1); await press(section); same(await options(scope).count(), 3); }));
own('v-sort', 'filterSort (api)', 'live-change, change-while-open', 'The order is turned while a text filters', 'Cherry, Banana, Apple', value(`${F("filterSort={(a, b) => (on ? 1 : -1) * String(a.value).localeCompare(String(b.value))} filterOption={() => true} showSearch options={FRUIT}")}${BUTTON}`, TURN, async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('a'); await press(section); same(await texts(options(scope)), ['Cherry', 'Banana', 'Apple']); }));
own('v-sort-odd', 'filterSort (api)', 'wrong-value', 'A function that returns NaN', 'the order of the list, no error', value(F('filterSort={() => NaN} filterOption={() => true} showSearch options={FRUIT}'), '', async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('a'); await pause(section); same(await options(scope).count(), 3); }));
own('v-prop', 'optionFilterProp (api)', 'empty, only-spaces, long-text, rtl, wrong-value', 'Keys that no option has', 'nothing matches, no error', value([F('optionFilterProp="" showSearch options={FRUIT}'), F('optionFilterProp="   " showSearch options={FRUIT}'), F("optionFilterProp={'x'.repeat(80)} showSearch options={FRUIT}"), F('optionFilterProp="نص" showSearch options={FRUIT}')].join('\n'), '', async ({ section, scope, page }) => { await combo(section, 3).click(); await page.keyboard.type('a'); await pause(section); same(await options(scope).count(), 0); }));
own('v-prop-live', 'optionFilterProp (api)', 'live-change, change-while-open', 'From the label to the value while a text filters', 'the other option matches', value(`${F("optionFilterProp={on ? 'label' : 'value'} showSearch options={[{ value: 'x', label: 'y' }, { value: 'y', label: 'z' }]}")}${BUTTON}`, TURN, async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('y'); await press(section); same(await texts(options(scope)), ['z']); }));
own('v-keep', 'autoClearSearchValue (api)', 'live-change, rapid', 'Off, a pick, then on, a pick', 'the text stays, then goes', value(`${F('autoClearSearchValue={!on} mode="multiple" options={FRUIT}')}${BUTTON}`, TURN, async ({ section, page }) => { await combo(section).click(); await page.keyboard.type('a'); await page.keyboard.press('Enter'); same(await combo(section).inputValue(), 'a'); await press(section); await page.keyboard.press('Enter'); await pause(section); same(await combo(section).inputValue(), ''); }));
own('v-keep-long', 'autoClearSearchValue (api)', 'long-text, paste', 'A long text that stays after the tags', 'the field grows by rows, the text scrolls', value(F('autoClearSearchValue={false} filterOption={false} mode="multiple" options={FRUIT}') + "\n  <i hidden>{'x'.repeat(3)}</i>", '', async ({ section, page }) => { await combo(section).click(); await page.keyboard.insertText('a long text '.repeat(9)); await page.keyboard.press('Enter'); same(await tagsOf(section).count(), 1); }));
own('v-count', 'maxTagCount (api)', 'zero, negative, huge, wrong-value', '0, -1, 1000000 and a word', 'only the rest; only the rest or all; all; no error', value([F("maxTagCount={0} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana']}"), F("maxTagCount={-1} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana']}"), F("maxTagCount={1000000} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana']}"), F("maxTagCount={'many' as never} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana']}")].join('\n'), '', async ({ section }) => { same(await texts(tagsOf(section, 0)), ['+ 2 ...']); same((await texts(tagsOf(section, 2))).length, 2); must(!(await texts(tagsOf(section, 1))).some((one) => one.includes('+ 3')), 'more hidden than there are'); }));
own('v-count-live', 'maxTagCount (api)', 'live-change, many-items, rapid', 'From one row to a number and back', 'one row again', value(`${F("maxTagCount={on ? 'responsive' : 3} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape']}")}${BUTTON}`, TURN, async ({ section, view }) => { await press(section); await press(section); near((await box(roots(section).first())).h, heights(view).medium); }));
own('v-rest', 'maxTagPlaceholder (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts for the rest', 'a long one is cut inside the field', value(['""', '"   "', '{LONG}', '"المزيد"'].map((one, i) => `  <div dir="${i === 3 ? 'rtl' : 'ltr'}">${F(`maxTagPlaceholder=${one} maxTagCount={1} mode="multiple" options={FRUIT} value={['Apple', 'Banana']}`)}</div>`).join('\n')));
own('v-rest-live', 'maxTagPlaceholder (api)', 'live-change, long-text', 'A long text in the one row, then none', 'one row; "+ 1 ..."', value(`${F("maxTagPlaceholder={on ? LONG : undefined} maxTagCount=\"responsive\" mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape']}")}${BUTTON}`, TURN, async ({ section, scope, view }) => { await pause(section); await sound(scope, '#app'); near((await box(roots(section).first())).h, heights(view).medium); await press(section); near((await box(roots(section).first())).h, heights(view).medium); }));
own('v-length', 'maxTagTextLength (api)', 'zero, negative, huge, emoji', '0, -1, 1000000, and two of five emoji', 'only dots; the whole text or dots; whole; two emoji', value([0, -1, 1000000].map((one) => F(`maxTagTextLength={${one}} mode="multiple" options={FRUIT} value={['Banana']}`)).join('\n') + '\n' + F("maxTagTextLength={2} mode=\"multiple\" options={FRUIT} value={['👍👍👍👍👍']}"), '', async ({ section }) => { same((await texts(tagsOf(section, 1)))[0] === 'Banan...', false); same(await texts(tagsOf(section, 3)), ['👍👍...']); }));
own('v-length-live', 'maxTagTextLength (api)', 'live-change', 'From 3 to none', 'the whole text', value(`${F("maxTagTextLength={on ? 3 : undefined} mode=\"multiple\" options={FRUIT} value={['Banana']}")}${BUTTON}`, TURN, async ({ section }) => { same(await texts(tagsOf(section)), ['Ban...']); await press(section); same(await texts(tagsOf(section)), ['Banana']); }));
own('v-max', 'maxCount (api)', 'zero, negative, huge', '0, -1 and 1000000', 'every option is gray in the first two', value([0, -1, 1000000].map((one) => F(`maxCount={${one}} mode="multiple" options={FRUIT}`)).join('\n'), '', async ({ section, scope, page }) => { const gray = []; for (let i = 0; i < 3; i++) { await open(section, i); gray.push(await popup(scope).locator('[aria-disabled="true"]').count()); if (i < 2) { await page.keyboard.press('Escape'); await pause(section); } } same(gray, [3, 3, 0]); }));
own('v-max-live', 'maxCount (api)', 'live-change, change-while-open, paste', 'A limit under the number of values', 'the values stay, the rest is gray', value(`${F("maxCount={on ? undefined : 1} mode=\"multiple\" options={FRUIT} value={['Apple', 'Banana']}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await tagsOf(section).count(), 2); same(await popup(scope).locator('[aria-disabled="true"]').count(), 1); }));
own('v-tokens', 'tokenSeparators (api)', 'empty, only-spaces, paste', 'An empty separator and a space; "red  green" is pasted', 'two tags', value(F("tokenSeparators={['', ' ']} mode=\"tags\""), '', async ({ section, page }) => { await combo(section).click(); await page.keyboard.insertText('red  green '); await pause(section); same(await texts(tagsOf(section)), ['red', 'green']); }));
own('v-tokens-only', 'tokenSeparators (api)', 'wrong-value, rapid', 'Only separators', 'no tag, an empty field', value(F("tokenSeparators={[',']} mode=\"tags\""), '', async ({ section, page }) => { await combo(section).click(); await page.keyboard.type(',,,', { delay: 10 }); await pause(section); same([await tagsOf(section).count(), await combo(section).inputValue()], [0, '']); }));
const TAG = (body) => `  <Select aria-label="F" mode="multiple" options={FRUIT} value={['Apple', 'Banana']}>\n    {#snippet tagRender({ label, onclose })}${body}{/snippet}\n  </Select>`;
own('v-tag', 'tagRender (api)', 'long-text', 'A long tag', 'it stays inside the field', value(TAG('<span>{LONG} <button type="button" onclick={onclose}>x</button></span>')));
own('v-tag-press', 'tagRender (api)', 'rapid, double-click', 'The button of a tag pressed twice', 'the tag is gone, no error (the second press may fall on the field and open the list)', value(TAG('<span>{label as string} <button type="button" onclick={onclose}>x</button></span>'), '', async ({ section }) => { await section.getByRole('button', { name: 'x' }).first().dblclick(); await pause(section); }));
own('v-row', 'optionRender (api)', 'long-text, many-items', 'Long rows, one on two lines', 'the text is cut or wraps in the row', value('  <Select aria-label="F" options={FRUIT}>\n    {#snippet optionRender(option, index)}{#if index}{LONG}{:else}<div>{option.label}<br />second line</div>{/if}{/snippet}\n  </Select>', '', async ({ section }) => open(section)));
own('v-row-live', 'optionRender (api)', 'live-change, change-while-open', 'What it draws changes while the list is open', 'the new texts', value(`  <Select aria-label="F" options={FRUIT}>\n    {#snippet optionRender(option)}{on ? option.label : 'new'}{/snippet}\n  </Select>${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await texts(options(scope)), ['new', 'new', 'new']); }));
own('v-label', 'labelRender (api)', 'long-text, no-spaces', 'A long text, with one value and in a tag', 'cut inside the field', value(['value="Apple"', "mode=\"multiple\" value={['Apple']}"].map((one) => `  <Select aria-label="F" options={FRUIT} ${one}>\n    {#snippet labelRender()}<span>{LONG}</span>{/snippet}\n  </Select>`).join('\n')));
own('v-label-live', 'labelRender (api)', 'live-change', 'What it draws changes', 'the new text', value(`  <Select aria-label="F" options={FRUIT} value="Apple">\n    {#snippet labelRender(option)}{on ? option.label : 'new'}{/snippet}\n  </Select>${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await shown(section), 'new'); }));
own('v-none', 'notFoundContent (api)', 'empty, only-spaces, long-text, rtl', 'Odd texts for an empty list', 'the long one wraps in the list', value([F('notFoundContent="" options={[]}'), F('notFoundContent="   " options={[]}'), `  <div dir="rtl">${F('notFoundContent="لا شيء" options={[]}')}</div>`, F('notFoundContent={LONG} options={[]}')].join('\n'), '', async ({ section, scope, page }) => { for (let i = 0; i < 4; i++) { await open(section, i); await sound(scope, '#app'); if (i < 3) await page.keyboard.press('Escape'); await pause(section); } }));
own('v-none-live', 'notFoundContent (api)', 'live-change, change-while-open', 'It changes while the list is open', 'the new text', value(`${F("notFoundContent={on ? 'Wait' : 'Nothing'} options={[]}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await popup(scope).locator('.ads-select-empty').innerText(), 'Nothing'); }));
own('v-open', 'open (api)', 'live-change, rapid', 'Turned many times by the page', 'open at the end', value(`${F('open={!on} options={FRUIT}')}${BUTTON}`, TURN, async ({ section, scope }) => { await press(section, 21); must(await isOpen(scope), 'closed'); }));
own('v-open-disabled', 'open (api)', 'disabled-mix, no-items', 'Open and disabled; open and hidden', 'no list', value(`${F('open disabled options={FRUIT}')}`, '', async ({ section, scope }) => { await pause(section); must(!(await isOpen(scope)), 'open'); }));
own('v-place', 'placement (api)', 'wrong-value', 'A placement that does not exist', 'under the field', value(F("placement={'middle' as never} options={FRUIT}"), '', async ({ section, scope }) => { await open(section); must((await box(popup(scope))).y >= (await box(roots(section).first())).bottom - 1, 'not under the field'); }));
own('v-place-edge', 'placement (api)', 'many-items, live-change', 'At the right edge of the screen, wider than the field, above where there is no room', 'on the screen, under the field', value(`  <div style="display: flex; justify-content: flex-end; width: calc(100vw - 32px)"><Select aria-label="F" style="width: 90px" popupMatchSelectWidth={260} placement={on ? 'topLeft' : 'bottomLeft'} options={FRUIT} /></div>`, TURN, async ({ section, scope }) => { await open(section); must((await box(popup(scope))).y >= 0, 'above the screen'); }));
own('v-match', 'popupMatchSelectWidth (api)', 'zero, negative, huge', '0, -50 and 1000000', 'as wide as the field, twice; as wide as the screen', value([0, -50, 1000000].map((one) => F(`popupMatchSelectWidth={${one}} options={FRUIT}`)).join('\n'), '', async ({ section, scope, page }) => { for (let i = 0; i < 3; i++) { await open(section, i); const f = await box(roots(section).nth(i)); must((await box(popup(scope))).w >= f.w - 1, 'narrower than the field'); await sound(scope, '#app'); if (i < 2) await page.keyboard.press('Escape'); await pause(section); } }));
own('v-match-long', 'popupMatchSelectWidth (api)', 'long-item', 'As wide as its content, which is longer than the screen', 'the text is cut at the edge of the screen', value(F('popupMatchSelectWidth={false} style="width: 100px" options={[LONG.repeat(3), \'b\']}'), '', async ({ section }) => open(section)));
own('v-height', 'listHeight (api)', 'zero, negative, huge', '0, -10 and 1000000 with eighty options', 'the default height for the first two; the third is as high as its options, past the screen, because it was asked for', value([0, -10, 1000000].map((one) => F(`listHeight={${one}} options={Array.from({ length: 80 }, (_, i) => i)}`)).join('\n'), '', async ({ section, scope, page }) => { for (let i = 0; i < 3; i++) { await open(section, i); must((await box(popup(scope).getByRole('listbox'))).h > 20, `list ${i + 1} is ${(await box(popup(scope).getByRole('listbox'))).h} px high`); if (i < 2) { await sound(scope, '#app'); same((await box(popup(scope).getByRole('listbox'))).h, 256); } await page.keyboard.press('Escape'); await pause(section); } }));
own('v-height-live', 'listHeight (api)', 'live-change, change-while-open', 'Lower while the list is open', 'the list is lower at once', value(`${F('listHeight={on ? 256 : 90} options={Array.from({ length: 40 }, (_, i) => i)}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); near((await box(popup(scope).getByRole('listbox'))).h, 90); }));
own('v-container', 'container (api)', 'wrong-value', 'A function that gives nothing', 'the list is shown at the end of the page', value(F('container={() => null as never} options={FRUIT}'), '', async ({ section, scope }) => { await open(section); must(await isOpen(scope), 'no list'); }));
own('v-container-box', 'container (api)', 'many-items, long-item', 'A box that scrolls', 'the list is at the field; on a phone the screen moves a list that is wider than the box, and the box cuts it (specs/popup.md, known limitation)', value('  <div bind:this={host} style="position: relative; height: 200px; overflow: auto; border: 1px solid gray"><div style="height: 60px"></div><Select aria-label="F" container={() => host!} options={[...FRUIT, LONG]} /><div style="height: 400px"></div></div>', '  let host = $state<HTMLElement>();\n', async ({ section, scope, view }) => { await open(section); if (view.width > 400) near((await box(popup(scope))).x, (await box(roots(section).first())).x, 2); }));
const PANEL = (body) => `  <Select aria-label="F" options={FRUIT}>\n    {#snippet popupRender(list)}${body}{/snippet}\n  </Select>`;
own('v-panel', 'popupRender (api)', 'long-text, no-spaces', 'A long line and an input under the list', 'the line wraps, the input takes the focus, the list stays', value(PANEL("{@render list()}<div>{LONG}</div><Input aria-label=\"New\" />"), '', async ({ section, scope, page }) => { await open(section); await popup(scope).getByRole('textbox', { name: 'New' }).click(); await page.keyboard.type('Kiwi'); await pause(section); must(await isOpen(scope), 'closed'); same(await popup(scope).getByRole('textbox', { name: 'New' }).inputValue(), 'Kiwi'); }));
own('v-panel-none', 'popupRender (api)', 'wrong-value, empty', 'It leaves the list out', 'its own text, no error', value(PANEL('<p>{on ? "Only this" : ""}</p>'), TURN, async ({ section, scope }) => { await open(section); same(await popup(scope).innerText(), 'Only this'); }));
own('v-first', 'defaultActiveFirstOption (api)', 'keyboard-only', 'Off: open by a press, Enter', 'nothing is highlighted, nothing is picked', value(F('defaultActiveFirstOption={false} options={FRUIT}'), '', async ({ section, scope, page }) => { await open(section); same(await popup(scope).locator('.ads-select-option-active').count(), 0); await page.keyboard.press('Enter'); same(await shown(section), ''); }));
own('v-first-disabled', 'defaultActiveFirstOption (api)', 'disabled-mix', 'The first options are disabled', 'the first usable one is highlighted', value(F("defaultActiveFirstOption options={[{ value: 1, disabled: true }, { value: 2 }]}"), '', async ({ section, scope }) => { await open(section); same(await texts(popup(scope).locator('.ads-select-option-active')), ['2']); }));
own('v-children', 'children (api)', 'no-items, live-change, change-while-open', 'No children, then two', 'an empty picture, then the options', value(`  <Select aria-label="F">{#if !on}<SelectOption value="a" /><SelectOption value="b" />{/if}</Select>\n  <i hidden>children</i>${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); same(await options(scope).count(), 0); await press(section); same(await texts(options(scope)), ['a', 'b']); }));
own('v-children-many', 'children (api)', 'many-items, long-item', 'Two hundred options as markup', 'the list scrolls', value('  <Select aria-label="F">{#each Array.from({ length: 200 }) as _, i (i)}<SelectOption value={i} label={i ? `Option ${i}` : LONG} />{/each}</Select>\n  <i hidden>children</i>', '', async ({ section, scope }) => { await open(section); same(await options(scope).count(), 200); }));
own('v-class', 'classNames (api)', 'live-change, wrong-value', 'Classes and a part that does not exist, then none', 'nothing stays', value(`${F("classNames={on ? ({ item: 'x', nothing: 'y' } as never) : undefined} options={FRUIT} value=\"Apple\"")}${BUTTON}`, TURN, async ({ section }) => { same(await section.locator('.x').count(), 1); await press(section); same(await section.locator('.x').count(), 0); }));
own('v-class-tags', 'classNames (api)', 'many-items', 'A class on the options of a long list', 'on each of them', value(F("classNames={{ listItem: 'x' }} options={Array.from({ length: 30 }, (_, i) => i)}"), '', async ({ section, scope }) => { await open(section); same(await popup(scope).locator('.x').count(), 30); }));
own('v-styles', 'styles (api)', 'transparent, current-color', 'A transparent arrow, an outline in the color of the text', 'both are drawn', value(F("styles={{ suffix: { color: 'transparent' }, root: { outline: '1px solid currentColor' } }} options={FRUIT}"), '', async ({ section }) => same(await css(section.locator('.ads-select-suffix'), 'color'), 'rgba(0, 0, 0, 0)')));
own('v-styles-live', 'styles (api)', 'live-change, huge', 'A list of 9999999 px, then none', 'on the screen in both', value(`${F("styles={on ? { list: { height: '9999999px' } } : undefined} options={FRUIT}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await sound(scope, '#app'); await press(section); }));

// ---- The entries: groups and options ----
const LIST = (entries) => F(`options={${entries}}`);
own('g-label', 'label (group)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the label', 'a long one is cut in the list', value(LIST("[{ label: '', options: ['a'] }, { label: '   ', options: ['b'] }, { label: LONG, options: ['c'] }, { label: 'فاكهة', options: ['d'] }]"), '', async ({ section }) => open(section)));
own('g-label-number', 'label (group)', 'zero, negative, huge', 'Numbers as labels', 'each is drawn', value(LIST("[{ label: 0, options: ['a'] }, { label: -5, options: ['b'] }, { label: 1000000, options: ['c'] }]"), '', async ({ section, scope }) => { await open(section); same(await texts(popup(scope).locator('.ads-select-group-label')), ['0', '-5', '1000000']); }));
own('g-label-live', 'label (group)', 'live-change, change-while-open, no-items', 'It changes while the list is open; a group of no options', 'the new text', value(`${LIST("[{ label: on ? 'One' : 'Two', options: ['a'] }, { label: 'None', options: [] }]")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same((await texts(popup(scope).locator('.ads-select-group-label')))[0], 'Two'); }));
own('g-class', 'class (group)', 'long-text, empty, rtl, only-spaces', 'An empty class, two classes, a long one', 'the classes are on the groups', value(LIST("[{ label: 'A', class: '', options: ['a'] }, { label: 'B', class: '   ', options: ['b'] }, { label: 'نص', class: 'x y '.repeat(20), options: ['c'] }]"), '', async ({ section, scope }) => { await open(section); same(await popup(scope).locator('.ads-select-group.x.y').count(), 1); }));
own('g-class-live', 'class (group)', 'live-change', 'It goes while the list is open', 'no class is left', value(`${LIST("[{ label: 'A', class: on ? 'x' : undefined, options: ['a'] }]")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await popup(scope).locator('.x').count(), 0); }));
const GROUP = (inner, props = 'label="G"') => `  <Select aria-label="F"><SelectOptGroup ${props}>${inner}</SelectOptGroup></Select>\n  <i hidden>children</i>`;
own('g-children', 'children (group)', 'no-items, live-change, change-while-open', 'A group without options, then with one', 'the option comes', value(`${GROUP('{#if !on}<SelectOption value="a" />{/if}')}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await texts(options(scope)), ['a']); }));
own('g-children-many', 'children (group)', 'many-items, long-item', 'A hundred options in a group', 'the list scrolls', value(GROUP('{#each Array.from({ length: 100 }) as _, i (i)}<SelectOption value={i} label={i ? `${i}` : LONG} />{/each}'), '', async ({ section, scope }) => { await open(section); same(await options(scope).count(), 100); }));
own('o-value', 'value (option)', 'empty, only-spaces, zero, long-text, rtl, negative, huge', 'Odd values without a label', 'every row can be picked', value(`${LIST("[{ value: '' }, { value: '   ' }, { value: 0 }, { value: -1 }, { value: 1000000 }, { value: LONG }, { value: 'نص' }]")}`, '', async ({ section, scope }) => { await open(section); const all = await options(scope).evaluateAll((list) => list.map((one) => Math.round(one.getBoundingClientRect().height))); must(new Set(all).size === 1, `the rows are ${all} px high`); await options(scope).nth(2).click(); await pause(section); same(await shown(section), '0'); }));
own('o-value-empty', 'value (option)', 'empty, live-change', 'The option of an empty value is picked', 'its label is in the field, not the placeholder', value(F("placeholder=\"Pick\" options={[{ value: '', label: 'Any' }, { value: 'a' }]}"), '', async ({ section, scope }) => { await open(section); await pick(scope, 'Any'); same(await shown(section), 'Any'); }));
own('o-label', 'label (option)', 'empty, only-spaces, long-text, rtl, emoji', 'Odd labels', 'rows of one height; a long one is cut', value(LIST("[{ value: 1, label: '' }, { value: 2, label: '   ' }, { value: 3, label: LONG }, { value: 4, label: 'نص' }, { value: 5, label: '👩‍👩‍👧' }]"), '', async ({ section, scope }) => { await open(section); const all = await options(scope).evaluateAll((list) => list.map((one) => Math.round(one.getBoundingClientRect().height))); must(new Set(all).size === 1, `the rows are ${all} px high`); }));
own('o-label-number', 'label (option)', 'zero, negative, huge', 'Numbers as labels, 0 is picked', 'each is drawn, 0 is in the field', value(F("value={1} options={[{ value: 1, label: 0 }, { value: 2, label: -5 }, { value: 3, label: 1000000 }]}"), '', async ({ section, scope }) => { same(await shown(section), '0'); await open(section); same(await texts(options(scope)), ['0', '-5', '1000000']); }));
own('o-label-live', 'label (option)', 'live-change, no-spaces', 'The label of the picked option becomes a long word', 'cut in the field', value(`${F("options={[{ value: 1, label: on ? 'One' : 'W'.repeat(120) }]} value={1}")}${BUTTON}`, TURN, async ({ section }) => press(section)));
own('o-disabled', 'disabled (option)', 'live-change, change-while-open, disabled-mix', 'The highlighted option is turned off', 'gray, Enter does not pick it', value(`${LIST("[{ value: 'a', disabled: !on }, { value: 'b' }]")}${BUTTON}`, TURN, async ({ section, page }) => { await open(section); await press(section); await page.keyboard.press('Enter'); await pause(section); must((await shown(section)) !== 'a', 'the disabled option was picked'); }));
own('o-disabled-all', 'disabled (option)', 'keyboard-only, disabled-mix', 'Every option is disabled; the picked tag too', 'no cross on the tag; Backspace keeps it', value(F("mode=\"multiple\" value={['a']} options={[{ value: 'a', disabled: true }, { value: 'b', disabled: true }]}"), '', async ({ section, page, focus }) => { await focus(combo(section)); await page.keyboard.press('Backspace'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); same([await tagsOf(section).count(), await tagsOf(section).getByRole('button').count()], [1, 0]); }));
own('o-class', 'class (option)', 'empty, only-spaces, long-text, rtl', 'Odd classes', 'the good ones are on the option', value(LIST("[{ value: 'a', class: '' }, { value: 'b', class: '   ' }, { value: 'نص', class: 'x y '.repeat(20) }]"), '', async ({ section, scope }) => { await open(section); same(await popup(scope).locator('.ads-select-option.x.y').count(), 1); }));
own('o-class-live', 'class (option)', 'live-change', 'It goes while the list is open', 'no class is left', value(`${LIST("[{ value: 'a', class: on ? 'x' : undefined }]")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same(await popup(scope).locator('.x').count(), 0); }));
const CHILD = (inner, props = 'value="a" label="A"') => `  <Select aria-label="F" value="a"><SelectOption ${props}>${inner}</SelectOption><SelectOption value="b" /></Select>\n  <i hidden>children</i>`;
own('o-children', 'children (option)', 'long-text, no-spaces', 'A long content, the label is short', 'cut in the list; the label is in the field', value(CHILD('{LONG}'), '', async ({ section }) => { await open(section); same(await shown(section), 'A'); }));
own('o-children-live', 'children (option)', 'live-change, change-while-open, emoji', 'The content changes while the list is open', 'the new content', value(`${CHILD("{on ? 'one' : '👍 two'}")}${BUTTON}`, TURN, async ({ section, scope }) => { await open(section); await press(section); same((await texts(options(scope)))[0], '👍 two'); }));

// ---- Methods ----
const FIELD = '  let field: Select;\n';
const CALL = (call, props = '') => `  <Select aria-label="F" bind:this={field} options={FRUIT} ${props} />\n  <button type="button" data-call onclick={() => ${call}}>call</button>`;
const focused = (section) => combo(section).evaluate((one) => one === one.ownerDocument.activeElement);
add('m-focus', 'typical', ['focus (method)'], 'focus() from a button', 'the field has the focus, the list is closed', value(CALL('field.focus()'), FIELD, async ({ section, scope }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); must(!(await isOpen(scope)), 'open'); }));
own('m-focus-search', 'focus (method)', 'rapid', 'focus() five times, of a field that searches', 'the focus is in the text', value(CALL('{ for (let i = 0; i < 5; i++) field.focus({ preventScroll: true }); }', 'showSearch'), FIELD, async ({ section }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); }));
own('m-focus-disabled', 'focus (method)', 'disabled-mix', 'focus() of a disabled field', 'nothing happens, no error', value(CALL('field.focus()', 'disabled'), FIELD, async ({ section }) => { await section.locator('[data-call]').click(); must(!(await focused(section)), 'a disabled field has the focus'); }));
const LATER = '  <Select aria-label="F" bind:this={field} options={FRUIT} onfocus={() => setTimeout(() => field.blur(), 200)} />';
add('m-blur', 'typical', ['blur (method)'], 'blur() with the list open', 'no focus, the list is closed', value(LATER, FIELD, async ({ section, scope }) => { await open(section); await pause(section, 300); must(!(await focused(section)), 'the focus stayed'); must(!(await isOpen(scope)), 'open'); }));
own('m-blur-rapid', 'blur (method)', 'rapid', 'blur() after each of five', 'no focus, no error', value(LATER, FIELD, async ({ section }) => { for (let i = 0; i < 5; i++) await combo(section).focus(); await pause(section, 400); must(!(await focused(section)), 'the focus stayed'); }));
own('m-blur-other', 'blur (method)', 'wrong-value', 'blur() while another element has the focus', 'that one keeps it', value(CALL('field.blur()'), FIELD, async ({ section }) => { const button = section.locator('[data-call]'); await button.focus(); await button.press('Enter'); must(await button.evaluate((one) => one === one.ownerDocument.activeElement), 'the focus was lost'); }));

// Layouts of a page around the fields.
add('layout', 'edge [long-text, rtl]', ['value (api)', 'mode (api)'], 'In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions', 'every field keeps to its place', value(['ltr', 'rtl'].map((dir) => `  <div dir="${dir}" style="display: grid; gap: 8px; grid-template-columns: minmax(0, 1fr)">
    <div style="display: flex; gap: 8px"><span style="flex: 1 0 120px">A label beside the field</span><Select aria-label="F" options={FRUIT} value={LONG} allowClear /></div>
    <div style="display: flex; gap: 8px"><Select aria-label="F" mode="multiple" options={FRUIT} value={['Apple', 'Banana', LONG]} /><Button>Go</Button></div>
    <div style="display: flex; gap: 8px"><Select aria-label="F" mode="multiple" maxTagCount="responsive" options={FRUIT} value={['Apple', 'Banana', 'Cherry']} /><Button>Go</Button></div>
    <SpaceCompact block><Select aria-label="F" options={FRUIT} value="Apple" style="width: 40%" /><Input aria-label="F" value="a" /></SpaceCompact>
    <div>Text <Select aria-label="F" style="width: 90px" options={FRUIT} value="Banana" /> and <Button>Go</Button></div>
  </div>`).join('\n')));

// ---- Faults of real use, one scenario each. ----
/** Loads the page again with its scripts held, does something in the example, lets the scripts come and waits until the example works. */
const early = async ({ page, section }, act) => {
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => { await gate; await route.continue(); });
  await page.reload({ waitUntil: 'commit' });
  await section.locator('.demo-pre').scrollIntoViewIfNeeded();
  // The site blocks an example until its scripts come; an application does not.
  await section.locator('.demo-pre').evaluate((one) => one.removeAttribute('disabled'));
  await act();
  release();
  await page.locator('#svelte-announcer').waitFor({ state: 'attached' });
  await page.waitForLoadState('networkidle');
  await section.evaluate((one) => one.setAttribute('data-three-views-current', ''));
  await section.scrollIntoViewIfNeeded();
  await section.locator('[data-interactive]').first().waitFor({ state: 'attached' });
  await pause(section, 300);
};
/** The highlighted option lies whole in the visible part of the list, and the list on the screen. */
const seenActive = async (scope) => {
  const row = await box(popup(scope).locator('.ads-select-option-active'));
  const list = await box(popup(scope).getByRole('listbox'));
  must(row.y >= list.y - 1 && row.bottom <= list.bottom + 1, `the highlighted option (${Math.round(row.y)} to ${Math.round(row.bottom)}) is out of the list (${Math.round(list.y)} to ${Math.round(list.bottom)})`);
  must(list.y >= -1 && list.bottom <= scope.viewportSize().height + 1, `the list (${Math.round(list.y)} to ${Math.round(list.bottom)}) is past the screen`);
  return list;
};
/** The colors of a small piece of the page, as they are painted: how many there are, and the one in the middle. */
const painted = async (page, area) => {
  const png = (await page.screenshot({ clip: area })).toString('base64');
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const all = context.getImageData(0, 0, image.width, image.height).data;
    const middle = 4 * (Math.floor(image.height / 2) * image.width + Math.floor(image.width / 2));
    return { shades: new Set(new Uint32Array(all.buffer)).size, middle: [...all.slice(middle, middle + 3)] };
  }, png);
};
const spot = async (option) => { const row = await option.boundingBox(); return { x: row.x + row.width * 0.7, y: row.y + row.height / 2, width: 2, height: 2 }; };
const apart = (a, b) => Math.max(...a.map((channel, i) => Math.abs(channel - b[i])));
/** Turns the window: lower than a list, as a phone on its side. The field goes to the middle of it. */
const low = async (page, field, height = 375) => {
  await page.setViewportSize({ width: page.viewportSize().width, height });
  await field.evaluate((one) => one.scrollIntoView({ block: 'center' }));
};

add('search-early', 'edge [rapid]', ['search', 'showSearch (api)'], 'A name typed before the scripts of the page have come', '"Ada" stays in the field, and the list opens with one person', look('search', async ({ demo, scope, page, section }) => {
  await early({ page, section }, async () => { await combo(demo).click(); await page.keyboard.type('Ada'); });
  same(await combo(demo).inputValue(), 'Ada');
  must(await isOpen(scope), 'the list is closed');
  same(await options(scope).count(), 1);
}));
add('popup-again', 'typical', ['popup', 'listHeight (api)'], 'Pick the last but four of forty options, then open the list three times', 'the chosen option is in view and highlighted each time', look('popup', async ({ demo, scope, page }) => {
  await open(demo, 4);
  await options(scope).nth(35).click();
  await pause(demo);
  for (let i = 0; i < 3; i++) {
    await open(demo, 4);
    same(await popup(scope).locator('.ads-select-option-active').getAttribute('aria-selected'), 'true');
    await seenActive(scope);
    if (i < 2) { await page.keyboard.press('Escape'); await pause(demo); }
  }
}, PRESSED));
add('multiple-low', 'edge [many-items, keyboard-only]', ['multiple', 'options (api)'], 'The list of languages on a screen 375 px high: Page Down, then Page Up', 'the list is on the screen, not under 120 px; the last and the first option come into view', look('multiple', async ({ demo, scope, page }) => {
  await low(page, roots(demo).first());
  await open(demo);
  for (const [key, end] of [['PageDown', 'last'], ['PageUp', 'first']]) {
    await page.keyboard.press(key);
    await pause(demo);
    must(await options(scope)[end]().evaluate((one) => one.className.includes('active')), `the ${end} option is not highlighted`);
    must((await seenActive(scope)).h >= 119, 'the list is too low');
  }
}, PRESSED));
add('multiple-turn', 'edge [change-while-open, many-items]', ['multiple', 'options (api)'], 'The screen gets 375 px high while the list is open on its last option', 'the list gets lower, the highlighted option stays in view', look('multiple', async ({ demo, scope, page }) => {
  await roots(demo).first().evaluate((one) => one.scrollIntoView({ block: 'center' }));
  await open(demo);
  await page.keyboard.press('PageDown');
  await pause(demo);
  must(await options(scope).last().evaluate((one) => one.className.includes('active')), 'the last option is not highlighted');
  const before = (await seenActive(scope)).h;
  await low(page, roots(demo).first());
  await pause(demo, 400);
  must((await seenActive(scope)).h < before, 'the list is as high as before');
}, PRESSED));
add('multiple-highlight', 'middle', ['multiple', 'mode (api)', 'value (api)'], 'The highlight on one of two chosen options, by the keys', 'the highlighted one differs from the other chosen one, and both from the rest', look('multiple', async ({ demo, scope, page }) => {
  await open(demo);
  const at = await options(scope).evaluateAll((all) => all.map((one, i) => (one.ariaSelected === 'true' ? i : -1)).filter((i) => i >= 0));
  const rest = await options(scope).evaluateAll((all) => all.findIndex((one) => one.ariaSelected !== 'true' && one.ariaDisabled !== 'true' && !one.className.includes('active')));
  must(at.length >= 2 && rest >= 0, `the chosen options are ${at}`);
  await page.keyboard.press('PageUp');
  for (let i = 0; i < at[0]; i++) await page.keyboard.press('ArrowDown');
  await page.mouse.move(0, 0);
  await pause(demo, 400);
  const [active, chosen, plain] = await Promise.all([at[0], at[1], rest].map(async (i) => spot(options(scope).nth(i)))).then(async (areas) => { const out = []; for (const area of areas) out.push((await painted(page, area)).middle); return out; });
  must(await options(scope).nth(at[0]).evaluate((one) => one.className.includes('active')), 'the chosen option is not highlighted');
  must(apart(active, chosen) >= 6, `the highlight is ${active}, a chosen option at rest ${chosen}`);
  must(apart(active, plain) >= 8 && apart(chosen, plain) >= 8, `chosen ${active} and ${chosen}, the rest ${plain}`);
}, ['320-dark', '320-light', '1440-dark', '1440-light']));
add('basic-forced-list', 'edge [forced-colors, keyboard-only]', ['basic', 'value (api)'], 'Pick Tashkent, open the list again in forced colors, Up', 'the text of the highlighted option is seen; the bar is on Tashkent alone', look('basic', async ({ demo, scope, page }) => {
  await open(demo);
  await pick(scope, 'Tashkent');
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await open(demo);
  await page.keyboard.press('ArrowUp');
  await page.mouse.move(0, 0);
  await pause(demo);
  const active = popup(scope).locator('.ads-select-option-active');
  must((await active.getAttribute('aria-selected')) !== 'true', 'the highlight is still on Tashkent');
  const text = await active.locator('.ads-select-option-content').boundingBox();
  must((await painted(page, { ...text, width: 40 })).shades > 8, 'the text of the highlighted option is a blank box');
  same(await css(active, 'borderInlineStartColor'), 'rgba(0, 0, 0, 0)');
  must((await css(popup(scope).locator('[aria-selected="true"]'), 'borderInlineStartColor')) !== 'rgba(0, 0, 0, 0)', 'no bar on Tashkent');
}));
add('appearance-forced-disabled', 'edge [forced-colors, disabled-mix]', ['appearance', 'disabled (api)'], 'The disabled field in forced colors', 'its border, text and arrow have the gray of the system', look('appearance', async ({ demo, scope, page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const gray = await scope.evaluate(() => { const one = document.body.appendChild(document.createElement('i')); one.style.color = 'GrayText'; const color = getComputedStyle(one).color; one.remove(); return color; });
  const field = demo.locator('.ads-select-disabled').first();
  same([await css(field, 'borderTopColor'), await css(field.locator('.ads-select-content > *').first(), 'color'), await css(field.locator('.ads-select-suffix'), 'color')], [gray, gray, gray]);
}));
own('v-row-forced', 'optionRender (api)', 'forced-colors', 'Texts that the app colors, in the highlighted option', 'they have the color of the highlighted text and no background of their own', value(`  <Select aria-label="F" options={FRUIT}>
    {#snippet optionRender(option)}{option.label} <span data-own style="color: #8c8c8c">sweet</span> <span data-own style="background: #fff7e6; color: #d46b08">new</span>{/snippet}
  </Select>`, '', async ({ section, scope, page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await open(section);
  const active = popup(scope).locator('.ads-select-option-active');
  const color = await css(active, 'color');
  for (const one of await active.locator('[data-own]').all()) same([await css(one, 'color'), await css(one, 'backgroundColor')], [color, 'rgba(0, 0, 0, 0)']);
}));
own('v-options-late', 'options (api)', 'change-while-open, live-change, keyboard-only', 'The options come while the list is open, then Enter', 'the first one is highlighted, then it is in the field', value(`${F('options={on ? [] : FRUIT}')}${BUTTON}`, TURN, async ({ section, scope, page }) => { await open(section); same(await options(scope).count(), 0); await press(section); same(await texts(popup(scope).locator('.ads-select-option-active')), ['Apple']); await page.keyboard.press('Enter'); await pause(section); same(await shown(section), 'Apple'); }));
own('v-panel-back', 'popupRender (api)', 'escape-midway, tab-back', 'An input under the list has the focus: Escape; then again, and an option is picked', 'the list closes, the focus is in the field both times', value(PANEL('{@render list()}<Input aria-label="New" />'), '', async ({ section, scope, page }) => {
  for (const leave of [() => page.keyboard.press('Escape'), () => pick(scope, 'Banana')]) {
    await open(section);
    await popup(scope).getByRole('textbox', { name: 'New' }).click();
    await leave();
    await pause(section, 250);
    must(!(await isOpen(scope)), 'the list is open');
    must(await focused(section), 'the focus is not in the field');
  }
  same(await shown(section), 'Banana');
}));
own('v-panel-none-search', 'popupRender (api)', 'no-items, wrong-value', 'It leaves the list out, and a text that nothing matches is typed', 'the text of the app stays, no error', value('  <Select aria-label="F" showSearch options={FRUIT}>\n    {#snippet popupRender()}<p>Only this</p>{/snippet}\n  </Select>', '', async ({ section, scope, page }) => { await combo(section).click(); await page.keyboard.type('zzz', { delay: 10 }); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await pause(section); same([await popup(scope).innerText(), await combo(section).inputValue()], ['Only this', 'zzz']); }));
add('v-form-label', 'typical', ['value (api)'], 'Press the label of a form item, then a button inside such a label', 'the focus is in the field, the list is closed; the button keeps the focus', value(`  <Form model={{ fruit: '', more: '' }} layout="vertical">
    <FormItem name="fruit" label="Fruit">{#snippet children(field)}<Select options={FRUIT} bind:value={field.value} {...field.attrs} />{/snippet}</FormItem>
    <FormItem name="more">{#snippet label()}<span>More</span> <button type="button" data-help>help</button>{/snippet}{#snippet children(field)}<Select options={FRUIT} bind:value={field.value} {...field.attrs} />{/snippet}</FormItem>
  </Form>`, '', async ({ section, scope }) => {
  await section.locator('label', { hasText: 'Fruit' }).click();
  await pause(section);
  must(await focused(section), 'no focus');
  must(!(await isOpen(scope)), 'open');
  await section.locator('[data-help]').click();
  await pause(section);
  must(await section.locator('[data-help]').evaluate((one) => one === one.ownerDocument.activeElement), 'the button lost the focus');
}, PRESSED));
own('v-size-mix', 'size (api)', 'one-item', 'A tag beside a prefix and a suffix, in the three sizes and both modes', 'each field has the height of its size', value(['large', 'medium', 'small'].flatMap((size) => ['multiple', 'tags'].map((mode) => F(`size="${size}" mode="${mode}" prefix="P" suffix="S" options={FRUIT} value={['Apple']}`))).join('\n'), '', async ({ section, view }) => { const h = heights(view); same((await widths(section)).map((one) => one[1]), [h.large, h.large, h.medium, h.medium, h.small, h.small]); }));
own('v-match-pick', 'popupMatchSelectWidth (api)', 'long-item', 'The longest option is picked in a narrow field whose list is wider, with one value and with tags', 'the list keeps its width', value(['default', 'multiple'].map((mode) => F(`popupMatchSelectWidth={120} style="width: 120px" mode="${mode}" options={['Fig', 'Dragon fruit of the south']}`)).join('\n'), '', async ({ section, scope, page }) => {
  for (const i of [0, 1]) {
    await open(section, i);
    const before = (await box(popup(scope))).w;
    await pick(scope, 'Dragon');
    if (i === 0) await open(section, i);
    same(await popup(scope).locator('[aria-selected="true"]').count(), 1);
    near((await box(popup(scope))).w, before, 0.1);
    if (i === 0) { await page.keyboard.press('Escape'); await pause(section); }
  }
}));
own('v-options-null', 'options (api)', 'wrong-value, no-items', 'null for the options and for every prop that data fills later; null inside an option', 'an empty list; then fields as without these props, the second option can be picked', value([F('options={null as never}'), F('options={FRUIT} mode="multiple" maxCount={null as never} maxTagCount={null as never} placeholder={null as never} tokenSeparators={null as never} value={null}'), F("options={[{ value: 'a', label: null as never, disabled: null as never }, { value: 'b', class: null as never }]} listHeight={null as never} size={null as never} fieldNames={null as never}")].join('\n'), '', async ({ section, scope, page, view }) => {
  await open(section);
  same(await options(scope).count(), 0);
  await page.keyboard.press('Escape');
  await open(section, 1);
  same(await popup(scope).locator('[aria-disabled="true"]').count(), 0);
  await pick(scope, 'Banana');
  same(await texts(tagsOf(section, 1)), ['Banana']);
  await page.keyboard.press('Escape');
  await pause(section);
  await open(section, 2);
  same(await texts(options(scope)), ['a', 'b']);
  await options(scope).nth(1).click();
  await pause(section);
  same(await shown(section, 2), 'b');
  near((await box(roots(section).nth(2))).h, heights(view).medium);
}));
own('v-max-null', 'maxCount (api)', 'wrong-value', 'null as the limit', 'no limit: two options are picked', value(F('maxCount={null as never} mode="multiple" options={FRUIT}'), '', async ({ section, scope }) => { await open(section); await pick(scope, 'Apple'); await pick(scope, 'Cherry'); same(await tagsOf(section).count(), 2); }));
own('v-mode-case', 'mode (api)', 'rapid, keyboard-only', 'In tags: "beta" where the list has "Beta", then where it has both; Enter', 'the tag "Beta"; then the tag "beta"', value([F("mode=\"tags\" options={['Alpha', 'Beta']}"), F("mode=\"tags\" options={['Beta', 'beta']}")].join('\n'), '', async ({ section, page }) => { for (const [i, tag] of [[0, 'Beta'], [1, 'beta']]) { await combo(section, i).click(); await page.keyboard.type('beta'); await page.keyboard.press('Enter'); await page.keyboard.press('Escape'); await pause(section); same(await texts(tagsOf(section, i)), [tag]); } }));
/** How many pixels of a text its box does not show. */
const missing = (text) => text.evaluate((one) => { const range = document.createRange(); range.selectNodeContents(one); return range.getBoundingClientRect().width - one.closest('.ads-select-tag-text, .ads-select-content').getBoundingClientRect().width; });
own('v-value-places', 'value (api)', 'long-text', 'A long value and a long placeholder in places that grow with their content: beside a label and in a column of a grid', 'the text is cut, the page does not scroll sideways', value(['value={LONG}', 'showSearch value={LONG}', 'size="large" prefix="P" value={LONG}', 'placeholder={LONG}'].map((props) => `  <div style="display: flex; gap: 8px"><span>Label</span><div style="flex: 1">${F(`options={FRUIT} ${props}`)}</div></div>\n  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">${F(`options={FRUIT} ${props}`)}<span>Next</span></div>`).join('\n'), '', async ({ section }) => { must((await missing(section.locator('.ads-select-item').first())) > 50, 'the text is not longer than its field'); }, ['320-light', '390-dark', '1440-dark']));
own('v-value-filters', 'value (api)', 'one-item', 'A value of a usual length in a row with an Input', 'the value is whole', value(`  <div style="display: flex; gap: 8px"><div>${F("options={['Medium value']} value=\"Medium value\"")}</div><Input aria-label="Name" /></div>`, '', async ({ section }) => { const cut = await missing(section.locator('.ads-select-item')); must(cut <= 0.5, `the value is cut by ${cut.toFixed(1)} px`); }));
own('v-value-auto', 'value (api)', 'long-item', 'Fields of `width: auto`: a short value, a middle one, tags of seven lengths', 'each is as wide as its text, in one row', value([F('style="width: auto" options={FRUIT} value="Apple"'), F('style="width: auto" options={FRUIT} value="Green apple of autumn"'), ...['Fig', 'Kiwi', 'Apple', 'Cherry', 'Green apple', 'Dragon fruit', 'Green apple of autumn'].map((one) => F(`style="width: auto" mode="multiple" options={FRUIT} value={['${one}']}`))].map((one) => `  <div>${one}</div>`).join('\n'), '', async ({ section, view }) => {
  const all = await box(roots(section).first());
  must(all.w < 110, `a short value makes the field ${all.w} px wide`);
  for (const text of [section.locator('.ads-select-item').nth(1), ...(await section.locator('.ads-select-tag-text').all())]) must((await missing(text)) <= 0.5, 'the text is cut');
  same((await widths(section)).map((one) => one[1]), Array(9).fill(heights(view).medium));
}));

add('s-row', 'middle', table(['value', 'placeholder']), 'In a `SpaceCompact` that is not a block: beside a TimePicker, beside a DatePicker, beside an Input, and an empty one with a placeholder beside a TimePicker', 'the value, the placeholder and the time are seen whole, the row beside the Input is no wider than its place', value(["options={['Departure']} value=\"Departure\"|<TimePicker aria-label=\"T\" value={new Date(2020, 0, 10, 22, 35, 48)} />", "options={['Departure']} value=\"Departure\"|<DatePicker aria-label=\"T\" value={new Date(2020, 0, 10)} />", "options={['Departure']} value=\"Departure\"|<Input aria-label=\"T\" value=\"Text\" />", 'options={FRUIT} placeholder="Choose one"|<TimePicker aria-label="T" value={new Date(2020, 0, 10, 22, 35, 48)} />'].map((one) => { const [props, other] = one.split('|'); return `  <div><SpaceCompact>${F(props)}${other}</SpaceCompact></div>`; }).join('\n'), "  import { DatePicker, TimePicker } from 'svelte-ant-design';\n", async ({ section }) => {
  for (const text of await section.locator('.ads-select-content').all()) must((await missing(text)) <= 0.5, `"${await text.innerText()}" is cut`);
  same(await section.locator('.ads-picker input').evaluateAll((all) => all.filter((one) => one.scrollWidth > one.clientWidth).map((one) => one.value)), []);
}, ['320-light', '768-light', '1440-dark']));

// The status of the item around the field (specs/form.md, Revision S).
own('v-status-item', 'status (api)', 'empty, live-change', 'In an item with an error: no status, `status=""` and a warning; then the error goes', 'red, plain, yellow; then plain, plain, yellow', value(`  <Form><FormItem label="A" validateStatus={on ? 'error' : undefined} help="Help"><Select aria-label="1" options={FRUIT} /><Select aria-label="2" status="" options={FRUIT} /><Select aria-label="3" status="warning" options={FRUIT} /></FormItem></Form>${BUTTON}`, TURN, async ({ section }) => {
  const seen = () => section.locator('.ads-select').evaluateAll((all) => all.map((one) => /ads-select-status-(\w+)/.exec(one.className)?.[1] ?? ''));
  same(await seen(), ['error', '', 'warning']);
  await press(section);
  same(await seen(), ['', '', 'warning']);
}));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
