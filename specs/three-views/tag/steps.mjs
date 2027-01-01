// The steps of the scenarios of Tag (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Tag, CheckableTag, CheckableTagGroup';
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const pause = (section, time = 350) => section.page().waitForTimeout(time);
const flip = (scope) => scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
const half = async (scope) => { const size = scope.viewportSize(); await scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: size.height }); };

/** What must hold: the page does not scroll sideways, nothing is past its place, no text is over another one. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate(({ where, popup }) => {
    const out = [];
    const page = document.documentElement;
    if (page.scrollWidth > page.clientWidth) out.push(`the page is ${page.scrollWidth} px wide`);
    /** The part of a box that its ancestors let be seen; null when they hide it. */
    const seen = (element, rect, root) => {
      let { left, right, top, bottom } = rect;
      for (let one = element; one; one = one.parentElement) {
        const style = getComputedStyle(one);
        if (style.visibility === 'hidden' || style.opacity === '0' || style.display === 'none') return null;
        if (one !== element || element.childElementCount === 0) {
          const r = one.getBoundingClientRect();
          if (style.overflowX !== 'visible') { left = Math.max(left, r.left); right = Math.min(right, r.right); }
          if (style.overflowY !== 'visible') { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
          if (style.clipPath !== 'none' || style.clip !== 'auto') return null;
        }
        if (one === root || style.position === 'fixed') break;
      }
      return right - left > 1 && bottom - top > 1 ? { left, right, top, bottom } : null;
    };
    for (const root of document.querySelectorAll(where)) {
      const edge = root.getBoundingClientRect();
      const texts = [];
      for (const one of root.querySelectorAll('*')) {
        if (one instanceof SVGElement && one.tagName !== 'svg') continue;
        if (one.closest('dialog[open], [data-free], .ads-spin-fullscreen, [aria-hidden="true"] [aria-hidden="true"]') || (popup && one.closest(popup))) continue;
        const rect = seen(one, one.getBoundingClientRect(), root);
        if (!rect) continue;
        const name = one.className?.baseVal ?? (String(one.className).split(' ').find((part) => part.startsWith('ads-')) || one.tagName.toLowerCase());
        if (rect.right > edge.right + 1.5 || rect.left < edge.left - 1.5) out.push(`${name} is past its place by ${Math.round(Math.max(rect.right - edge.right, edge.left - rect.left))} px`);
        for (const node of one.childNodes) {
          if (node.nodeType !== 3 || !node.data.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const line of range.getClientRects()) { const r = seen(one, line, root); if (r) texts.push({ r, one, name, text: node.data.trim().slice(0, 16) }); }
        }
      }
      for (let i = 0; i < Math.min(texts.length, 220); i++) for (let j = i + 1; j < Math.min(texts.length, 220); j++) {
        const a = texts[i], b = texts[j];
        if (a.one === b.one) continue;
        const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (w > 2 && h > 5) out.push(`"${a.text}" is over "${b.text}"`);
      }
    }
    for (const one of popup ? document.querySelectorAll(popup) : []) {
      const c = one.getBoundingClientRect();
      const style = getComputedStyle(one);
      /** A drawer that another one pushed away is past the edge by design. */
      if (one.matches('.ads-drawer-wrapper') && Math.abs(new DOMMatrix(style.transform).m41) > 1) continue;
      if (c.width < 2 || c.height < 2 || style.visibility === 'hidden' || style.display === 'none') continue;
      const about = one.textContent.trim().slice(0, 14);
      if (c.left < -1 || c.right > innerWidth + 1) out.push(`the popup "${about}" is past the screen (${Math.round(c.left)} to ${Math.round(c.right)})`);
      const texts = [];
      const walk = document.createTreeWalker(one, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        if (!node.data.trim() || node.parentElement.closest(popup) !== one) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const line of range.getClientRects()) {
          const r = seen(node.parentElement, line, one);
          if (!r) continue;
          if (r.right > c.right + 1 || r.left < c.left - 1 || r.bottom > c.bottom + 2) out.push(`"${node.data.trim().slice(0, 14)}" is out of its popup`);
          texts.push({ r, one: node.parentElement, text: node.data.trim().slice(0, 14) });
        }
      }
      for (let i = 0; i < Math.min(texts.length, 120); i++) for (let j = i + 1; j < Math.min(texts.length, 120); j++) {
        const a = texts[i], b = texts[j];
        if (a.one !== b.one && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 2 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 5) out.push(`"${a.text}" is over "${b.text}" in the popup`);
      }
    }
    return [...new Set(out)].slice(0, 6);
  }, { where: selector, popup: typeof POPUP === 'undefined' ? null : POPUP });
  same(faults, []);
};
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await run({ ...context, demo });
    await pause(demo);
    await sound(context.scope, '[data-three-views-current] .demo-pre');
  }
});
/** An example of the scenario's own: every part between `|||` stands in a place of its own. */
const code = (markup, { script = '', run = async () => {}, views = VALUES, snippets = '' } = {}) => ({
  code: `<script lang="ts">
  import { ${IMPORTS} } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(90);
  let on = $state(true);
${script}</script>

{#snippet long()}{LONG}{/snippet}
{#snippet word()}{WORD}{/snippet}
{#snippet none()}{/snippet}
{#snippet mark()}<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
{#snippet big()}<svg width="100" height="100" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
${snippets}
<div class="list">
${markup.split('|||').map((one) => `<div class="cell">${one}</div>`).join('\n')}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn<span hidden>{[LONG, WORD, long, word, none, mark, big, ${IMPORTS}].length}</span></button>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; width: 100%; }
</style>`,
  views,
  run: async (context) => {
    await run(context);
    await pause(context.section);
    await sound(context.scope, '.list > .cell');
  }
});
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };
const scenarios = [];
const add = (id, level, covers, words, expected, step, place) => scenarios.push({ id, level, covers, words, expected, step, place });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const names = (list, table = 'api') => list.map((one) => `${one} (${table})`);

