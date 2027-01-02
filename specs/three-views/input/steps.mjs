// The steps of the scenarios of Input (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or three that differ most.
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
const live = (section) => section.locator('.demo-pre');
const pause = (section, time = 120) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const css = (locator, name) => locator.evaluate((one, key) => getComputedStyle(one)[key], name);
const fields = (section) => section.locator('.ads-input input, .ads-input textarea');
const EDITABLE = '.ads-input :is(input, textarea):not(:disabled):not([readonly])';
/** The heights of a field of each size: a screen under 400 px has smaller ones (specs/narrow-screens.md). */
const heights = (view) => (view.width < 400 ? { large: 36, medium: 28, small: 24 } : { large: 40, medium: 32, small: 24 });

/** What must hold for every field at any moment. */
const sound = async (section) => {
  const faults = await section.evaluate((root) => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    if (root.scrollWidth > root.clientWidth + 1) out.push(`the content is ${root.scrollWidth} px wide in ${root.clientWidth}`);
    for (const field of root.querySelectorAll('.ads-input, .ads-input-group, .ads-input-search, .ads-input-otp')) {
      const r = field.getBoundingClientRect();
      if (!r.width) continue;
      const name = field.className.split(' ')[0];
      // A group without a box of its own (`display: contents`) holds nothing: what is around it does.
      let around = field.parentElement;
      while (getComputedStyle(around).display === 'contents') around = around.parentElement;
      const parent = around.getBoundingClientRect();
      if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push(`${name} is past its container`);
      for (const part of field.querySelectorAll('input, textarea, button, .ads-input-prefix, .ads-input-suffix, .ads-input-count, .ads-input-addon, .ads-input-otp-separator')) {
        const p = part.getBoundingClientRect();
        if (p.right > r.right + 1 || p.left < r.left - 1 || p.top < r.top - 1 || p.bottom > r.bottom + 1) out.push(`${part.className.split(' ')[0]} is out of ${name}`);
        if (/^(INPUT|TEXTAREA)$/.test(part.tagName) && p.width < 8) out.push(`no room for the text in ${name}`);
      }
    }
    return [...new Set(out)].slice(0, 4);
  });
  same(faults, []);
};

const look = (block, run = async () => {}, views = TWO) => ({ block, views, run: async (context) => { await run({ ...context, demo: live(context.section) }); await pause(context.section); await sound(live(context.section)); } });

