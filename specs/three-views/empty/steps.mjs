// The steps of the scenarios of Empty (cases.md), run by `npm run three-views:cases`. A step that finds something else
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
const pause = (section, time = 350) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const css = (locator, name) => locator.evaluate((one, key) => getComputedStyle(one)[key], name);
const flip = (scope) => scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
const half = async (scope) => { const size = scope.viewportSize(); await scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: size.height }); };
/** What must hold: nothing past the box, the picture and the texts in it. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const one of document.querySelectorAll(`${where} .ads-empty`)) {
      const parent = one.parentElement.getBoundingClientRect();
      const e = one.getBoundingClientRect();
      if (!e.width) continue;
      if (e.right > parent.right + 1 || e.left < parent.left - 1) out.push('it is past its container');
      const picture = one.querySelector('.ads-empty-image')?.getBoundingClientRect();
      const words = one.querySelector('.ads-empty-description')?.getBoundingClientRect();
      for (const part of one.querySelectorAll('*')) {
        const p = part.getBoundingClientRect();
        if (p.width && !part.closest('svg svg, g') && !(part instanceof SVGElement && part.tagName !== 'svg') && (p.right > e.right + 1 || p.left < e.left - 1)) out.push(`${part.tagName.toLowerCase()} is past it by ${Math.round(Math.max(p.right - e.right, e.left - p.left))} px`);
        if (picture && words && part.closest('.ads-empty-image') && part.matches('img, svg, span') && p.bottom > words.top + 1) out.push(`the picture is over the text by ${Math.round(p.bottom - words.top)} px`);
      }
    }
    return [...new Set(out)].slice(0, 6);
  }, selector);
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
const code = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: `<script lang="ts">
  import { Button, Empty } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(90);
  const PICTURE = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 60" width="900" height="60"><rect width="900" height="60" fill="teal"/></svg>');
  let on = $state(true);
${script}</script>

<div class="list">
${markup}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn<span hidden>{[Button, LONG, WORD, PICTURE].length}</span></button>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
</style>`,
  views,
  run: async (context) => {
    await run(context);
    await pause(context.section);
    await sound(context.scope, '.list');
  }
});
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };
const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const api = (names) => names.map((one) => `${one} (api)`);
const empties = (demo) => demo.locator('.ads-empty');

const EXAMPLES = {
  basic: [api(['description', 'image']), 1, async () => {}],
  simple: [api(['image']), 1, async () => {}],
  picture: [api(['image', 'description']), 3, async ({ demo }) => { for (const one of await demo.locator('.ads-empty-image').all()) near((await box(one)).h, 100); }],
  actions: [api(['description', 'children']), 1, async ({ demo }) => { await demo.getByRole('button').click(); same((await demo.locator('.status').innerText()).trim(), 'Create was pressed 1 time'); }],
  'no-description': [api(['description', 'imageAlt', 'image']), 2, async ({ demo }) => { same(await demo.getByRole('img').count(), 2); same(await demo.locator('.ads-empty-description').count(), 0); }],
  list: [api(['image']), 0, async ({ demo }) => { await demo.getByRole('button', { name: 'Remove' }).click(); await pause(demo); same(await empties(demo).count(), 1); }],
  select: [api(['image']), 0, async ({ demo, scope }) => { await demo.getByRole('combobox').first().click(); await pause(demo); must((await scope.locator('.ads-empty:visible').count()) >= 1, 'no Empty in the list'); }],
  semantic: [api(['classNames', 'styles', 'style', 'class']), null, async () => {}]
};
for (const [block, [covers, count, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Look at the example', 'the picture over the text, both in the middle', look(block, async ({ demo }) => { if (count !== null) same(await empties(demo).count(), count); }));
  add(`${block}-2`, 'typical', all, 'Use the example: press what can be pressed', 'it does what it says', look(block, use, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'the picture and the text take the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
  add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'nothing is cut', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only]', [block], 'Forced colors, Tab through what takes focus', 'the picture and the text are seen, every stop has an outline', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' }); for (const one of await demo.locator('a[href], button').all()) { await scope.keyboard.press('Shift'); await one.focus(); must((await css(one, 'outlineStyle')) !== 'none', 'no outline'); } })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
  add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button pressed twice', 'no error', look(block, async ({ demo }) => { for (const one of await demo.getByRole('button').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); }); }));
}
const TEXTS = ["''", "'   '", 'LONG', 'WORD', "'אין נתונים'"];
own('v-description-texts', 'description (api)', 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty text, spaces, a sentence, a word of 90 letters, Hebrew', 'the long ones wrap', code(TEXTS.map((t) => `<Empty description={${t}} />`).join('\n')));
own('v-description-numbers', 'description (api)', 'zero, negative, huge, wrong-value', '0, -1 and 1000000 as numbers', 'each is drawn as a text', code('<Empty description={0 as never} /><Empty description={-1 as never} /><Empty description={1000000 as never} />', '', async ({ section }) => must((await section.innerText()).includes('1000000'), 'the number is not drawn')));
own('v-description-live', 'description (api)', 'live-change, wrong-value', 'From a text to `false`', 'the text goes and the picture gets a name', code('<Empty description={on ? "Text" : false} />', '', async ({ section }) => { await turn(section); must(await section.getByRole('img').first().count(), 'the picture has no name'); }));
own('v-description-narrow', 'description (api)', 'long-item, long-text', 'In a flex row and a column of 60 px', 'it keeps to its place', code('<div style="display: flex; gap: 8px"><Empty description={LONG} /><Button>Next</Button></div><div style="width: 60px"><Empty /></div><div style="width: 60px"><Empty image="simple" description={WORD} /></div>'));
own('v-image-wrong', 'image (api)', 'wrong-value, empty, only-spaces, long-text, rtl', 'An address with no picture, an empty one, spaces', 'the text stays under the room of the picture', code('<Empty image="data:image/png;base64,AAAA" imageAlt={LONG} description="Text" /><Empty image="" /><Empty image="   " description="אין נתונים" /><Empty image="data:," description={LONG} />'));
own('v-image-sizes', 'image (api)', 'long-item', 'A picture of 900 by 60 px, an icon of 300 px in a snippet, 1 by 1', 'each is in its room and not over the text', code('<Empty image={PICTURE} /><Empty styles={{ image: { height: "300px" } }}>{#snippet image()}<svg width="300" height="300" viewBox="0 0 9 9"><circle cx="4" cy="4" r="4" /></svg>{/snippet}</Empty>'));
own('v-image-live', 'image (api)', 'live-change, rapid', 'Switched five times', 'the other picture', code('<Empty image={on ? "default" : "simple"} />', '', async ({ section }) => { await turn(section, 5); same(await section.locator('.ads-empty-simple').count(), 1); }));
own('v-alt', 'imageAlt (api)', 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty name, spaces, a sentence, a word, Hebrew', 'the look is the same', code(TEXTS.map((t) => `<Empty imageAlt={${t}} />`).join('\n')));
own('v-alt-live', 'imageAlt (api)', 'live-change', 'Changed', 'the new name', code('<Empty description={false} imageAlt={on ? "One" : "Two"} />', '', async ({ section }) => { await turn(section); same(await section.getByRole('img', { name: 'Two' }).count(), 1); }));
own('v-children', 'children (api)', 'long-text, long-item', 'A long button, six buttons', 'they wrap in the middle', code('<Empty><Button>{LONG}</Button></Empty><Empty>{#each { length: 6 } as _, i (i)}<Button>Action {i}</Button>{/each}</Empty>'));
own('v-children-none', 'children (api)', 'no-items, live-change', 'Actions that go', 'no gap is left', code('<Empty>{#if on}<Button>Do</Button>{/if}</Empty>', '', async ({ section }) => { const before = await box(section.locator('.ads-empty')); await turn(section); must((await box(section.locator('.ads-empty'))).h < before.h - 30, 'a gap is left'); }));
own('v-class-names', 'classNames (api)', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', code('<Empty classNames={{ root: "", nope: "x" } as never} />'));
own('v-class-names-live', 'classNames (api)', 'live-change', 'Changed', 'the new class', code('<Empty classNames={{ root: on ? "x" : "y" }} />', '', async ({ section }) => { await turn(section); same(await section.locator('.ads-empty.y').count(), 1); }));
own('v-styles', 'styles (api)', 'zero, large-font', 'A picture of 300 px and of 0, letters of 28 px', 'the picture grows, the text stays under it', code("<Empty styles={{ image: { height: '300px' } }} /><Empty styles={{ image: { height: '0' } }} /><Empty styles={{ description: { 'font-size': '28px' } }} description={LONG} />"));
own('v-styles-live', 'styles (api)', 'live-change', 'Taken away', 'the usual look', code("<Empty styles={on ? { root: { opacity: '0.5' } } : undefined} />", '', async ({ section }) => { await turn(section); same(await css(section.locator('.ads-empty'), 'opacity'), '1'); }));
own('v-style', 'style (api)', 'empty, only-spaces, wrong-value, large-font, long-text, rtl', 'An empty style, spaces, a wrong one, 28 px letters, `direction: rtl`', 'no error', code('<Empty style="" /><Empty style="   " /><Empty style="direction: rtl" /><Empty style="x" /><Empty style="font-size: 28px" description={LONG} />'));
own('v-class', 'class (api)', 'empty, only-spaces', 'An empty class, spaces', 'the usual look', code('<Empty class="" /><Empty class="  " />'));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