const HEBREW = "'טקסט בעברית'";
const TEXTS = ["''", "'   '", 'LONG', 'WORD', HEBREW, "'👩‍👩‍👧‍👦 ok'"];
const NUMBERS = ['0', '-5', '1000000', 'NaN'];
const TEXT_ATTACKS = 'empty, only-spaces, long-text, no-spaces, rtl, emoji';
const NUMBER_ATTACKS = 'zero, negative, huge, wrong-value';
const WORDS = { [TEXT_ATTACKS]: 'An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji', [NUMBER_ATTACKS]: '0, -5, 1000000 and not a number' };

/**
 * Two scenarios of a property's own: its hard values side by side, and a change while it is used, five times in a row.
 * `draw` gives the markup for a value; `live` is the pair it changes between (the first two values without it).
 */
const prop = (name, table, draw, { values, texts, numbers, attacks, words, expected = 'nothing is cut without an ellipsis, over another part or past its place', live, script = '', snippets = '', run, liveRun = async () => {}, id = `${table === 'api' ? '' : `${table}-`}${name.replace(/[^\w]+/g, '-').toLowerCase()}` } = {}) => {
  const list = values ?? (texts ? TEXTS : numbers ? NUMBERS : []);
  const kind = attacks ?? (texts ? TEXT_ATTACKS : numbers ? NUMBER_ATTACKS : 'wrong-value');
  own(`v-${id}`, `${name} (${table})`, kind, words ?? WORDS[kind] ?? `The values ${list.map((one) => `\`${one.replace(/\|/g, '/')}\``).join(', ')}`, expected, code(list.map(draw).join('|||'), { script, snippets, run }));
  const [one, two] = live ?? [list[0], list[1] ?? 'undefined'];
  own(`v-${id}-live`, `${name} (${table})`, 'live-change, rapid', 'Changed five times in a row while it is shown', 'the last value is drawn, no error', code(draw(`(on ? ${one} : ${two})`), { script, snippets, run: async (context) => { await turn(context.section, 5); await liveRun(context); } }));
};

/** Every control of an example that can be pressed, pressed once, as a finger or a mouse does. */
const pressAll = async ({ demo, scope }, selector = 'button, input, a[href], [role="button"], summary', times = 1) => {
  const all = demo.locator(selector);
  for (let i = 0; i < (await all.count()) && i < 40; i++) {
    const one = all.nth(i);
    if (!(await one.isVisible().catch(() => false)) || (await one.isDisabled().catch(() => true))) continue;
    const kind = await one.evaluate((e) => (e.tagName === 'A' ? 'link' : e.type || ''));
    if (kind === 'link') continue;
    for (let n = 0; n < times; n++) await one.click({ force: true, timeout: 3000 }).catch(() => {});
    if (['text', 'number', 'search'].includes(kind)) await scope.keyboard.press('Escape');
  }
};
/** Tab from the first control and back: every stop has a mark of the focus, in forced colors. */
const tabThrough = async ({ demo, scope }, stops = 6) => {
  await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const first = demo.locator('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex="0"]').first();
  if (!(await first.count())) return;
  await scope.keyboard.press('Shift');
  await first.focus();
  for (const key of [...Array(stops).fill('Tab'), ...Array(stops - 1).fill('Shift+Tab')]) {
    const bare = await scope.evaluate(() => {
      const one = document.activeElement;
      if (one === document.body || !one.closest('[data-three-views-current] .demo-pre')) return null;
      const mark = (e, p) => { const s = getComputedStyle(e, p); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0; };
      const around = [one, one.parentElement, one.nextElementSibling, one.closest('label'), one.parentElement?.nextElementSibling, ...one.children, ...(one.parentElement?.children ?? [])].filter(Boolean);
      for (let up = one.parentElement; up && !up.matches('.demo-pre'); up = up.parentElement) around.push(up);
      return around.some((e) => mark(e) || mark(e, '::after') || mark(e, '::before')) ? null : one.outerHTML.slice(0, 90);
    });
    must(bare === null, `no outline: ${bare}`);
    await scope.keyboard.press(key);
    await pause(demo, 50);
  }
};

/** The seven scenarios of every example: `use` is what it is meant for, `check` what holds at rest. */
const examples = (map) => {
  for (const [block, { covers = [], use = pressAll, check = async () => {}, rest = 'every part in its place, nothing cut', done = 'it does what it says', views = PRESSED, after = async () => {} }] of Object.entries(map)) {
    const all = [block, ...covers];
    add(`${block}-1`, 'typical', all, 'Look at the example', rest, look(block, check));
    add(`${block}-2`, 'typical', all, 'Use the example as it is meant', done, look(block, use, views));
    add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'every part takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
    add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the parts go from the right, nothing is cut', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
    add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example in forced colors and back', 'every stop has an outline', look(block, async (c) => { await tabThrough(c); await after(c); }));
    add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
    add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button pressed twice at once', 'no error', look(block, async ({ demo }) => { for (const one of await demo.locator('button:not([disabled])').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); }).catch(() => {}); await pause(demo, 600); }));
  }
};
/** The component in places that are not its own: a flex row, a narrow column, a line of text, a low box. */
const places = (block, draw) => add('places', 'edge [long-item, long-text]', [block], 'In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid', 'it keeps to its place', code([
  `<div style="display: flex; gap: 8px">${draw}<span style="min-width: 0; overflow-wrap: anywhere">{LONG}</span></div>`,
  `<div style="width: 90px">${draw}</div>`,
  `<p style="margin: 0">Before ${draw} after, {LONG}</p>`,
  `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">${draw}${draw}${draw}</div>`
].join('|||')));