/** Types into every field of the example that takes text; a code cell by cell. */
const typeAll = async (demo, page, text, digits = '12') => {
  const all = demo.locator(EDITABLE);
  for (let i = 0; i < (await all.count()); i++) {
    const one = all.nth(i);
    if (await one.evaluate((e) => Boolean(e.closest('.ads-input-otp')))) {
      if (await one.evaluate((e) => e.closest('.ads-input-otp').querySelector('input') !== e)) continue;
      await one.click();
      await page.keyboard.type(digits, { delay: 15 });
    } else await one.fill((await one.getAttribute('type')) === 'number' ? digits : text);
  }
};
const frames = (demo) => demo.locator('.ads-input').evaluateAll((all) => all.filter((one) => !one.querySelector('.ads-input-textarea-auto')).map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, Form, FormItem, Input, InputOTP, InputPassword, InputSearch, InputTextArea, SpaceCompact } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the field of any phone and goes on';
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; box-sizing: border-box; width: 100%; max-width: 480px; padding: 8px; }
</style>`;
const value = (markup, script, run = async () => {}, views = VALUES) => ({ code: svelte(markup, script), views, run: async (context) => { await run(context); await pause(context.section); await sound(context.section); } });
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <button type="button" data-turn onclick={() => (on = !on)}>turn</button>';
const press = async (section, times = 1) => {
  await section.locator('[data-turn]').evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section);
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);

const table = (names, name) => names.map((one) => `${one} (${name})`);
const FIELD = ['value', 'disabled', 'readonly', 'size', 'variant', 'status', 'allowClear', 'showCount', 'count', 'maxlength'];
const EXAMPLES = {
  basic: [table(['value'], 'api'), 'an empty field with its placeholder', async (demo) => same(await fields(demo).inputValue(), '')],
  sizes: [table(['size'], 'api'), 'large, medium and small; the aliases are as high as medium', async (demo, view) => { const h = heights(view); same((await frames(demo)).map(([, one]) => one), [h.large, h.medium, h.small, h.medium, h.medium]); }],
  variants: [table(['variant'], 'api'), 'a border, a background, nothing, a line under the text', async (demo) => same(await demo.locator('.ads-input').evaluateAll((all) => all.map((one) => getComputedStyle(one).borderTopWidth)), ['1px', '1px', '1px', '0px'])],
  status: [table(['status'], 'api'), 'red and yellow; error alone is invalid', async (demo) => same(await demo.locator('[aria-invalid="true"]').count(), 2)],
  disabled: [table(['disabled', 'readonly'], 'api'), 'two gray fields, the read-only one is plain', async (demo) => same([await demo.locator('input:disabled').count(), await demo.locator('input[readonly]').count()], [2, 1])],
  affixes: [table(['prefix', 'suffix'], 'api'), 'the texts lie inside of the border', async (demo) => same([await demo.locator('.ads-input-prefix').count(), await demo.locator('.ads-input-suffix').count()], [2, 2])],
  addons: [table(['addonBefore', 'addonAfter'], 'api'), 'the cells are joined to the fields', async (demo) => same(await demo.locator('.ads-input-addon').count(), 4)],
  clear: [table(['allowClear'], 'api'), 'a cross in each field', async (demo) => same(await demo.locator('.ads-input-clear:not(.ads-input-clear-hidden)').count(), 3)],
  count: [table(['showCount', 'maxlength'], 'api'), '0, 0 / 20 and the formatted text', async (demo) => same(await demo.locator('.ads-input-count').allTextContents(), ['0', '0 / 20', '0 of 10 used'])],
  'count-config': [table(['count'], 'api'), 'the first count is red', async (demo) => same([await demo.locator('.ads-input-count').allTextContents(), await demo.locator('.ads-input-count-exceeded').count()], [['24 / 10', '6 words', '0 / 8'], 1])],
  controlled: [table(['value'], 'api'), 'two empty fields', async (demo) => same(await fields(demo).count(), 2)],
  textarea: [table(FIELD, 'textArea'), 'six areas, the second count is red', async (demo) => same([await fields(demo).count(), await demo.locator('.ads-input-count-exceeded').count()], [6, 1])],
  autosize: [table(['autoSize'], 'textArea'), 'both are two lines high', async (demo) => { const [a, b] = await demo.locator('.ads-input').evaluateAll((all) => all.map((one) => one.getBoundingClientRect().height)); near(a, b); }],
  password: [table(['visible', 'visibilityToggle', 'iconRender'], 'password'), 'the texts are hidden, one field has no button', async (demo) => same([await demo.locator('input[type="password"]').count(), await demo.getByRole('button').count()], [5, 4])],
  search: [table(['enterButton', 'loading', 'searchIcon'], 'search'), 'the buttons are as high as their fields', async (demo) => { for (const one of await demo.locator('.ads-input-search-with-button').all()) near((await box(one.locator('.ads-input'))).h, (await box(one.getByRole('button'))).h, 0.5); }],
  otp: [table(['value', 'length'], 'otp'), 'six cells and four', async (demo) => same(await fields(demo).count(), 10)],
  'otp-options': [table(['mask', 'formatter', 'separator', 'disabled', 'size', 'variant', 'status'], 'otp'), 'dots, stars, capital letters, dashes', async (demo) => same(await demo.locator('.ads-input-otp').evaluateAll((all) => all.slice(0, 3).map((one) => [...one.querySelectorAll('input')].map((i) => i.value).join(''))), ['••••', '****', 'AB'])],
  semantic: [[...table(['classNames', 'styles'], 'api'), ...table(['classNames', 'styles'], 'textArea'), ...table(['classNames', 'styles'], 'otp'), ...table(['classNames', 'styles'], 'search')], 'the styled parts', async (demo) => same(await css(demo.locator('.own-prefix'), 'color'), 'rgb(22, 119, 255)')],
  labels: [table(['type'], 'api'), 'every field has a name', async (demo) => same(await fields(demo).evaluateAll((all) => all.filter((one) => !(one.labels.length || one.ariaLabel || one.getAttribute('aria-labelledby'))).length), 0)],
  native: [table(['type'], 'api'), 'four fields and two buttons', async (demo) => same([await fields(demo).count(), await demo.locator('button[type="submit"]').count()], [4, 1])]
};

for (const [block, [props, holds, check]] of Object.entries(EXAMPLES)) {
  const covers = [block, ...props];
  add(`${block}-1`, 'typical', covers, 'Look at the example', holds, look(block, ({ demo, view }) => check(demo, view)));
  add(`${block}-2`, 'typical', covers, 'Type into every field', 'the text is there, no field changes its size', look(block, async ({ demo, page }) => {
    const before = await frames(demo);
    await typeAll(demo, page, '1234');
    await pause(demo);
    same(await frames(demo), before);
  }, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site while the example is shown', 'the texts, the borders and the icons take the colors of the other theme', look(block, ({ page, view }) => page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark')));
  add(`${block}-4`, 'edge [rtl]', covers, 'The example in `dir="rtl"`', 'the parts are mirrored, nothing leaves its field', look(block, ({ demo }) => demo.evaluate((one) => one.setAttribute('dir', 'rtl'))));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only]', [block], 'Every field focused in forced colors', 'an outline is drawn around each', look(block, async ({ demo, page, focus }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const all = demo.locator('.ads-input :is(input, textarea):not(:disabled)');
    for (let i = 0; i < (await all.count()); i++) {
      // A code takes the focus to its first empty cell: one press for each code.
      if (await all.nth(i).evaluate((e) => Boolean(e.closest('.ads-input-otp')) && e.closest('.ads-input-otp').querySelector('input') !== e)) continue;
      await focus(all.nth(i));
      same(await page.evaluate(() => getComputedStyle(document.activeElement.closest('.ads-input')).outlineStyle), 'solid');
    }
  }));
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px)', 'nothing is cut or overlapping', look(block, async ({ page, view }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  }));
  add(`${block}-7`, 'edge [long-text, no-spaces]', [block], 'A word of 120 letters in every field, Enter in each', 'the field scrolls; the text the example writes wraps in its box', look(block, async ({ demo, page }) => {
    await typeAll(demo, page, 'W'.repeat(120), '123456');
    must(await demo.locator('textarea:not(:disabled):not([readonly])').evaluateAll((areas) => areas.every((area) => /^W+$/.test(area.value))), 'the old text of an area stays');
    const all = demo.locator(`${EDITABLE.replace(':not(:disabled)', ':not(:disabled):not([type="number"])')}`);
    for (let i = 0; i < (await all.count()); i++) if (await all.nth(i).evaluate((e) => e.tagName === 'INPUT' && !e.closest('.ads-input-otp') && !e.form)) await all.nth(i).press('Enter');
  }));
}

// ---- What a person does in the examples ----
const cellsOf = (section) => section.locator('.ads-input-otp').first().locator('input');
const code = (section) => cellsOf(section).evaluateAll((all) => all.map((one) => one.value).join(''));
const at = (section) => cellsOf(section).evaluateAll((all) => all.indexOf(document.activeElement));
add('clear-press', 'typical', ['clear', 'allowClear (api)'], 'Press each cross', 'the fields are empty, the focus is in the last one, the size stays', look('clear', async ({ demo }) => { const before = await frames(demo); for (const one of await demo.locator('.ads-input-clear').all()) await one.click(); same(await fields(demo).evaluateAll((all) => all.map((e) => e.value)), ['', '', '']); must(await fields(demo).nth(2).evaluate((e) => e === document.activeElement), 'the focus is lost'); same(await frames(demo), before); }, PRESSED));
add('password-press', 'typical', ['password', 'visible (password)', 'visibilityToggle (password)', 'iconRender (password)'], 'Press each eye twice', 'the text is shown, then hidden', look('password', async ({ demo }) => { const before = await frames(demo); const eyes = demo.getByRole('button'); for (const kind of [1, 5]) { for (const one of await eyes.all()) await one.click(); same(await demo.locator('input[type="password"]').count(), kind); same((await frames(demo)).map(([, h]) => h), before.map(([, h]) => h)); } }, PRESSED));
add('search-press', 'typical', ['search', 'loading (search)'], 'Search by Enter, and press the icon while it loads', 'one search, the spinner takes the place of the icon', look('search', async ({ demo }) => { const one = fields(demo).first(); await one.fill('cats'); const before = await box(one); await one.press('Enter'); near((await box(one)).w, before.w); await one.fill('dogs'); await demo.locator('.ads-input-search-icon').first().click(); must((await demo.getByRole('status').first().textContent()).includes('cats'), 'searched while loading'); }, PRESSED));
add('native-reset', 'typical', ['native'], 'Fill the form in, then Reset', 'every field is empty', look('native', async ({ demo, page }) => { await typeAll(demo, page, 'a@b.co', '42'); await demo.getByRole('button', { name: 'Reset' }).click(); await pause(demo); same(await fields(demo).evaluateAll((all) => all.map((e) => e.value)), ['', '', '', '']); }, PRESSED));
add('controlled-letters', 'edge [wrong-value, rapid]', ['controlled'], 'Letters in the field of digits', 'only the digits stay', look('controlled', async ({ demo, page }) => { await fields(demo).first().click(); await page.keyboard.type('1a2b3c', { delay: 10 }); same(await fields(demo).first().inputValue(), '123'); }));
add('otp-same', 'edge [rapid, keyboard-only]', ['otp'], 'A code typed over an old one that has the same digit in the same place (1234, then 1956)', '1956, the focus goes on after every key', look('otp', async ({ section, page }) => { const demo = live(section); await cellsOf(demo).first().click(); await page.keyboard.type('1234', { delay: 40 }); await cellsOf(demo).first().click(); await pause(demo); await page.keyboard.type('1956', { delay: 40 }); await pause(demo); same([await code(demo), await at(demo)], ['1956', 4]); }));
add('otp-paste', 'edge [paste, only-spaces]', ['otp'], 'Paste "123 456"', '123456', look('otp', async ({ section, paste }) => { const demo = live(section); await cellsOf(demo).first().click(); await paste('123 456'); await pause(demo); same(await code(demo), '123456'); }));
add('otp-back', 'edge [tab-back, rapid]', ['otp'], 'Six digits, then Backspace eight times, and Shift+Tab', 'empty, the focus leaves the code', look('otp', async ({ section, page }) => { const demo = live(section); await cellsOf(demo).first().click(); await page.keyboard.type('123456', { delay: 20 }); for (let i = 0; i < 8; i++) { await page.keyboard.press('Backspace'); await page.waitForTimeout(20); } same([await code(demo), await at(demo)], ['', 0]); await page.keyboard.press('Shift+Tab'); same(await at(demo), -1); }));
/** The contrast of two colors, as WCAG counts it. */
const ratio = (page, a, b) => page.evaluate(([one, two]) => { const lum = (c) => { const [r, g, bl] = c.match(/[\d.]+/g).map(Number).map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; }; const [x, y] = [lum(one), lum(two)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }, [a, b]);
add('status-focus', 'edge [keyboard-only]', ['status'], 'The keyboard focus on each field with a status', 'something changes by 3:1, as on a field without a status', look('status', async ({ demo, page, focus }) => {
  const all = demo.locator('.ads-input');
  for (let i = 0; i < (await all.count()); i++) {
    const before = await css(all.nth(i), 'borderBottomColor');
    await focus(all.nth(i).locator('input'));
    await pause(demo);
    const after = await css(all.nth(i), 'borderBottomColor');
    const outline = await css(all.nth(i), 'outlineStyle');
    must(outline === 'solid' || (before !== after && !before.includes(', 0)') && (await ratio(page, before, after)) >= 3) || before.includes(', 0)'), `field ${i + 1}: the border stays ${after}, no outline`);
  }
}));

// ---- Values that no example has, in the playground (a production build: a wrong value gives the default) ----
for (const [name, tag] of [['api', 'Input'], ['textArea', 'InputTextArea']]) {
  const id = name === 'api' ? 'i' : 'a';
  const field = (props) => `  <${tag} aria-label="F" ${props} />`;
  own(`${id}-value`, `value (${name})`, 'empty, only-spaces, long-text, rtl, emoji', 'Odd texts', 'each one is kept as it is', value(`${field('value=""')}\n${field('value="   "')}\n${field('value={LONG}')}\n${field('value="👩‍👩‍👧 family"')}\n  <div dir="rtl">${field('value="نص عربي"')}</div>`, '', async ({ section }) => same(await fields(section).evaluateAll((all) => all.map((e) => e.value.slice(0, 6))), ['', '   ', 'A very', '👩‍👩'.slice(0, 5) + '\u200d', 'نص عرب'])));
  own(`${id}-value-live`, `value (${name})`, 'wrong-value, live-change', 'null, then a text', 'empty, then the text', value(`${field("value={on ? (null as never) : 'text'}")}${BUTTON}`, TURN, async ({ section }) => { same(await fields(section).inputValue(), ''); await press(section); same(await fields(section).inputValue(), 'text'); }));
  own(`${id}-disabled`, `disabled (${name})`, 'live-change, disabled-mix', 'Turned on while the field has the focus, with everything else', 'gray, no cross, the size stays', value(`${field('value="text" allowClear showCount disabled={!on} status="error"')}${BUTTON}`, TURN, async ({ section }) => { const before = await box(section.locator('.ads-input')); await fields(section).focus(); await press(section); same([await fields(section).isDisabled(), await section.locator('.ads-input-clear').isVisible(), (await box(section.locator('.ads-input'))).h], [true, false, before.h]); }));
  own(`${id}-readonly`, `readonly (${name})`, 'readonly, live-change', 'Turned on, then typed into', 'the text stays, no cross', value(`${field('value="text" allowClear readonly={!on}')}${BUTTON}`, TURN, async ({ section, page }) => { await press(section); await fields(section).focus(); await page.keyboard.type('x'); same([await fields(section).inputValue(), await section.locator('.ads-input-clear').isVisible()], ['text', false]); }));
  own(`${id}-size`, `size (${name})`, 'wrong-value, live-change', 'small, then a size that does not exist', 'the middle one', value(`${field(`rows={1} size={on ? 'small' : ('huge' as never)}`)}\n${field('rows={1}')}${BUTTON}`, TURN, async ({ section }) => { await press(section); const all = section.locator('.ads-input'); near((await box(all.nth(0))).h, (await box(all.nth(1))).h); }));
  own(`${id}-variant`, `variant (${name})`, 'wrong-value, live-change, rapid', 'underlined and a variant that does not exist, many times', 'a border on every side', value(`${field(`variant={on ? 'underlined' : ('star' as never)}`)}${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await css(section.locator('.ads-input'), 'borderTopWidth'), '1px'); }));
  own(`${id}-status`, `status (${name})`, 'wrong-value, live-change', 'error, then a status that does not exist', 'a plain field that is not invalid', value(`${field(`status={on ? 'error' : ('sad' as never)}`)}${BUTTON}`, TURN, async ({ section }) => { same(await fields(section).getAttribute('aria-invalid'), 'true'); await press(section); same(await fields(section).getAttribute('aria-invalid'), null); }));
  own(`${id}-clear`, `allowClear (${name})`, 'only-spaces, double-click, empty', 'A field of spaces, its cross pressed twice; an empty name and a long icon', 'cleared, the focus is in the field', value(`${field('value="   " allowClear')}\n${field('value="a" allowClear={{ label: \'\', clearIcon: \'erase\' }}')}`, '', async ({ section }) => { await section.locator('.ads-input-clear').first().dblclick(); same(await fields(section).first().inputValue(), ''); must(await fields(section).first().evaluate((e) => e === e.ownerDocument.activeElement), 'the focus is lost'); }));
  own(`${id}-show-count`, `showCount (${name})`, 'emoji, empty', 'An emoji, no text, an empty result of the formatter', '1, 0 and nothing', value(`${field('value="👍" showCount')}\n${field('showCount')}\n${field("showCount={{ formatter: () => '' }}")}`, '', async ({ section }) => same(await section.locator('.ads-input-count').allTextContents(), ['1', '0', ''])));
  own(`${id}-show-count-long`, `showCount (${name})`, 'long-text', 'A formatter that returns a long text', 'it stays in the field', value(field('value="abc" showCount={{ formatter: () => LONG }}'), ''));
  own(`${id}-count`, `count (${name})`, 'zero, negative, huge', 'Limits of 0, -1 and 1000000000', 'the first two are passed', value(`${field('value="a" count={{ max: 0, show: true }}')}\n${field('value="a" count={{ max: -1, show: true }}')}\n${field('value="a" count={{ max: 1000000000, show: true }}')}`, '', async ({ section }) => same(await section.locator('.ads-input-count-exceeded').count(), 2)));
  own(`${id}-count-paste`, `count (${name})`, 'paste, emoji', 'Ten emoji where eight fit', 'cut at eight whole ones', value(field("count={{ max: 8, show: true, exceedFormatter: (v, { max }) => [...v].slice(0, max).join('') }}"), '', async ({ section }) => { await fields(section).fill('👍'.repeat(10)); same(await section.locator('.ads-input-count').textContent(), '8 / 8'); }));
  own(`${id}-maxlength`, `maxlength (${name})`, 'zero, negative, huge', '0, -1 and 1000000', 'nothing can be typed; no limit; no limit', value(`${field('maxlength={0}')}\n${field('maxlength={-1}')}\n${field('maxlength={1000000}')}`, '', async ({ section, page }) => { for (let i = 0; i < 3; i++) { await fields(section).nth(i).focus(); await page.keyboard.type('ab'); } same(await fields(section).evaluateAll((all) => all.map((e) => e.value)), ['', 'ab', 'ab']); }));
  own(`${id}-maxlength-live`, `maxlength (${name})`, 'live-change', 'A limit under the length of the text', 'the text is kept, the count tells it', value(`${field('value="abcdef" showCount maxlength={on ? undefined : 3}')}${BUTTON}`, TURN, async ({ section }) => { await press(section); same([await fields(section).inputValue(), await section.locator('.ads-input-count').textContent()], ['abcdef', '6 / 3']); }));
}
for (const name of ['prefix', 'suffix', 'addonBefore', 'addonAfter']) {
  own(`i-${name}`, `${name} (api)`, 'empty, only-spaces, long-text, rtl', 'Odd texts', 'an empty one draws nothing; a long one leaves room for the text', value(`  <Input aria-label="F" value="text" ${name}="" />\n  <Input aria-label="F" value="text" ${name}="   " />\n  <Input aria-label="F" value="text" ${name}={LONG} />\n  <div dir="rtl"><Input aria-label="F" value="نص" ${name}="كغ" /></div>`));
  own(`i-${name}-live`, `${name} (api)`, 'live-change, rapid', 'It comes and goes while the field is typed into', 'the text is kept', value(`  <Input aria-label="F" ${name}={on ? undefined : 'kg'} />${BUTTON}`, TURN, async ({ section }) => { await fields(section).fill('12'); await press(section, 3); same(await fields(section).inputValue(), '12'); }));
}
own('i-type', 'type (api)', 'wrong-value, live-change', 'number, then a type that does not exist', 'a text field with the same text', value(`  <Input aria-label="F" value="12" type={on ? 'number' : 'star'} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await fields(section).inputValue(), '12'); }));
own('auto', 'autoSize (textArea)', 'zero, negative, huge', 'Rows of 0, -3, and 1000000 at most; the least over the most', 'one line; one line; the text decides; the most wins', value('  <InputTextArea aria-label="F" autoSize={{ minRows: 0, maxRows: 0 }} />\n  <InputTextArea aria-label="F" autoSize={{ minRows: -3 }} />\n  <InputTextArea aria-label="F" value={LONG + LONG} autoSize={{ maxRows: 1000000 }} />\n  <InputTextArea aria-label="F" autoSize={{ minRows: 6, maxRows: 3 }} />', '', async ({ section }) => { const h = await section.locator('.ads-input').evaluateAll((all) => all.map((e) => e.getBoundingClientRect().height)); near(h[0], h[1]); must(h[2] > h[1] && h[3] > h[1], `heights ${h}`); }));
own('auto-live', 'autoSize (textArea)', 'live-change, many-items', 'A hidden area with thirty lines that is shown, then autoSize goes', 'as high as its text, then the height of the browser', value(`  <div style:display={step ? 'block' : 'none'}><InputTextArea aria-label="F" autoSize={step < 2} value={'line\\n'.repeat(30)} /></div>\n  <InputTextArea aria-label="F" />\n  <button type="button" data-turn onclick={() => step++}>turn</button>`, '  let step = $state(0);\n', async ({ section }) => { await press(section); await pause(section, 200); must((await box(fields(section).first())).h > 500, 'not as high as its text'); await press(section); await pause(section, 200); near((await box(fields(section).first())).h, (await box(fields(section).nth(1))).h); }));
own('visible', 'visible (password)', 'live-change, rapid', 'Turned many times by the page', 'the text is shown', value(`  <InputPassword aria-label="F" value="secret" visible={!on} />${BUTTON}`, TURN, async ({ section }) => { await press(section, 21); same(await fields(section).getAttribute('type'), 'text'); }));
own('visible-disabled', 'visible (password)', 'disabled-mix, readonly', 'Shown and disabled; shown and read-only', 'the button is off in the first', value('  <InputPassword aria-label="F" value="secret" visible disabled />\n  <InputPassword aria-label="F" value="secret" visible readonly />', '', async ({ section }) => same(await section.getByRole('button').evaluateAll((all) => all.map((e) => e.disabled)), [true, false])));
own('toggle', 'visibilityToggle (password)', 'live-change, empty', 'The button goes and comes back, with an empty name', 'the field takes its room', value(`  <InputPassword aria-label="F" value="secret" visibilityToggle={on ? { label: '' } : false} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.getByRole('button', { includeHidden: true }).count(), 1); }));
own('toggle-keys', 'visibilityToggle (password)', 'keyboard-only', 'Tab to the button, Space', 'the text is shown, the focus stays on the button', value('  <InputPassword aria-label="F" value="secret" />', '', async ({ section, page }) => { await fields(section).focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Space'); same(await fields(section).getAttribute('type'), 'text'); }));
own('icon-render', 'iconRender (password)', 'long-text', 'A long text as the icon', 'it stays in the field', value('  <InputPassword aria-label="F" value="secret">\n    {#snippet iconRender(visible)}{visible ? \'Hide\' : LONG}{/snippet}\n  </InputPassword>'));
own('icon-render-live', 'iconRender (password)', 'rapid, live-change', 'Words of other lengths, pressed many times', 'the last word', value('  <InputPassword aria-label="F" value="secret">\n    {#snippet iconRender(visible)}{visible ? \'Hide it\' : \'Show\'}{/snippet}\n  </InputPassword>', '', async ({ section }) => { for (let i = 0; i < 5; i++) await section.getByRole('button').click(); same((await section.getByRole('button').textContent()).trim(), 'Hide it'); }));
own('enter', 'enterButton (search)', 'empty, only-spaces, long-text, rtl', 'Odd texts on the button', 'an empty one gives the icon in the field; a long one leaves room for the text', value('  <InputSearch aria-label="F" enterButton="" />\n  <InputSearch aria-label="F" enterButton="   " />\n  <InputSearch aria-label="F" enterButton={LONG} />\n  <div dir="rtl"><InputSearch aria-label="F" enterButton="بحث" /></div>'));
own('enter-live', 'enterButton (search)', 'live-change, rapid', 'The button comes while the field is typed into', 'the text is kept', value(`  <InputSearch aria-label="F" enterButton={!on} />${BUTTON}`, TURN, async ({ section }) => { await fields(section).fill('cats'); await press(section, 3); same(await fields(section).inputValue(), 'cats'); }));
own('loading', 'loading (search)', 'live-change, rapid', 'On and off many times, over an icon and over a text', 'no size changes', value(`  <InputSearch aria-label="F" enterButton loading={!on} />\n  <InputSearch aria-label="F" enterButton="Find" loading={!on} />\n  <InputSearch aria-label="F" loading={!on} />${BUTTON}`, TURN, async ({ section }) => { const before = await section.getByRole('button').evaluateAll((all) => all.map((e) => e.offsetWidth)); await press(section, 21); same(await section.getByRole('button').evaluateAll((all) => all.map((e) => e.offsetWidth)), before); }));
own('loading-disabled', 'loading (search)', 'disabled-mix, double-click', 'Loading and disabled', 'a gray button with the spinner', value('  <InputSearch aria-label="F" enterButton="Find" loading disabled value="cats" />', '', async ({ section }) => must(await section.getByRole('button').isDisabled(), 'not disabled')));
own('icon', 'searchIcon (search)', 'empty, only-spaces, long-text, rtl', 'Odd texts as the icon', 'a long one stays in the field', value('  <InputSearch aria-label="F" searchIcon="" />\n  <InputSearch aria-label="F" searchIcon="   " />\n  <InputSearch aria-label="F" searchIcon={LONG} />\n  <div dir="rtl"><InputSearch aria-label="F" searchIcon="ب" /></div>'));
own('icon-live', 'searchIcon (search)', 'emoji, live-change', 'An emoji, then none', 'the glass is back', value(`  <InputSearch aria-label="F" searchIcon={on ? '🔎' : undefined} />${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.locator('.ads-input-search-icon svg').count(), 1); }));

const otp = (props) => `  <InputOTP aria-label="C" ${props} />`;
own('o-value', 'value (otp)', 'empty, only-spaces, long-text, rtl, emoji', 'Odd texts', 'one character a cell, what does not fit is dropped', value(`${otp('value=""')}\n${otp('value="   "')}\n${otp('value={LONG}')}\n${otp('value="👍👍"')}\n  <div dir="rtl">${otp('value="123"')}</div>`, '', async ({ section }) => same(await section.locator('.ads-input-otp').evaluateAll((all) => all.map((one) => [...one.querySelectorAll('input')].map((e) => e.value).join(''))), ['', '   ', 'A very', '👍👍', '123'])));
own('o-value-live', 'value (otp)', 'wrong-value, live-change', 'null, then a code', 'empty, then the code', value(`${otp("value={on ? (null as never) : '1234'}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await code(section), '1234'); }));
own('o-length', 'length (otp)', 'zero, negative, huge', '0, -4 and 1000000 with a decimal point', 'six cells each', value(`${otp('length={0}')}\n${otp('length={-4}')}\n${otp('length={1000000.5}')}`, '', async ({ section }) => same(await fields(section).count(), 18)));
own('o-length-live', 'length (otp)', 'live-change, many-items', 'Twelve cells on a phone, then four', 'they shrink together; then the usual width', value(`${otp('length={on ? 12 : 4} value="123456789012"')}${BUTTON}`, TURN, async ({ section }) => { await pause(section); await sound(section); await press(section); same(await code(section), '1234'); }));
own('o-mask', 'mask (otp)', 'empty, emoji, rtl, only-spaces, long-text', 'Odd masks', 'an empty one hides nothing, a long one gives its first character', value(`${otp('mask="" value="12"')}\n${otp('mask="🙈" value="12"')}\n${otp('mask=" " value="12"')}\n${otp('mask={LONG as never} value="12"')}\n  <div dir="rtl">${otp('mask value="12"')}</div>`, '', async ({ section }) => same(await section.locator('.ads-input-otp').evaluateAll((all) => all.map((one) => [...one.querySelectorAll('input')].map((e) => e.value).join(''))), ['12', '🙈🙈', '  ', 'AA', '••'])));
own('o-mask-type', 'mask (otp)', 'rapid, keyboard-only', 'Type a code under a mask, then over it', 'the new code', value(`${otp('mask length={4} bind:value={text}')}\n  <span data-text>{text}</span>`, "  let text = $state('');\n", async ({ section, page }) => { await cellsOf(section).first().click(); await page.keyboard.type('1234', { delay: 40 }); await cellsOf(section).first().click(); await pause(section); await page.keyboard.type('1299', { delay: 40 }); await pause(section); same(await section.locator('[data-text]').textContent(), '1299'); }));
own('o-formatter', 'formatter (otp)', 'empty, long-text', 'Results that are empty and too long', 'empty cells; the first six', value(`${otp("value=\"12\" formatter={() => ''}")}\n${otp('value="12" formatter={() => LONG}')}`, '', async ({ section }) => same(await section.locator('.ads-input-otp').evaluateAll((all) => all.map((one) => [...one.querySelectorAll('input')].map((e) => e.value).join(''))), ['', 'A very'])));
own('o-formatter-type', 'formatter (otp)', 'rapid, keyboard-only', 'A small letter where its capital is shown', 'the focus goes on', value(otp('length={4} formatter={(text) => text.toUpperCase()}'), '', async ({ section, page }) => { await cellsOf(section).first().click(); await page.keyboard.type('abcd', { delay: 40 }); await pause(section); same(await code(section), 'ABCD'); }));
own('o-separator', 'separator (otp)', 'empty, only-spaces, long-text, rtl', 'Odd texts between the cells', 'the cells keep room for a character', value(`${otp('separator=""')}\n${otp('separator="   "')}\n${otp('separator="a long text that no one would ever write here, longer than fifty characters"')}\n  <div dir="rtl">${otp('separator="و"')}</div>`));
own('o-separator-live', 'separator (otp)', 'live-change', 'A dash that comes and goes', 'no separator is left', value(`${otp("separator={on ? '-' : undefined}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.locator('.ads-input-otp-separator').count(), 0); }));
own('o-disabled', 'disabled (otp)', 'live-change, disabled-mix', 'Turned on with a status', 'every cell is gray', value(`${otp('value="12" status="error" disabled={!on}')}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.locator('input:disabled').count(), 6); }));
own('o-size', 'size (otp)', 'wrong-value, live-change', 'large, then a size that does not exist', 'cells of the middle size', value(`${otp("size={on ? 'large' : ('huge' as never)}")}${BUTTON}`, TURN, async ({ section, view }) => { await press(section); near((await box(section.locator('.ads-input').first())).h, heights(view).medium); }));
own('o-variant', 'variant (otp)', 'wrong-value, live-change', 'underlined, then one that does not exist', 'a border on every side', value(`${otp("variant={on ? 'underlined' : ('star' as never)}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await css(section.locator('.ads-input').first(), 'borderTopWidth'), '1px'); }));
own('o-status', 'status (otp)', 'wrong-value, live-change', 'error, then one that does not exist', 'plain cells', value(`${otp("status={on ? 'error' : ('sad' as never)}")}${BUTTON}`, TURN, async ({ section }) => { await press(section); same(await section.locator('[aria-invalid="true"]').count(), 0); }));

for (const [name, tag, part, selector] of [['api', 'Input', 'input', '.ads-input-input'], ['textArea', 'InputTextArea', 'textarea', '.ads-input-textarea'], ['otp', 'InputOTP', 'input', '.ads-input-input'], ['search', 'InputSearch enterButton', 'button', '.ads-input-search-button']]) {
  own(`${name}-class`, `classNames (${name})`, 'live-change, wrong-value', 'Classes and a part that does not exist, then none', 'nothing stays', value(`  <${tag} aria-label="F" classNames={on ? ({ ${part}: 'x', nothing: 'y' } as never) : undefined} />${BUTTON}`, TURN, async ({ section }) => { must((await section.locator('.x').count()) > 0 && (await section.locator('.y').count()) === 0, 'the classes'); await press(section); same(await section.locator('.x').count(), 0); }));
  own(`${name}-styles`, `styles (${name})`, 'transparent, current-color', 'A transparent text, an outline in the color of the text', 'both are drawn', value(`  <${tag} aria-label="F" styles={{ ${part}: { color: 'transparent' }, root: { outline: '1px solid currentColor' } }} />`, '', async ({ section }) => same(await css(section.locator(selector).first(), 'color'), 'rgba(0, 0, 0, 0)')));
}

const METHODS = '  let field: Input;\n';
const CALL = (call) => `  <Input aria-label="F" bind:this={field} value="text" />\n  <button type="button" data-call onclick={() => ${call}}>call</button>`;
const focused = (section) => fields(section).first().evaluate((e) => e === e.ownerDocument.activeElement);
add('m-focus', 'typical', ['focus (method)'], 'focus() with the caret at the end', 'the field has the focus', value(CALL("field.focus({ cursor: 'end' })"), METHODS, async ({ section }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); same(await fields(section).evaluate((e) => e.selectionStart), 4); }));
own('m-focus-odd', 'focus (method)', 'wrong-value', 'A cursor that does not exist', 'the field has the focus', value(CALL("field.focus({ cursor: 'middle' as never })"), METHODS, async ({ section }) => { await section.locator('[data-call]').click(); must(await focused(section), 'no focus'); }));
own('m-focus-disabled', 'focus (method)', 'disabled-mix', 'focus() of a disabled field', 'nothing happens, no error', value('  <Input aria-label="F" bind:this={field} disabled />\n  <button type="button" data-call onclick={() => field.focus()}>call</button>', METHODS, async ({ section }) => { await section.locator('[data-call]').click(); must(!(await focused(section)), 'a disabled field has the focus'); }));
const LATER = '  <Input aria-label="F" bind:this={field} value="text" onfocus={() => setTimeout(() => field.blur(), 50)} />';
add('m-blur', 'typical', ['blur (method)'], 'blur() after the focus', 'the field has no focus', value(LATER, METHODS, async ({ section }) => { await fields(section).focus(); await pause(section); must(!(await focused(section)), 'the focus stayed'); }));
own('m-blur-rapid', 'blur (method)', 'rapid', 'blur() after each of five', 'no focus, no error', value(LATER, METHODS, async ({ section }) => { for (let i = 0; i < 5; i++) await fields(section).focus(); await pause(section); must(!(await focused(section)), 'the focus stayed'); }));
own('m-blur-other', 'blur (method)', 'wrong-value', 'blur() while another element has the focus', 'that one keeps it', value(CALL('field.blur()'), METHODS, async ({ section }) => { const button = section.locator('[data-call]'); await button.focus(); await button.press('Enter'); must(await button.evaluate((e) => e === e.ownerDocument.activeElement), 'the focus is lost'); }));

// ---- What a person does that once went wrong: the keyboard, the mouse and an application that answers ----
const outside = (section) => section.locator('.ads-input-otp').first().evaluate((group) => !group.contains(group.ownerDocument.activeElement));
add('otp-tab', 'edge [keyboard-only, tab-back]', ['otp'], 'Two digits, Tab, Shift+Tab, then Shift+Tab three times; and Tab from an empty code', 'Tab leaves the code; Shift+Tab comes back to the third cell, goes to the second and the first, and leaves the code; one Tab leaves an empty one', look('otp', async ({ demo, page }) => {
  await cellsOf(demo).first().click();
  await page.keyboard.type('12', { delay: 20 });
  const stops = [await at(demo)];
  for (const key of ['Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) { await page.keyboard.press(key); stops.push(await at(demo)); }
  same(stops, [2, -1, 2, 1, 0, -1]);
  await cellsOf(demo).first().click();
  for (let i = 0; i < 3; i++) await page.keyboard.press('Backspace');
  await page.keyboard.press('Delete');
  await page.keyboard.press('Delete');
  same([await code(demo), await at(demo)], ['', 0]);
  await page.keyboard.press('Tab');
  must(await outside(demo), 'Tab stays in an empty code');
}));
add('otp-refused', 'edge [wrong-value, keyboard-only]', ['value (otp)'], 'A code of digits only: in 1234 a letter over the second one, then 9', '1934, the focus is in the third cell', value('  <InputOTP aria-label="C" length={4} bind:value={() => text, (next) => { if (/^\\d*$/.test(next)) text = next; }} />\n  <span data-text>{text}</span>', "  let text = $state('1234');\n", async ({ section, page }) => { await cellsOf(section).nth(1).click(); await page.keyboard.type('x9', { delay: 40 }); await pause(section); same([await code(section), await section.locator('[data-text]').textContent(), await at(section)], ['1934', '1934', 2]); }));
add('otp-emptied', 'edge [live-change]', ['value (otp)'], 'The application empties a wrong code after its last digit, a new one is typed', 'the focus goes to the first cell, the new digits fill it from there', value('  <InputOTP aria-label="C" length={4} bind:value={text} status={wrong ? \'error\' : undefined} onchange={() => { wrong = true; text = \'\'; }} />', "  let text = $state('');\n  let wrong = $state(false);\n", async ({ section, page }) => { await cellsOf(section).first().click(); await page.keyboard.type('1234', { delay: 40 }); await pause(section); same([await code(section), await at(section)], ['', 0]); await page.keyboard.type('56', { delay: 40 }); await pause(section); same([await code(section), await at(section)], ['56', 2]); }));
add('otp-click', 'edge [double-click, rapid]', ['otp'], 'Seven clicks on the cells of 12, at the start, the middle and the end of a cell', 'the character of the clicked cell is selected after each', look('otp', async ({ demo, page }) => {
  await cellsOf(demo).first().click();
  await page.keyboard.type('12', { delay: 20 });
  const { w } = await box(cellsOf(demo).first());
  for (const [cell, part] of [[0, 0.5], [0, 0.85], [0, 0.15], [1, 0.85], [1, 0.15], [0, 0.85], [1, 0.5]]) {
    await cellsOf(demo).nth(cell).click({ position: { x: w * part, y: 12 } });
    await pause(demo, 60);
    same(await cellsOf(demo).nth(cell).evaluate((e) => [e === e.ownerDocument.activeElement, e.value.slice(e.selectionStart, e.selectionEnd)]), [true, String(cell + 1)]);
  }
}));
add('otp-drag', 'middle', ['otp'], 'The selected 1 of 195 dragged with the mouse to the next cell', '195 stays', look('otp', async ({ demo, page }) => {
  await cellsOf(demo).first().click();
  await page.keyboard.type('195', { delay: 20 });
  await cellsOf(demo).first().click();
  const middle = async (index) => { const r = await cellsOf(demo).nth(index).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  await page.mouse.move(...(await middle(0)));
  await page.mouse.down();
  await page.mouse.move(...(await middle(1)), { steps: 5 });
  await page.mouse.up();
  await pause(demo);
  same(await code(demo), '195');
}, ['1100-light', '1440-dark']));
add('otp-label', 'middle', ['value (otp)'], 'Click the label of a code in a required FormItem, type a digit', 'the third cell, the first empty one, takes it; the cells are required, not the group', value('  <Form name="code" layout="vertical">\n    <FormItem name="code" label="Code" rules={[{ required: true }]} initialValue="12">\n      {#snippet children(field)}\n        <InputOTP bind:value={field.value} length={4} {...field.attrs} />\n      {/snippet}\n    </FormItem>\n  </Form>', '', async ({ section, page }) => { await section.getByText('Code', { exact: true }).click(); await pause(section); same(await at(section), 2); await page.keyboard.type('3'); await pause(section); same([await code(section), await at(section)], ['123', 3]); same([await section.locator('.ads-input-otp[aria-required]').count(), await section.locator('input[aria-required="true"]').count()], [0, 4]); }));
add('search-ime', 'edge [keyboard-only]', ['search'], 'The Enter that ends an IME composition in Safari (key code 229 after the end), then a plain Enter', 'nothing is searched by the first; "neko" by the second', look('search', async ({ demo }) => { const one = fields(demo).first(); await one.fill('neko'); await one.evaluate((e) => { const key = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }); Object.defineProperty(key, 'keyCode', { value: 229 }); e.dispatchEvent(key); }); await pause(demo); same(await demo.getByRole('status').first().textContent(), 'nothing searched yet'); await one.press('Enter'); same(await demo.getByRole('status').first().textContent(), 'onsearch("neko", source: input)'); }));
const middleOf = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return (r.left + r.right) / 2; });
add('buttons-apart', 'middle', ['allowClear (api)', 'visibilityToggle (password)', 'searchIcon (search)'], 'A cross beside an eye and beside a magnifier, in every size and from right to left; a press 14 px beside the center of the eye', '24 px between the centers; the password stays', value(`  {#each ['small', 'medium', 'large'] as const as size (size)}
    <InputPassword aria-label="P" {size} allowClear value="secret" />
    <InputSearch aria-label="S" {size} allowClear value="words" />
  {/each}
  <div dir="rtl"><InputPassword aria-label="P" allowClear value="secret" /></div>`, '', async ({ section }) => {
  for (const one of await section.locator('.ads-input').all()) near(Math.abs((await middleOf(one.getByRole('button').nth(1))) - (await middleOf(one.locator('.ads-input-clear')))), 24, 0.5);
  const eye = section.locator('.ads-input-password-toggle').first();
  const r = await box(eye);
  await eye.click({ position: { x: r.w / 2 - 14, y: r.h / 2 }, force: true });
  same(await fields(section).first().inputValue(), 'secret');
}));
/** The same page and code in a browser that draws the scrollbars, as on Windows and Linux: the headless one hides them. */
const withScrollbars = async ({ page, view }, code, run) => {
  const browser = await page.context().browser().browserType().launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    const context = await browser.newContext({ viewport: page.viewportSize(), hasTouch: view.touch, reducedMotion: 'reduce' });
    await context.addInitScript((theme) => { if (window === top) localStorage.setItem('theme', theme); }, view.theme);
    const tab = await context.newPage();
    const errors = [];
    tab.on('pageerror', (error) => errors.push(error.message));
    await tab.goto(page.url(), { waitUntil: 'networkidle' });
    const frame = tab.locator('.pl-preview iframe').contentFrame();
    await frame.locator('#app > *').first().waitFor({ state: 'attached' });
    // A phone shows one pane at a time.
    await tab.addStyleTag({ content: '.pl-grid .pl-preview { display: flex !important; }' });
    await tab.locator('.pl-editor .cm-content').click();
    await tab.keyboard.press('ControlOrMeta+A');
    await tab.keyboard.insertText(`${code.trim()}\n<i id="with-scrollbars" hidden></i>\n`);
    await frame.locator('#with-scrollbars').waitFor({ state: 'attached' });
    await tab.locator('.pl-editor').evaluate((editor) => { (editor.closest('.pl-pane') ?? editor).style.display = 'none'; });
    await run(frame.locator('#app'));
    same(errors, []);
  } finally {
    await browser.close();
  }
};
const LONG_AREAS = ['ltr', 'rtl'].map((dir) => `  <div dir="${dir}"><InputTextArea aria-label="F" allowClear rows={3} value={'line\\n'.repeat(30)} /></div>`).join('\n');
/** The width of the scrollbar, and how much further the cross stands from it than the text from the other edge. */
const besideBar = (area) => area.evaluate((e) => { const c = e.parentElement.querySelector('.ads-input-clear').getBoundingClientRect(); const r = e.getBoundingClientRect(); const bar = e.offsetWidth - e.clientWidth; const rtl = getComputedStyle(e).direction === 'rtl'; return [bar, Math.round((rtl ? c.left - r.left - bar : r.right - bar - c.right) - parseFloat(getComputedStyle(e).paddingInlineStart))]; });
const clearLongAreas = async (section, bar) => {
  await pause(section);
  const areas = await section.locator('textarea').all();
  same(areas.length, 2);
  for (const area of areas) same(await besideBar(area), [bar, 0]);
  await section.locator('.ads-input-clear').first().click();
  await pause(section);
  same([await fields(section).first().inputValue(), await besideBar(areas[0])], ['', [0, 0]]);
};
add('area-scrollbar', 'edge [many-items, rtl]', ['allowClear (textArea)'], 'Thirty lines in three rows, with a scrollbar that takes 15 px, in both directions; the cross pressed', 'the cross lies beside the scrollbar, as far from it as the text from the other edge; pressed, the text is gone and the cross is back at the edge', value(LONG_AREAS, '', async (context) => {
  await withScrollbars(context, svelte(LONG_AREAS), (section) => clearLongAreas(section, 15));
  await clearLongAreas(context.section, 0);
}));
own('i-count-silent', 'count (api)', 'long-text, live-change', 'More words than `count.max` allows and no visible count, then fewer', 'invalid without a red border, then valid', value('  <Input aria-label="F" value="abcd" count={{ max: 3 }} />\n  <Input aria-label="F" value="abc" />', '', async ({ section }) => { const one = fields(section).first(); same([await one.getAttribute('aria-invalid'), await css(section.locator('.ads-input').first(), 'borderTopColor') === await css(section.locator('.ads-input').nth(1), 'borderTopColor')], ['true', true]); await one.fill('abc'); same(await one.getAttribute('aria-invalid'), null); }));
add('nulls', 'edge [wrong-value]', ['searchIcon (search)', 'allowClear (api)', 'count (api)', 'size (api)', 'iconRender (password)', 'visible (password)'], '`null` in place of an icon, a limit, a size and `visible`', 'the usual icons, no red count, a button as high as its field, an eye that is not pressed', value('  <InputSearch aria-label="F" searchIcon={null as never} />\n  <Input aria-label="F" value="abc" allowClear={{ clearIcon: null as never }} count={{ show: true, max: null as never }} />\n  <InputSearch aria-label="F" size={null as never} enterButton="Find" />\n  <InputPassword aria-label="F" value="secret" visible={null as never} iconRender={null as never} />', '', async ({ section }) => {
  same([await section.locator('.ads-input-search-icon svg').count(), await section.locator('.ads-input-clear svg').count(), await section.locator('.ads-input-count').textContent(), await section.locator('.ads-input-count-exceeded, [aria-invalid]').count()], [1, 1, '3', 0]);
  near((await box(section.locator('.ads-input-search-with-button .ads-input'))).h, (await box(section.locator('.ads-input-search-button'))).h, 0.5);
  same([await section.locator('.ads-input-password-toggle').getAttribute('aria-pressed'), await section.locator('.ads-input-password-toggle svg').count()], ['false', 1]);
}));
add('search-addon', 'edge [long-text, disabled-mix]', ['enterButton (search)', 'addonBefore (api)', 'disabled (api)'], 'A search field between an addon and a button in 190 px, in 100 % and disabled', 'both texts are whole, the field has straight corners on both sides, one line between the disabled field and its button', value('  <div style="width: 190px"><InputSearch aria-label="F" addonBefore="www." enterButton="Find it" /></div>\n  <InputSearch aria-label="F" addonBefore="https://" enterButton="Find it" />\n  <InputSearch aria-label="F" disabled value="text" enterButton="Find it" />', '', async ({ section }) => {
  const seen = await section.locator('.ads-input-search').evaluateAll((all) => all.map((root) => {
    const cut = [...root.querySelectorAll('.ads-input-text, .ads-input-search-content')].filter((part) => { const range = document.createRange(); range.selectNodeContents(part); return !part.textContent.trim() || range.getBoundingClientRect().width - part.getBoundingClientRect().width > 0.1; }).length;
    const field = getComputedStyle(root.querySelector('.ads-input'));
    const button = getComputedStyle(root.querySelector('.ads-input-search-button'));
    const line = (width, color) => (parseFloat(width) > 0 && color !== 'rgba(0, 0, 0, 0)' ? 1 : 0);
    return { cut, start: field.borderTopLeftRadius, end: field.borderTopRightRadius, lines: button.pointerEvents === 'none' || root.querySelector('button').disabled ? line(field.borderRightWidth, field.borderRightColor) + line(button.borderLeftWidth, button.borderLeftColor) : 1 };
  }));
  same(seen, [{ cut: 0, start: '0px', end: '0px', lines: 1 }, { cut: 0, start: '0px', end: '0px', lines: 1 }, { cut: 0, start: '6px', end: '0px', lines: 1 }]);
}));
add('addons-underlined', 'middle', ['variant (api)', 'addonBefore (api)', 'addonAfter (api)'], 'An underlined field between two addons, plain, with an error and disabled', 'one line of one color under the three parts, no box and no background', value(['', 'status="error"', 'disabled'].map((props) => `  <Input aria-label="F" variant="underlined" addonBefore="https://" addonAfter=".com" value="text" ${props} />`).join('\n'), '', async ({ section }) => same(await section.locator('.ads-input-group').evaluateAll((all) => all.map((group) => { const parts = [...group.children]; const styles = parts.map((one) => getComputedStyle(one)); return [parts.length, new Set(styles.map((one) => one.borderWidth)).size, styles[0].borderWidth, new Set(styles.map((one) => one.borderBottomColor)).size, new Set(styles.map((one) => one.backgroundColor)).size, styles[0].backgroundColor, new Set(parts.map((one) => Math.round(one.getBoundingClientRect().bottom))).size]; })), Array(3).fill([3, 1, '0px 0px 1px', 1, 1, 'rgba(0, 0, 0, 0)', 1]))));
add('auto-scroll', 'edge [many-items, rapid]', ['autoSize (textArea)'], 'Five letters typed four lines above the end of thirty lines, in a box of 200 px that is scrolled to its end', 'the box stays where it is scrolled to', value(`  <div data-box style="height: 200px; overflow: auto"><InputTextArea aria-label="F" autoSize value={'line\\n'.repeat(30)} /></div>`, '', async ({ section, page }) => {
  await pause(section);
  const around = section.locator('[data-box]');
  await fields(section).evaluate((e) => { e.focus(); e.setSelectionRange(130, 130); });
  await around.evaluate((e) => (e.scrollTop = e.scrollHeight));
  const before = await around.evaluate((e) => e.scrollTop);
  must(before > 100, `scrolled by ${before} px`);
  const seen = [];
  for (const letter of 'words') { await page.keyboard.type(letter); await pause(section, 60); seen.push(await around.evaluate((e) => e.scrollTop)); }
  same(seen, Array(5).fill(before));
  must((await fields(section).inputValue()).includes('words'), 'nothing was typed');
}));
add('auto-styles', 'edge [rapid]', ['autoSize (textArea)', 'styles (textArea)'], 'A padding from a variable, a flex and a height of the application; two letters typed, removed, one more', 'the padding is 20 px and the height 100 px all the time, no field grows', value(`  <div style="--room: 20px; display: grid; gap: 8px">
    <InputTextArea aria-label="F" autoSize styles={{ textarea: { padding: 'var(--room)' } }} />
    <InputTextArea aria-label="F" autoSize showCount styles={{ textarea: { flex: '1 1 auto' } }} />
    <InputTextArea aria-label="F" autoSize styles={{ textarea: { height: '100px' } }} />
  </div>`, '', async ({ section, page }) => {
  const heights = [];
  for (const area of await section.locator('textarea').all()) {
    await area.click();
    const seen = [];
    for (const key of ['a', 'b', 'Backspace', 'Backspace', 'c']) { await page.keyboard.press(key); await pause(section, 60); seen.push(await area.evaluate((e) => e.offsetHeight)); }
    same(seen, Array(5).fill(seen[0]));
    heights.push(seen[0]);
  }
  same([await css(section.locator('textarea').first(), 'paddingBottom'), heights[2]], ['20px', 100]);
  must(heights[0] > heights[1], `heights ${heights}`);
}));
add('auto-hint', 'edge [live-change]', ['autoSize (textArea)', 'allowClear (textArea)'], 'The placeholder of an empty field gets three lines; a cross comes to a text that fills its line', 'both are as high as fields that had them from the start', value(`  <div style="width: 200px; display: grid; gap: 8px">
    <InputTextArea aria-label="F" autoSize placeholder={on ? 'One line' : HINT} />
    <InputTextArea aria-label="F" autoSize placeholder={HINT} />
    <InputTextArea aria-label="F" autoSize allowClear={!on} value={WRAPPED} />
    <InputTextArea aria-label="F" autoSize allowClear value={WRAPPED} />
  </div>${BUTTON}`, `${TURN}  const HINT = 'One\\nTwo\\nThree';\n  const WRAPPED = 'aaaaaaa bbbbbbb ccccccc';\n`, async ({ section }) => {
  const all = () => section.locator('textarea').evaluateAll((areas) => areas.map((e) => e.offsetHeight));
  await pause(section);
  const [one, three] = await all();
  must(three > one * 2, `heights ${one} and ${three}`);
  await press(section);
  const [hint, hintSame, clear, clearSame] = await all();
  same([hint, clear], [hintSame, clearSame]);
}));

// Layouts of a page around the fields.
add('layout', 'edge [long-text, rtl]', ['value (api)', 'value (otp)'], 'In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions', 'every field keeps to its place', value(['ltr', 'rtl'].map((dir) => `  <div dir="${dir}" style="display: grid; gap: 8px; grid-template-columns: minmax(0, 1fr)">
    <div style="display: flex; gap: 8px"><span style="flex: 1 0 120px">A label beside the field</span><Input aria-label="F" value="abc" allowClear showCount /></div>
    <div style="display: flex; gap: 8px"><InputSearch aria-label="F" enterButton="Find it" /><Button>Go</Button></div>
    <div style="display: flex; gap: 8px"><span>Code</span><InputOTP aria-label="C" value="123456" /></div>
    <SpaceCompact block><Input aria-label="F" value="a" /><InputSearch aria-label="F" enterButton /></SpaceCompact>
    <div>Text <Input aria-label="F" style="width: 80px" value="abc" /> and <Button>Go</Button></div>
  </div>`).join('\n')));

// The status of the item around the field (specs/form.md, Revision S).
own('i-status-item', 'status (api)', 'empty, live-change', 'In an item with an error: no status, `status=""` and a warning; then the error goes', 'red, plain, yellow; then plain, plain, yellow', value(`  <Form><FormItem label="A" validateStatus={on ? 'error' : undefined} help="Help"><Input aria-label="1" /><Input aria-label="2" status="" /><Input aria-label="3" status="warning" /></FormItem></Form>${BUTTON}`, TURN, async ({ section }) => {
  const seen = () => section.locator('.ads-input').evaluateAll((all) => all.map((one) => /ads-input-status-(\w+)/.exec(one.className)?.[1] ?? ''));
  same(await seen(), ['error', '', 'warning']);
  await press(section);
  same(await seen(), ['', '', 'warning']);
}));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
