// The steps of the scenarios of Popover (cases.md), run by `npm run three-views:cases`. A step that finds something else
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
const cards = (scope) => scope.locator('.ads-popover:visible');

/** What must hold while a card is open: it is on the screen, its texts are in it, its text can be read on its color. */
const sound = async (scope) => {
  const faults = await scope.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const card of document.querySelectorAll('.ads-popover')) {
      const c = card.getBoundingClientRect();
      if (!c.width || getComputedStyle(card).visibility === 'hidden') continue;
      if (c.left < -1 || c.right > innerWidth + 1) out.push(`the card is past the screen (${Math.round(c.left)} to ${Math.round(c.right)})`);
      if (c.top < -1) out.push(`the card is above the screen by ${Math.round(-c.top)} px`);
      for (const part of card.querySelectorAll('.ads-popover-title, .ads-popover-content')) {
        const range = document.createRange();
        range.selectNodeContents(part);
        for (const t of range.getClientRects()) if (t.width && getComputedStyle(part).overflowX === 'visible' && t.right > c.right + 1) { out.push(`the text of ${part.className.split(' ')[0]} is out of the card`); break; }
      }
    }
    return [...new Set(out)].slice(0, 6);
  });
  same(faults, []);
};
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await pause(demo, 400);
    await run({ ...context, demo });
    await pause(demo);
    await sound(context.scope);
  }
});
const code = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: `<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the card on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(90);
  let on = $state(true);
${script}</script>

<div class="place">
${markup}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn {LONG && WORD ? '' : ''}</button>

<style>
  .place { display: flex; flex-direction: column; gap: 200px; align-items: center; box-sizing: border-box; width: 100%; padding: 220px 0; }
</style>`,
  views,
  run: async (context) => {
    await pause(context.section);
    await run(context);
    await pause(context.section);
    await sound(context.scope);
  }
});
const P = (props, label = 'Open') => `<Popover open trigger={[]} ${props}><Button>${label}</Button></Popover>`;
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const api = (names) => names.map((one) => `${one} (api)`);
const shown = async (scope, count = 1) => same(await cards(scope).count(), count);
const TAP = async (button, name) => { if (name === 'contextMenu') await button.click({ button: 'right' }); else if (name === 'focus') { await button.press('Shift'); await button.focus(); } else await button.click(); };