const T = (attrs, text = 'Sport') => `<Tag ${attrs}>${text}</Tag>`;
const K = (attrs, text = 'Sport') => `<CheckableTag ${attrs}>${text}</CheckableTag>`;
const G = (attrs, options = "['Apple', 'Pear', 'Orange']") => `<CheckableTagGroup aria-label="Fruits" options={${options} as never} ${attrs} />`;
const STYLE = { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] };
examples({
  basic: { covers: names(['children', 'closable', 'href', 'target']), use: async ({ demo }) => { const before = await demo.locator('.ads-tag').count(); await demo.locator('.ads-tag-close').first().click(); await demo.locator('.ads-tag-close').last().click(); await pause(demo); same(await demo.locator('.ads-tag:visible').count(), before - 1); } },
  colorful: { covers: names(['color', 'variant']) },
  status: { covers: names(['color', 'icon', 'variant']) },
  'add-remove': { covers: names(['closable']), use: async ({ demo, scope }) => { await demo.getByRole('textbox').fill('A tag with a long name that somebody typed in'); await scope.keyboard.press('Enter'); await demo.locator('.ads-tag-close').first().click(); await pause(demo); same(await demo.locator('.ads-tag').count(), 3); } },
  checkable: { covers: names(['checked', 'icon', 'children'], 'checkable') },
  group: { covers: names(['options', 'value', 'multiple', 'disabled'], 'group') },
  icon: { covers: names(['icon', 'closeIcon', 'closable']) },
  disabled: { covers: [...names(['disabled']), 'disabled (checkable)'] },
  long: { covers: names(['children']) },
  semantic: { covers: names(['classNames', 'styles']) }
});
places('basic', '<Tag closable>A long name of a tag</Tag>');
places('checkable', '<CheckableTag>A long name of a tag</CheckableTag>'); scenarios.at(-1).id = 'places-checkable';
add('rest', 'typical', [...names(['style', 'class']), ...names(['style', 'class'], 'checkable'), ...names(['classNames', 'styles', 'style', 'class'], 'group')], 'The properties that no example shows', 'each does what it says', code([T('style="margin: 4px" class="x"'), K('style="margin: 4px" class="x"'), G('classNames={{ root: "a", item: "b" }} styles={{ item: { "font-weight": 600 } }} style="padding: 4px" class="x"')].join('|||')));
prop('color', 'api', (v) => ['filled', 'solid', 'outlined'].map((k) => T(`color={${v}} variant="${k}" closable icon={mark}`)).join(' '), { values: ["'x'", "''", "'transparent'", "'currentColor'", "'rgb(255 255 255 / 0.1)'", "'#fff'", "'#000'"], attacks: 'wrong-value, empty, transparent, current-color', words: 'A word that is no color, an empty text, transparent, currentColor, a see-through white, white, black, in every variant', expected: 'the first four keep the default look; the solid text is black or white, chosen as if the color had no transparency; on a light fill the text has the color that was given', live: ["'red'", "'#108ee9'"] });
prop('variant', 'api', (v) => T(`variant={${v} as never} color="red"`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'solid'", "'outlined'"] });
prop('icon', 'api', (v) => T(`icon={${v}} closable`), { values: ['none', 'big'], attacks: 'long-item, no-items', live: ['mark', 'undefined'] });
prop('closable', 'api', (v) => T(`closable={${v} as never}`, '{LONG}'), { values: ['{}', '{ closeIcon: none }', '{ disabled: true }', "{ 'aria-label': '' }"], attacks: 'long-text, wrong-value, disabled-mix', live: ['true', 'false'] });
prop('closeIcon', 'api', (v) => T(`closeIcon={${v}}`), { values: ['none', 'big', 'null', 'false', 'true'], attacks: 'long-item, no-items', live: ['mark', 'null'] });
prop('disabled', 'api', (v) => `${T(`disabled={${v}} closable color="red" variant="solid"`)} ${T(`disabled={${v}} href="#a"`)}`, { values: ['true', 'false'], attacks: 'disabled-mix' });
prop('href', 'api', (v) => T(`href={${v}}`, '{LONG}'), { texts: true, live: ["'#a'", 'undefined'] });
prop('target', 'api', (v) => T(`href="#a" target={${v}}`), { texts: true });
own('v-children', 'children (api)', TEXT_ATTACKS, WORDS[TEXT_ATTACKS], 'cut by an ellipsis', code(TEXTS.map((t) => `${T('', `{${t}}`)}${T('closable icon={mark}', `{${t}}`)}`).join('|||')));
own('v-children-live', 'children (api)', 'live-change, long-item', 'A picture of 100 px; a text that grows', 'no error', code([T('', '{@render big()}'), T('closable', "{on ? 'a' : LONG}")].join('|||'), { run: ({ section }) => turn(section) }));
prop('checked', 'checkable', (v) => K(`checked={${v} as never}`), { values: ['null', "'x'"], attacks: 'wrong-value', live: ['true', 'false'] });
prop('icon', 'checkable', (v) => K(`icon={${v}}`), { values: ['none', 'big'], attacks: 'long-item, no-items', live: ['mark', 'undefined'] });
prop('disabled', 'checkable', (v) => `${K(`disabled={${v}} checked`)} ${K(`disabled={${v}}`)}`, { values: ['true', 'false'], attacks: 'disabled-mix' });
own('v-checkable-children', 'children (checkable)', TEXT_ATTACKS, WORDS[TEXT_ATTACKS], 'cut by an ellipsis', code(TEXTS.map((t) => K('', `{${t}}`)).join('|||')));
own('v-checkable-children-live', 'children (checkable)', 'live-change, long-item', 'A picture; a text that grows', 'no error', code([K('', '{@render big()}'), K('checked', "{on ? 'a' : LONG}")].join('|||'), { run: ({ section }) => turn(section) }));
own('v-group-options', 'options (group)', 'no-items, one-item, many-items, long-text, no-spaces, empty, only-spaces, rtl', 'None, one, sixty, long, a word of 90 letters, an empty one, spaces, Hebrew', 'they wrap', code([G('', '[]'), G('', "['One']"), G('', 'Array.from({ length: 60 }, (_, i) => `Option ${i}`)'), G('', `[LONG, WORD, '', '  ', ${HEBREW}]`), G('', '[{ label: long, value: 1 }, { label: word, value: 2 }, { label: none, value: 3 }]')].join('|||')));
own('v-group-options-live', 'options (group)', 'live-change, rapid', 'A chosen option goes and comes back', 'no error', code(G("value={'Pear'}", "on ? ['Apple', 'Pear'] : ['Apple']"), { run: ({ section }) => turn(section, 4) }));
prop('value', 'group', (v) => `${G(`value={${v} as never}`)} ${G(`multiple value={${v} as never}`)}`, { values: ["'nope'", 'null', "['Apple']", "'Apple'", '0', '-1', '1000000', "''", "'  '", 'LONG', HEBREW], attacks: 'wrong-value, zero, negative, huge, empty, only-spaces, long-text, rtl', live: ["'Apple'", "'Pear'"] });
prop('multiple', 'group', (v) => G(`multiple={${v}} value={['Apple', 'Pear']}`), { values: ['true', 'false'], attacks: 'wrong-value' });
prop('disabled', 'group', (v) => G(`disabled={${v}} value="Pear"`), { values: ['true', 'false'], attacks: 'disabled-mix' });
for (const [table, D] of [['api', T], ['group', G]]) {
  prop('classNames', table, (v) => D(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
  prop('styles', table, (v) => D(`styles={${v} as never}`), { values: [table === 'group' ? "{ item: { 'font-size': '28px' } }" : "{ content: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
}
for (const [table, D] of [['api', T], ['checkable', K], ['group', G]]) prop('style', table, (v) => D(`style={${v}}`), STYLE);

/** What a screen reader hears of the group besides its name, and the size of the word that nobody should see. */
const heard = (section) => section.locator('[role="group"]').evaluate((one) => {
  const parts = (one.getAttribute('aria-describedby') ?? '').split(' ').map((id) => document.getElementById(id)).filter(Boolean);
  const word = parts[0]?.getBoundingClientRect();
  return { required: one.getAttribute('aria-required'), text: parts.map((part) => part.textContent.trim()).join(' '), seen: Boolean(word && word.width > 1 && word.height > 1) };
});
add('f-required', 'typical', names(['options', 'native attributes'], 'group'), 'A required group in a form: Send, then one is chosen', 'the description says "required" and then the message; the word is not seen, the message goes', code("<Form initialValues={{ fruits: [] }}><FormItem name=\"fruits\" label=\"Fruits\" rules={[{ required: true, type: 'array', message: 'Choose a fruit' }]}>{#snippet children(field)}<CheckableTagGroup options={['Apple', 'Pear', 'Orange']} multiple {...field.attrs as object} bind:value={field.value as never} />{/snippet}</FormItem><button type=\"submit\" data-send>Send</button></Form>", { script: "  import { Form, FormItem } from 'svelte-ant-design';\n", views: PRESSED, run: async ({ section }) => {
  same(await heard(section), { required: null, text: 'required', seen: false });
  await section.locator('[data-send]').click();
  await pause(section, 400);
  same(await heard(section), { required: null, text: 'required Choose a fruit', seen: false });
  await section.getByText('Pear', { exact: true }).click();
  await pause(section, 500);
  same([await section.locator('.ads-form-item-help-item').count(), await heard(section)], [0, { required: null, text: 'required', seen: false }]);
} }));

/** What the browser paints for the colors of an element, as sRGB channels 0 to 255 and the alpha in percent. */
const paints = (one, ...properties) => one.evaluate((element, list) => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  return list.map((property) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = getComputedStyle(element).getPropertyValue(property);
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return [r, g, b, Math.round((a / 255) * 100)];
  });
}, properties);
const light = ([r, g, b]) => [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
/** The checked tags of a group, as a screen reader is told and as they are drawn, and what the application holds. */
const held = async (section, name) => {
  const group = section.getByRole('group', { name });
  return [
    await group.locator('[aria-pressed="true"]').allInnerTexts(),
    await group.locator('.ads-tag-checkable-checked').allInnerTexts(),
    JSON.parse(await section.locator(`output[data-of="${name}"]`).textContent())
  ];
};

add('f-group-refuse', 'typical', names(['value', 'multiple'], 'group'), 'The application refuses a press: "at least one" in the first group, "two at most" in the second; then a press that it takes', 'first: Apple stays checked after its second press, then Pear alone; second: Orange stays unchecked beside Apple and Pear, then Pear and Orange after Apple is taken off; the screen and the application agree', code([
  '<CheckableTagGroup aria-label="first" options={FRUITS} bind:value={() => one, (next) => { if (next !== null) one = next; }} /><output data-of="first">{JSON.stringify(one)}</output>',
  '<CheckableTagGroup aria-label="second" multiple options={FRUITS} bind:value={() => two, (next) => { if (next.length <= 2) two = next; }} /><output data-of="second">{JSON.stringify(two)}</output>'
].join('|||'), { script: "  const FRUITS = ['Apple', 'Pear', 'Orange'];\n  let one = $state('Apple');\n  let two = $state(['Apple', 'Pear']);\n", views: PRESSED, run: async ({ section }) => {
  const press = async (group, name) => { await section.getByRole('group', { name: group }).getByText(name, { exact: true }).click(); await pause(section, 50); };
  await press('first', 'Apple');
  same(await held(section, 'first'), [['Apple'], ['Apple'], 'Apple']);
  await press('first', 'Pear');
  same(await held(section, 'first'), [['Pear'], ['Pear'], 'Pear']);
  await press('second', 'Orange');
  same(await held(section, 'second'), [['Apple', 'Pear'], ['Apple', 'Pear'], ['Apple', 'Pear']]);
  await press('second', 'Apple');
  await press('second', 'Orange');
  same(await held(section, 'second'), [['Pear', 'Orange'], ['Pear', 'Orange'], ['Pear', 'Orange']]);
} }), 'A7 (H1 F2 S1 R1)');
add('f-group-hidden', 'typical', names(['options', 'value', 'multiple'], 'group'), 'News is checked, a search leaves Sport alone, Sport is checked, the search is cleared', 'the application holds Sport and News while News is hidden; then News and Sport are checked', code('<input aria-label="Search" bind:value={query} /><CheckableTagGroup aria-label="Topics" multiple options={[\'News\', \'Sport\', \'Music\'].filter((one) => one.includes(query))} bind:value={topics} /><output data-of="Topics">{JSON.stringify(topics)}</output>', { script: "  let query = $state('');\n  let topics = $state([]);\n", views: PRESSED, run: async ({ section }) => {
  await section.getByText('News', { exact: true }).click();
  await section.getByLabel('Search').fill('Sport');
  await section.getByText('Sport', { exact: true }).click();
  await pause(section, 50);
  same(await held(section, 'Topics'), [['Sport'], ['Sport'], ['Sport', 'News']]);
  await section.getByLabel('Search').fill('');
  await pause(section, 50);
  same(await held(section, 'Topics'), [['News', 'Sport'], ['News', 'Sport'], ['Sport', 'News']]);
} }), 'A7 (H1 F2 S1 R1)');
own('f-group-repeat', 'options (group)', 'wrong-value', 'Apple stands in the options twice; the second one is pressed, then Pear', 'three tags: Apple, Pear, Apple; both Apples are checked together, the application holds Apple once, then Apple and Pear', code('<CheckableTagGroup aria-label="Fruits" multiple options={[\'Apple\', \'Pear\', \'Apple\']} bind:value={fruits} /><output data-of="Fruits">{JSON.stringify(fruits)}</output>', { script: '  let fruits = $state([]);\n', run: async ({ section }) => {
  const tags = section.getByRole('group', { name: 'Fruits' }).getByRole('button');
  same(await tags.allInnerTexts(), ['Apple', 'Pear', 'Apple']);
  await tags.nth(2).click();
  await pause(section, 50);
  same(await held(section, 'Fruits'), [['Apple', 'Apple'], ['Apple', 'Apple'], ['Apple']]);
  await tags.nth(1).click();
  await pause(section, 50);
  same(await held(section, 'Fruits'), [['Apple', 'Pear', 'Apple'], ['Apple', 'Pear', 'Apple'], ['Apple', 'Pear']]);
} }));
scenarios.at(-1).place = 'A16 (H1 F3 S2 R1)';
add('f-list', 'typical', names(['closable']), 'A, B, C in a list with a key, and in a list that calls `preventDefault()`; the first tag of each is closed', 'B and C are left in both, on the screen and in the application', code([
  '<div data-list="key">{#each first as name (name)}<Tag closable onclose={() => (first = first.filter((one) => one !== name))}>{name}</Tag>{/each}</div><output>{first.join()}</output>',
  '<div data-list="prevent">{#each second as name}<Tag closable onclose={(event) => { event.preventDefault(); second = second.filter((one) => one !== name); }}>{name}</Tag>{/each}</div><output>{second.join()}</output>'
].join('|||'), { script: "  let first = $state(['A', 'B', 'C']);\n  let second = $state(['A', 'B', 'C']);\n", views: PRESSED, run: async ({ section }) => {
  for (const list of ['key', 'prevent']) await section.locator(`[data-list="${list}"] .ads-tag-close`).first().click();
  await pause(section, 50);
  for (const list of ['key', 'prevent']) same((await section.locator(`[data-list="${list}"] .ads-tag`).allInnerTexts()).map((one) => one.trim()), ['B', 'C']);
  same(await section.locator('output').allInnerTexts(), ['B,C', 'B,C']);
} }), 'A7 (H1 F2 S1 R1)');

const RINGS = ['', 'color="blue"', 'color="processing"', 'color="red"', 'color="yellow"', 'color="#1a1a6e"', 'color="oklch(0.9 0.1 100)"'];
own('f-ring', 'closable (api)', 'keyboard-only', 'The cross of a solid tag gets the focus from the keyboard, in seven colors', 'the ring is solid and has a contrast of 3:1 at least with the fill of the tag', code(RINGS.map((color) => T(`${color} variant="solid" closable`)).join('|||'), { views: ['320-light', '320-dark', '1440-light', '1440-dark'], run: async ({ section, focus }) => {
  for (let i = 0; i < RINGS.length; i++) {
    const tag = section.locator('.ads-tag').nth(i);
    const close = tag.locator('.ads-tag-close');
    await focus(close);
    must((await close.evaluate((one) => getComputedStyle(one).outlineStyle)) === 'solid', `no ring with ${RINGS[i] || 'the default color'}`);
    const [[ring], [fill]] = [await paints(close, 'outline-color'), await paints(tag, 'background-color')];
    must(contrast(ring, fill) >= 3, `the ring has ${contrast(ring, fill).toFixed(2)}:1 with ${RINGS[i] || 'the default color'}`);
  }
} }));
scenarios.at(-1).place = 'B4 (H2 F2 S2 R1)';
own('f-forced-disabled', 'disabled (checkable)', 'forced-colors, disabled-mix', 'A disabled checked tag beside a disabled unchecked one, in forced colors', 'the checked one is filled with `GrayText` and its text is `Canvas`, the unchecked one is not filled', code(`${K('disabled checked', 'Checked')} ${K('disabled', 'Unchecked')}<i data-system style="color: GrayText; background: Canvas"></i>`, { run: async ({ section, page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await pause(section, 50);
  const [gray, canvas] = await paints(section.locator('[data-system]'), 'color', 'background-color');
  must(JSON.stringify(gray) !== JSON.stringify(canvas), 'GrayText and Canvas are one color here');
  same(await paints(section.getByRole('button', { name: 'Checked', exact: true }), 'background-color', 'color'), [gray, canvas]);
  same((await paints(section.getByRole('button', { name: 'Unchecked', exact: true }), 'background-color', 'color'))[1], gray);
  must(JSON.stringify((await paints(section.getByRole('button', { name: 'Unchecked', exact: true }), 'background-color'))[0]) !== JSON.stringify(gray), 'the unchecked one is filled too');
} }));
scenarios.at(-1).place = 'B7 (H2 F3 S1 R1)';

const FORMS = [['oklch(0.9 0.1 100)', 0], ['oklch(0.3 0.1 260)', 255], ['color-mix(in srgb, white 70%, red)', 0], ['var(--brand)', 255], ['#138568', null]];
add('f-color-forms', 'typical', names(['color', 'variant']), '`oklch()`, `color-mix()`, `var()` and a color on the edge between black and white, solid and filled', 'on the solid fill the text is black or white with 4.5:1 at least; the filled one has the color at a tenth', code(FORMS.map(([color]) => `<div style="--brand: #1a1a6e">${T(`color="${color}" variant="solid" closable`)} ${T(`color="${color}"`)}</div>`).join('|||'), { views: ['320-light', '320-dark', '1440-light', '1440-dark'], run: async ({ section }) => {
  for (let i = 0; i < FORMS.length; i++) {
    const [solid, filled] = [section.locator('.ads-tag-solid').nth(i), section.locator('.ads-tag-filled').nth(i)];
    const [fill, text] = await paints(solid, 'background-color', 'color');
    must([0, 255].includes(text[0]) && text[0] === text[1] && text[1] === text[2], `${FORMS[i][0]}: the text is ${text}`);
    if (FORMS[i][1] !== null) same(text, [FORMS[i][1], FORMS[i][1], FORMS[i][1], 100]);
    must(contrast(fill, text) >= 4.5, `${FORMS[i][0]}: ${contrast(fill, text).toFixed(2)}:1`);
    same((await paints(filled, 'background-color'))[0][3], 10);
  }
} }), 'B4 (H2 F2 S2 R1)');
const BRAND = `<div data-theme={on ? 'light' : 'dark'} style={on ? '--brand: #1a1a6e' : '--brand: #ffe58f'}>${T('color="var(--brand)" variant="solid" closable')} ${T('color="var(--brand)"')}</div>`;
own('f-color-theme', 'color (api)', 'live-change', 'A `var()` color, and the theme of the block around the tags changes there and back', 'the fill is #ffe58f with black text, then #1a1a6e with white text; the filled one has the same color at a tenth', code(BRAND, { run: async ({ section }) => {
  for (const [fill, text] of [[[255, 229, 143], 0], [[26, 26, 110], 255], [[255, 229, 143], 0]]) {
    await turn(section);
    same(await paints(section.locator('.ads-tag-solid'), 'background-color', 'border-top-color', 'color'), [[...fill, 100], [...fill, 100], [text, text, text, 100]]);
    same(await paints(section.locator('.ads-tag-solid .ads-tag-close'), 'color'), [[text, text, text, 100]]);
    same((await paints(section.locator('.ads-tag-filled'), 'background-color'))[0][3], 10);
  }
} }));
scenarios.at(-1).place = 'B4 (H2 F2 S2 R1)';
own('f-fade', 'color (api)', 'live-change, mid-animation', 'The color of a solid tag changes, looked at in the middle of the change', 'the fill is between the two colors and the border is exactly the fill; at the end both are #ffe58f', code(BRAND, { run: async ({ section, page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const tag = section.locator('.ads-tag-solid');
  await section.locator('[data-turn]').evaluate((one) => one.click());
  const [border, fill, count] = await tag.evaluate(async (one) => {
    await Promise.resolve();
    const all = one.getAnimations();
    for (const animation of all) { animation.pause(); animation.currentTime = 100; }
    const style = getComputedStyle(one);
    const seen = [style.borderTopColor, style.backgroundColor, all.length];
    for (const animation of all) animation.play();
    return seen;
  });
  must(count >= 3, `${count} transitions run: the color changes at once`);
  must(border === fill, `the border is ${border}, the fill is ${fill}`);
  must(!['rgb(26, 26, 110)', 'rgb(255, 229, 143)'].includes(fill), `no color in between: ${fill}`);
  await pause(section, 500);
  same(await paints(tag, 'background-color', 'border-top-color'), [[255, 229, 143, 100], [255, 229, 143, 100]]);
} }));
scenarios.at(-1).place = 'B10 (H3 F1 S1 R1)';
const KEYWORDS = ['inherit', 'initial', 'unset', 'revert', 'revert-layer'];
own('f-color-words', 'color (api)', 'wrong-value', `The words ${KEYWORDS.map((one) => `\`${one}\``).join(', ')}, in every variant`, 'the same colors as a tag without `color`', code(['', ...KEYWORDS.map((one) => `color="${one}"`)].map((color) => ['filled', 'solid', 'outlined'].map((variant) => T(`${color} variant="${variant}"`)).join(' ')).join('|||'), { run: async ({ section }) => {
  for (const variant of ['filled', 'solid', 'outlined']) {
    const tags = section.locator(`.ads-tag-${variant}`);
    same(await tags.count(), KEYWORDS.length + 1);
    const plain = await paints(tags.first(), 'background-color', 'border-top-color', 'color');
    for (let i = 1; i <= KEYWORDS.length; i++) same(await paints(tags.nth(i), 'background-color', 'border-top-color', 'color'), plain);
  }
} }));
scenarios.at(-1).place = 'C1 (H2 F3 S2 R1)';

add('f-ime', 'middle', ['add-remove'], 'A word typed with an input method: Enter confirms it, the next Enter adds it', 'after the first Enter the tags are Unremovable, Tag 2, Tag 3; after the second one 你 is added and the field is empty', look('add-remove', async ({ demo, page }) => {
  const field = demo.getByRole('textbox');
  const tags = async () => (await demo.locator('.ads-tag').allInnerTexts()).map((one) => one.trim());
  const session = await page.context().newCDPSession(page);
  await field.focus();
  await session.send('Input.imeSetComposition', { text: 'ni', selectionStart: 2, selectionEnd: 2 });
  await page.keyboard.press('Enter');
  await session.send('Input.insertText', { text: '你' });
  same([await tags(), await field.inputValue()], [['Unremovable', 'Tag 2', 'Tag 3'], '你']);
  await page.keyboard.press('Enter');
  await pause(demo, 50);
  same([await tags(), await field.inputValue()], [['Unremovable', 'Tag 2', 'Tag 3', '你'], '']);
}, PRESSED), 'B4 (H2 F2 S2 R1)');
add('f-row', 'typical', ['long', ...names(['style', 'children'])], 'The tag with `min-width: 0` beside a word in a row that does not wrap', 'the word is whole, the text of the tag is cut, the cross of 10 px is inside the box, nothing is past its place', look('long', async ({ demo }) => {
  const row = demo.locator('.box.row');
  const seen = await row.evaluate((box) => {
    const [edge, tag, close] = [box, box.querySelector('.ads-tag'), box.querySelector('.ads-tag-close')].map((one) => one.getBoundingClientRect());
    const text = box.querySelector('.ads-tag-content');
    const word = box.querySelector('span');
    const range = document.createRange();
    range.selectNodeContents(word);
    return { inside: tag.right <= edge.right && close.right <= tag.right, cross: Math.round(close.width), cut: text.scrollWidth > text.clientWidth, whole: range.getBoundingClientRect().right <= tag.left, line: Math.round(tag.height) };
  });
  same(seen, { inside: true, cross: 10, cut: true, whole: true, line: 22 });
}, ['320-light', '320-dark', '390-light', '768-light', '1024-light', '1100-light', '1440-dark']), 'B4 (H2 F2 S2 R1)');

export const cases = scenarios.map(({ id, level, covers, words, expected, place }) => ({ id, level, covers, words, expected, place }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