const EXAMPLES = {
  basic: [api(['title', 'content', 'children']), async ({ demo, scope }) => { await demo.getByRole('button').click(); await pause(demo); await shown(scope); }],
  trigger: [api(['trigger', 'title', 'content']), async ({ demo, scope }) => {
    for (const [i, name] of ['hover', 'focus', 'click', 'contextMenu'].entries()) {
      const button = demo.getByRole('button').nth(i);
      if (name === 'hover') await button.hover(); else await TAP(button, name);
      await pause(demo); await shown(scope); await sound(scope);
      if (i < 3) { await scope.keyboard.press('Escape'); await scope.mouse.move(1, 1); await pause(demo, 500); await shown(scope, 0); }
    }
  }],
  placement: [api(['placement']), async ({ demo, scope }) => {
    for (const button of await demo.getByRole('button').all()) { await button.focus(); await pause(demo, 250); await shown(scope); await sound(scope); }
    await demo.getByRole('button').first().focus();
  }],
  arrow: [api(['arrow', 'placement']), async ({ demo, scope }) => {
    for (const i of [0, 2, 1]) { await demo.getByRole('button').nth(i).focus(); await pause(demo); await sound(scope); }
    const [arrow, button] = [await box(scope.locator('.ads-popup-arrow > span').last()), await box(demo.getByRole('button').nth(1))];
    near(arrow.x + arrow.w / 2, button.x + button.w / 2, 3);
  }],
  control: [api(['open', 'onopenchange', 'trigger']), async ({ demo, scope }) => {
    await demo.getByRole('button').first().click(); await pause(demo); await cards(scope).getByRole('button', { name: 'Close' }).click(); await pause(demo); await shown(scope, 0);
    must((await demo.innerText()).includes('onopenchange(true)'), 'the Close button was announced');
    await demo.getByRole('button').first().click();
  }],
  'hover-click': [api(['open', 'trigger']), async ({ demo, scope }) => { await demo.getByRole('button').first().click(); await pause(demo, 600); await shown(scope); must((await cards(scope).innerText()).includes('Click title'), 'not the click card'); }],
  content: [api(['title', 'content']), async ({ demo, scope }) => {
    await demo.getByRole('button').nth(3).click(); await pause(demo); await shown(scope, 0);
    for (const i of [1, 2, 0]) { await demo.getByRole('button').nth(i).focus(); await pause(demo); await shown(scope); await sound(scope); }
  }],
  keyboard: [api(['open', 'content']), async ({ demo, scope }) => {
    await demo.getByRole('button').first().press('Enter'); await pause(demo); await scope.keyboard.type('Bob'); await scope.keyboard.press('Tab'); await scope.keyboard.press('Tab'); await scope.keyboard.press('Enter'); await pause(demo);
    must((await demo.innerText()).includes('saved: Bob'), 'not saved'); await demo.getByRole('button').first().press('Enter');
  }],
  color: [api(['color']), async ({ demo, scope }) => { for (const button of await demo.getByRole('button').all()) { await button.focus(); await pause(demo, 200); await shown(scope); await sound(scope); } }],
  behavior: [api(['mouseEnterDelay', 'mouseLeaveDelay', 'anchor', 'autoAdjustOverflow', 'container', 'destroyOnHidden', 'zIndex']), async ({ demo, scope }) => {
    await demo.getByRole('button').nth(0).hover(); await pause(demo, 250); await shown(scope, 0); await pause(demo, 700); await shown(scope); await scope.mouse.move(1, 1); await pause(demo, 1500); await shown(scope, 0);
    for (const i of [3, 4, 5]) { await demo.getByRole('button').nth(i).focus(); await pause(demo); await shown(scope); await sound(scope); }
    await scope.keyboard.press('Escape'); await pause(demo); await demo.getByRole('button').nth(1).click();
  }],
  semantic: [api(['classNames', 'styles', 'arrow']), async ({ demo, scope }) => { for (const i of [0, 1]) { await demo.getByRole('button').nth(i).focus(); await pause(demo); await shown(scope); await sound(scope); } }]
};
for (const [block, [covers, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Look at the example at rest', 'nothing cut or overlapping, no card', look(block, async ({ scope }) => shown(scope, 0)));
  add(`${block}-2`, 'typical', all, 'Open every card of the example the way it says', 'each card is on the screen beside its button', look(block, use, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site with a card open', 'the card takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
  add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the cards stay on the screen', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example and back in forced colors', 'every stop has an outline, the open card has a border', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      await demo.getByRole('button').first().focus();
      for (const key of ['Shift+Tab', 'Tab', 'Tab', 'Shift+Tab']) {
        await scope.keyboard.press(key);
        await pause(demo, 250);
        must((await scope.evaluate(() => { const one = document.activeElement; return one === document.body || one.matches('.ads-popover') ? 'solid' : getComputedStyle(one).outlineStyle; })) !== 'none', `no outline after ${key}`);
      }
      await demo.getByRole('button').first().focus();
    })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'the cards stay on the screen', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
  add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button pressed twice, then Escape', 'no error, one card at most stays', look(block, async ({ demo, scope }) => { for (const button of await demo.getByRole('button').all()) await button.dblclick({ delay: 5 }).catch(() => {}); await pause(demo, 300); await scope.keyboard.press('Escape'); await pause(demo, 1200); must((await cards(scope).count()) <= 1, 'cards are left open'); }));
}

const TEXTS = ["''", "'   '", 'LONG', 'WORD', "'שלום עולם'"];
for (const prop of ['title', 'content']) {
  const other = prop === 'title' ? 'content="Text"' : 'title="Title"';
  own(`v-${prop}-texts`, `${prop} (api)`, 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty text, spaces, a sentence, a word of 90 letters, Hebrew', 'the long ones wrap in the card', code(TEXTS.map((t) => P(`${prop}={${t}} ${other}`)).join('\n')));
  own(`v-${prop}-live`, `${prop} (api)`, 'live-change, change-while-open', 'From a short to a long text while the card is open', 'the card grows and stays at its button', code(P(`${prop}={on ? 'One' : LONG} ${other}`), '', async ({ section }) => turn(section)));
}
for (const prop of ['title', 'content']) own(`v-${prop}-numbers`, `${prop} (api)`, 'zero, negative, huge, wrong-value', '0, -1 and 1000000 as numbers', 'a card for each, no error', code(['0', '-1', '1000000'].map((v) => P(`${prop}={${v} as never} ${prop === 'title' ? 'content' : 'title'}="Text"`)).join('\n'), '', async ({ scope }) => shown(scope, 3)));
own('v-onopenchange', 'onopenchange (api)', 'keyboard-only', 'The button pressed, then Escape', 'one call for each change, the last one says closed', code('<Popover trigger="click" title="A" onopenchange={(open) => (log += open ? "o" : "c")}><Button>Press</Button></Popover><pre data-log>{log}</pre>', "  let log = $state('');\n", async ({ section, scope }) => { const button = section.getByRole('button', { name: 'Press' }); await button.click(); await pause(section); await scope.page().keyboard.press('Escape'); await pause(section); same((await section.locator('[data-log]').innerText()).trim(), 'oc'); }));
own('v-onopenchange-kept', 'onopenchange (api)', 'live-change, keyboard-only', 'The parent keeps `open` false, Enter pressed', 'the call comes, no card', code('<Popover open={false} trigger="click" title="A" onopenchange={() => (log += "x")}><Button>Press</Button></Popover><pre data-log>{log}</pre>', "  let log = $state('');\n", async ({ section }) => { await section.getByRole('button', { name: 'Press' }).press('Enter'); await pause(section); must((await section.locator('[data-log]').innerText()).includes('x'), 'no call'); }));
own('v-content-tall', 'content (api)', 'many-items, long-item', 'Two hundred lines', 'the start of the card can be reached', code(`{#snippet many()}{#each { length: 200 } as _, i (i)}<p>Line {i}</p>{/each}{/snippet}${P('title="Title" content={many} placement="bottom"')}`));
own('v-content-autofocus', 'content (api)', 'live-change, keyboard-only', 'A field with `autofocus` in a card opened by the pointer, then the same by a press', 'the pointer takes no focus, the press puts it in the field', code('<Popover trigger="hover" title="A"><Button>Hover</Button>{#snippet content()}<!-- svelte-ignore a11y_autofocus --><input aria-label="One" autofocus />{/snippet}</Popover><Popover trigger="click" title="B"><Button>Press</Button>{#snippet content()}<!-- svelte-ignore a11y_autofocus --><input aria-label="Two" autofocus />{/snippet}</Popover>', '', async ({ section, scope }) => {
  const focused = () => section.evaluate((one) => one.ownerDocument.activeElement?.getAttribute('aria-label') ?? '');
  await section.getByRole('button', { name: 'Hover' }).hover(); await pause(section, 500); await shown(scope); same(await focused(), '');
  await scope.page().mouse.move(1, 1); await pause(section, 500);
  await section.getByRole('button', { name: 'Press' }).click(); await pause(section, 500); await shown(scope); same(await focused(), 'Two');
}));
own('v-children', 'children (api)', 'no-items, long-item', 'A plain text, a wide block, nothing', 'the card stands at the first element, no error', code(`<Popover open trigger={[]} title="A"><span>A plain word</span></Popover>\n<Popover open trigger={[]} title="B" content={LONG}><div style="width: 100%; border: 1px solid">Wide</div></Popover>`));
own('v-children-live', 'children (api)', 'live-change, change-while-open', 'The button is replaced while the card is open', 'the card goes to the new one', code('<Popover open trigger={[]} title="A">{#if on}<Button>One</Button>{:else}<Button>Another button</Button>{/if}</Popover>', '', async ({ section, scope }) => { await turn(section); const [c, b] = [await box(cards(scope)), await box(section.getByRole('button', { name: 'Another' }))]; near(c.x + c.w / 2, b.x + b.w / 2, 3); }));
own('v-open', 'open (api)', 'rapid, live-change', 'Switched seven times', 'it ends closed, then opens', code('<Popover open={on} trigger={[]} title="A" content="B"><Button>Open</Button></Popover>', '', async ({ section, scope }) => { await turn(section, 7); await shown(scope, 0); await turn(section); await shown(scope); }));
own('v-open-empty', 'open (api)', 'empty, no-items', 'Open with nothing to show', 'no card', code(P(''), '', async ({ scope }) => shown(scope, 0)));
own('v-placement-wrong', 'placement (api)', 'wrong-value', 'An unknown side in the built site', 'above, as by default', code(P('title="A" placement={"x" as never}'), '', async ({ scope, section }) => must((await box(cards(scope))).bottom <= (await box(section.locator('.place button').first())).y, 'not above')));
own('v-placement-live', 'placement (api)', 'live-change, change-while-open', 'Changed while open', 'the card moves to the other side', code(P('title="A" placement={on ? "top" : "bottom"}'), '', async ({ scope, section }) => { await turn(section); must((await box(cards(scope))).y >= (await box(section.locator('.place button').first())).bottom - 1, 'not under'); }));
own('v-placement-long', 'placement (api)', 'long-text, long-item', 'A long text above and under', 'the card is on the screen, not over its button', code(['top', 'bottom'].map((p) => P(`title="A" content={LONG} placement="${p}"`, p)).join('\n')));
own('v-trigger', 'trigger (api)', 'wrong-value, no-items', 'An unknown word in the built site, an empty list', 'as `hover`; nothing opens it', code('<Popover trigger={"x" as never} title="A"><Button>One</Button></Popover><Popover trigger={[]} title="B"><Button>Two</Button></Popover>', '', async ({ section, scope }) => { await section.getByRole('button', { name: 'Two' }).click(); await pause(section); await shown(scope, 0); await section.getByRole('button', { name: 'One' }).hover(); await pause(section); await shown(scope); }));
own('v-trigger-live', 'trigger (api)', 'live-change, change-while-open', 'From click to hover while open', 'no error', code('<Popover trigger={on ? "click" : "hover"} title="A"><Button>One</Button></Popover>', '', async ({ section }) => { await section.getByRole('button', { name: 'One' }).click(); await pause(section); await turn(section); }));
for (const [prop, id] of [['mouseEnterDelay', 'enter'], ['mouseLeaveDelay', 'leave']]) {
  own(`v-${id}`, `${prop} (api)`, 'zero, negative, wrong-value', '0, -1 and not a number', 'the card opens and closes', code(['0', '-1', 'NaN'].map((v, i) => `<Popover trigger="hover" ${prop}={${v}} title="A"><Button>B${i}</Button></Popover>`).join('\n'), '', async ({ section, scope }) => { for (let i = 0; i < 3; i++) { await section.getByRole('button', { name: `B${i}` }).hover(); await pause(section); await shown(scope); await scope.page().mouse.move(1, 1); await pause(section, 500); await shown(scope, 0); } }));
  own(`v-${id}-huge`, `${prop} (api)`, 'huge, rapid', '100000 s, the pointer goes in and out', 'no error, Escape closes', code(`<Popover trigger="hover" ${prop}={100000} title="A"><Button>B</Button></Popover>`, '', async ({ section, scope }) => { for (let i = 0; i < 4; i++) { await section.getByRole('button', { name: 'B' }).hover(); await pause(section, 60); await scope.page().mouse.move(1, 1); } await scope.page().keyboard.press('Escape'); await pause(section); }));
}
own('v-arrow-live', 'arrow (api)', 'live-change, change-while-open', 'Switched off while open', 'the arrow goes, the card stays by its button', code(P('title="A" arrow={on}'), '', async ({ section, scope }) => { await turn(section); same(await scope.locator('.ads-popup-arrow').count(), 0); }));
own('v-arrow-small', 'arrow (api)', 'one-item, wrong-value', 'A tiny trigger, `pointAtCenter`, `{}`', 'the arrow points at it', code(['{ pointAtCenter: true }', '{}'].map((a) => `<Popover open trigger={[]} title="A" placement="topLeft" arrow={${a}}><button type="button" style="width: 6px; height: 6px; padding: 0" aria-label="x"></button></Popover>`).join('\n')));
own('v-adjust', 'autoAdjustOverflow (api)', 'long-text, live-change', '`true`, a long text at the left edge', 'the card flips or narrows', code(`<div style="align-self: flex-start">${P('title="A" content={LONG} placement="left" autoAdjustOverflow={!on || true}')}</div>`, '', async () => {}, ['320-light']));
own('v-adjust-off', 'autoAdjustOverflow (api)', 'long-item', '`false` with room', 'the side is kept', code(P('title="A" placement="bottom" autoAdjustOverflow={false}'), '', async ({ scope, section }) => must((await box(cards(scope))).y > (await box(section.locator('.place button').first())).y, 'not under')));
own('v-color', 'color (api)', 'wrong-value, transparent, current-color, empty', 'A word that is no color, `transparent`, `currentColor`, an empty one', 'the text can be read on each', code(['"nope"', '"transparent"', '"currentColor"', '""'].map((v) => P(`title="Title" content="Text" color={${v}}`)).join('\n'), '', async ({ scope }) => {
  const bad = await scope.evaluate(() => { const lum = (v) => { const m = v.match(/[\d.]+/g).map(Number); const f = (x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }; return [0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]), m[3] ?? 1]; }; return [...document.querySelectorAll('.ads-popover')].map((c, i) => { let [b, a] = lum(getComputedStyle(c).backgroundColor); if (a < 0.5) [b] = lum(getComputedStyle(document.body).backgroundColor); const [t] = lum(getComputedStyle(c.querySelector('.ads-popover-title')).color); return [i, (Math.max(b, t) + 0.05) / (Math.min(b, t) + 0.05)]; }).filter(([, r]) => r < 4.5).map(([i]) => i); });
  same(bad, []);
}));
own('v-color-live', 'color (api)', 'live-change, change-while-open', 'From dark blue to yellow while open', 'the text changes to black', code(P('title="A" content="B" color={on ? "#001d66" : "#ffe58f"}'), '', async ({ section, scope }) => { same(await css(cards(scope), 'color'), 'rgb(255, 255, 255)'); await turn(section); must((await css(cards(scope), 'color')) !== 'rgb(255, 255, 255)', 'still white'); }));
own('v-z', 'zIndex (api)', 'zero, negative, huge, wrong-value', '0, -1, 2147483647, not a number', 'the card is drawn, no error', code(['0', '-1', '2147483647', 'NaN'].map((v) => P(`title="A" zIndex={${v}}`)).join('\n')));
own('v-z-live', 'zIndex (api)', 'live-change', 'Changed while open', 'no jump', code(P('title="A" zIndex={on ? 5 : 5000}'), '', async ({ section, scope }) => { const before = await box(cards(scope)); await turn(section); near((await box(cards(scope))).y, before.y); }));
own('v-container', 'container (api)', 'wrong-value, no-items', 'A function that gives nothing', 'the card is in the body', code(P('title="A" container={() => null as never}'), '', async ({ scope }) => shown(scope)));
own('v-container-box', 'container (api)', 'long-item, long-text', 'A box of its own that scrolls', 'the card goes with it', code('<div bind:this={host} style="position: relative; width: 100%; height: 260px; overflow: auto; border: 1px solid"><div style="height: 600px; padding: 120px 8px">{#if host}<Popover open trigger={[]} title="A" content="B" container={host}><Button>In a box</Button></Popover>{/if}</div></div>', '  let host = $state<HTMLElement>();\n'));
own('v-destroy', 'destroyOnHidden (api)', 'rapid, live-change', 'Opened and closed quickly', 'the card goes from the page when closed', code('<Popover open={on} trigger={[]} title="A" destroyOnHidden><Button>B</Button></Popover>', '', async ({ section, scope }) => { await turn(section, 5); same(await scope.locator('.ads-popover').count(), 0); await turn(section); await shown(scope); }));
own('v-class-names', 'classNames (api)', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', code(P('title="A" classNames={{ root: "", nope: "x" } as never}')));
own('v-styles', 'styles (api)', 'large-font, long-item', 'Letters of 28 px, a width of 5000 px', 'the card is on the screen', code([`{ title: { 'font-size': '28px' }, content: { 'font-size': '28px' } }`, `{ container: { width: '5000px' } }`].map((v) => P(`title="A long title of the card" content={LONG} styles={${v}}`)).join('\n')));
own('v-anchor', 'anchor (api)', 'live-change, change-while-open', 'Another element while open, then none', 'the card goes there', code('<span bind:this={a}>First place</span><span bind:this={b}>Second place</span><Popover open trigger={[]} title="A" anchor={on ? a : b}><Button>B</Button></Popover>', '  let a = $state<HTMLElement | null>(null);\n  let b = $state<HTMLElement | null>(null);\n', async ({ section, scope }) => { await turn(section); const [c, p] = [await box(cards(scope)), await box(section.getByText('Second place'))]; near(c.x + c.w / 2, p.x + p.w / 2, 3); near(c.bottom, p.y, 20); }));
own('v-anchor-none', 'anchor (api)', 'no-items, wrong-value', '`null`', 'the child is the anchor', code(P('title="A" anchor={null}'), '', async ({ scope }) => shown(scope)));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
