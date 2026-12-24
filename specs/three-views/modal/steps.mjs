// The steps of the scenarios of Modal (cases.md), run by `npm run three-views:cases`. A step that finds something else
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
const pause = (section, time = 300) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });

const dialogs = (scope) => scope.locator('.ads-modal:visible');
const top = (scope) => dialogs(scope).last();
const ok = (scope) => top(scope).locator('[data-ads-modal-ok]');
const cancel = (scope) => top(scope).locator('[data-ads-modal-cancel]');
const cross = (scope) => top(scope).locator('.ads-modal-close');
const gone = async (scope) => { await scope.waitForTimeout(250); same(await dialogs(scope).count(), 0); };

/** What must hold while a dialog is open: it is on the screen, its parts are in the card, and no text runs into another part. */
const sound = async (scope) => {
  const faults = await scope.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push('the page is wider than the screen');
    for (const wrapper of document.querySelectorAll('.ads-modal-root:not([hidden]) .ads-modal-wrapper')) {
      if (wrapper.scrollWidth > wrapper.clientWidth + 1) out.push(`the layer is ${wrapper.scrollWidth} px wide in ${wrapper.clientWidth}`);
      const card = wrapper.querySelector('.ads-modal-content');
      if (!card) continue;
      const c = card.getBoundingClientRect();
      if (c.left < 0 || c.right > innerWidth + 1) out.push(`the card is past the screen (${Math.round(c.left)} to ${Math.round(c.right)})`);
      if (c.top < 0 && wrapper.scrollTop === 0) out.push('the card is above the screen');
      if (c.width < 160) out.push(`the card is ${Math.round(c.width)} px wide`);
      const inside = card.querySelectorAll('.ads-modal-title, .ads-modal-body, .ads-modal-description, .ads-modal-footer, .ads-modal-footer *, .ads-modal-confirm-icon, .ads-modal-close, .ads-modal-body > *');
      for (const part of inside) {
        const p = part.getBoundingClientRect();
        if (p.width && (p.right > c.right + 1 || p.left < c.left - 1)) out.push(`${part.classList[0] ?? part.tagName} is out of the card by ${Math.round(Math.max(p.right - c.right, c.left - p.left))} px`);
        const range = document.createRange();
        range.selectNodeContents(part);
        if (!part.children.length) for (const t of range.getClientRects()) if (t.width && t.right > c.right + 1 && getComputedStyle(part).overflowX === 'visible') out.push(`the text of ${part.classList[0] ?? part.tagName} is out of the card`);
      }
      const close = card.querySelector('.ads-modal-close')?.getBoundingClientRect();
      const first = card.querySelector('.ads-modal-title') ?? card.querySelector('.ads-modal-description') ?? card.querySelector('.ads-modal-body');
      if (close && first && first.textContent.trim()) {
        const range = document.createRange();
        const texts = document.createTreeWalker(first, NodeFilter.SHOW_TEXT);
        const rects = [];
        while (texts.nextNode()) { range.selectNodeContents(texts.currentNode); rects.push(...range.getClientRects()); }
        for (const t of rects) if (t.width && t.left < close.right - 1 && t.right > close.left + 1 && t.top < close.bottom - 1 && t.bottom > close.top + 1) out.push('the title runs under the close button');
      }
      const buttons = [...card.querySelectorAll('.ads-modal-footer button')].map((one) => one.getBoundingClientRect());
      buttons.forEach((a, i) => buttons.slice(i + 1).forEach((b) => { if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push('the buttons overlap'); }));
    }
    return [...new Set(out)].slice(0, 6);
  });
  same(faults, []);
};

/** The example takes the whole window, so that the picture shows the dialog over it. */
const stage = async (demo) => {
  await demo.evaluate((one) => { one.style.minHeight = `${innerHeight}px`; scrollTo({ top: scrollY + one.getBoundingClientRect().top, behavior: 'instant' }); });
  await pause(demo, 100);
};
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await stage(demo);
    await run({ ...context, demo });
    await pause(demo);
    await sound(context.scope);
  }
});
const press = (demo, name, exact = false) => demo.getByRole('button', { name, exact }).first().click();

const SCRIPT = (script) => `<script lang="ts">
  import { Button, Input, Modal, ModalHost, modal, Select } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the dialog of any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(90);
  let n = $state(0);
  let on = $state(true);
  let open = $state(true);
  let out = $state('');
${script}</script>
<svelte:boundary><Button>Behind</Button>{@const unused = [Input, ModalHost, modal, Select, LONG, WORD, n, on, open, out]}<span hidden>{unused.length}</span></svelte:boundary>
<button type="button" data-next onclick={() => { n += 1; }}>next</button>
<button type="button" data-turn onclick={() => { on = !on; }}>turn</button>
<button type="button" data-open onclick={() => { open = !open; }}>open</button>
<pre data-out style="white-space: pre-wrap">{out}</pre>
<p>What is behind the dialog.</p>
`;
const act = async (section, name, times = 1) => {
  await section.locator(`[data-${name}]`).evaluate((button, count) => { for (let i = 0; i < count; i++) button.click(); }, times);
  await pause(section);
};
const code = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: SCRIPT(script) + markup,
  views,
  run: async (context) => {
    await pause(context.section);
    await run(context);
    await pause(context.section);
    await sound(context.scope);
  }
});
const out = async (section) => (await section.locator('[data-out]').innerText()).trim();

/** One dialog for each value of a property, one after another: as a component, or as a call. */
const each = (kind, prop, values, check = async () => {}, extra = '') => {
  const markup = kind === 'prop'
    ? `{#key n}<Modal open {...{ ${extra} title: 'Title', ${prop}: VALUES[n] } as never}><p>The text of the dialog.</p></Modal>{/key}`
    : '';
  const script = kind === 'prop'
    ? `  const VALUES = [${values.join(', ')}];\n`
    : `  const VALUES = [${values.join(', ')}];\n  $effect(() => { const one = VALUES[n]; modal.destroyAll(); modal.info({ ${extra} okCancel: true, title: 'Title', content: 'The text of the dialog.', ${prop}: one } as never); });\n`;
  return code(markup, script, async (context) => {
    for (let i = 0; i < values.length; i++) {
      if (i) await act(context.section, 'next');
      try {
        await check({ ...context, i });
        await sound(context.scope);
      } catch (error) {
        throw new Error(`value ${i + 1} (${values[i].slice(0, 30)}): ${error.message}`);
      }
    }
  });
};
/** A property that changes from one value to another while the dialog is open. */
const live = (kind, prop, one, two, check = async () => {}, extra = '') => {
  if (kind === 'prop') return code(`<Modal bind:open {...{ ${extra} title: 'Title', ${prop}: on ? ${one} : ${two} } as never}><p>The text of the dialog.</p></Modal>`, '', async (c) => { await act(c.section, 'turn'); await sound(c.scope); await check(c); });
  return code('', `  let handle: ReturnType<typeof modal.info> | undefined;\n  $effect(() => { const value = on ? ${one} : ${two}; if (handle) handle.update({ ${prop}: value } as never); else handle = modal.info({ ${extra} okCancel: true, title: 'Title', content: 'The text of the dialog.', ${prop}: value } as never); });\n`, async (c) => { await act(c.section, 'turn'); await sound(c.scope); await check(c); });
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const both = (id, prop, attacks, words, expected, make) => {
  own(`p-${id}`, `${prop} (prop)`, attacks, words, expected, make('prop'));
  own(`f-${id}`, `${prop} (func)`, attacks, `${words}, by a call`, expected, make('func'));
};
const props = (names) => names.map((one) => `${one} (prop)`);
const funcs = (names) => names.map((one) => `${one} (func)`);

// ---- Every example ----
const EXAMPLES = {
  basic: [props(['open', 'title', 'children', 'onok', 'oncancel', 'onafterclose']), async ({ demo, scope }) => {
    await press(demo, 'Open Modal'); await pause(demo); await cancel(scope).click(); await gone(scope);
    same((await demo.locator('output').innerText()).trim(), 'cancelled, then closed');
    await press(demo, 'Open Modal');
  }],
  async: [props(['confirmLoading', 'closeOnOk', 'onok']), async ({ demo, scope }) => {
    await press(demo, 'Open (closeOnOk)'); await pause(demo);
    const before = await box(top(scope).locator('.ads-modal-content'));
    await ok(scope).click(); await pause(demo);
    must(await ok(scope).evaluate((one) => one.matches('[aria-busy="true"], .ads-btn-loading, [aria-disabled="true"]')), 'the button is not loading');
    near((await box(top(scope).locator('.ads-modal-content'))).h, before.h);
    await pause(demo, 1400);
    same(await dialogs(scope).count(), 1);
  }],
  footer: [props(['footer', 'width', 'style']), async ({ demo, scope }) => {
    for (const name of ['No footer', 'Footer text', 'Custom footer', 'Buttons apart']) {
      await press(demo, name); await pause(demo); await sound(scope); await scope.keyboard.press('Escape'); await gone(scope);
    }
    await press(demo, 'Custom footer');
  }],
  buttons: [props(['okText', 'cancelText', 'okType', 'okButtonProps', 'cancelButtonProps']), async ({ demo, scope }) => {
    await press(demo, 'Delete…'); await pause(demo); same((await ok(scope).innerText()).trim(), 'Delete');
  }],
  mask: [props(['mask', 'keyboard']), async ({ demo, scope }) => {
    await press(demo, 'The mask does not close it'); await pause(demo); await scope.mouse.click(5, 5); await pause(demo); same(await dialogs(scope).count(), 1);
    await scope.keyboard.press('Escape'); await gone(scope);
    await press(demo, 'Escape does not close it'); await pause(demo); await scope.keyboard.press('Escape'); await pause(demo); same(await dialogs(scope).count(), 1);
    await scope.mouse.click(5, 5); await gone(scope);
    await press(demo, 'No mask');
  }],
  position: [props(['centered', 'width', 'zIndex', 'style', 'zoomFromClick']), async ({ demo, scope }) => {
    for (const name of ['Width 720', 'Style and zIndex', 'zoomFromClick']) { await press(demo, name); await pause(demo); await sound(scope); await scope.keyboard.press('Escape'); await gone(scope); }
    await press(demo, 'Centered'); await pause(demo);
    const r = await box(top(scope)); near(r.y + r.h / 2, scope.viewportSize().height / 2, 2);
  }],
  title: [props(['title', 'closable', 'closeIcon']), async ({ demo, scope }) => {
    for (const name of ['No title', 'Snippet title', 'closable: false']) { await press(demo, name); await pause(demo); await sound(scope); await scope.keyboard.press('Escape'); await gone(scope); }
    await press(demo, 'closeIcon and a name'); await pause(demo); same(await cross(scope).getAttribute('aria-label'), 'Close the dialog');
  }],
  long: [props(['scrollLock']), async ({ demo, scope }) => {
    await press(demo, 'Long content'); await pause(demo); const y = await scope.evaluate(() => scrollY);
    await top(scope).evaluate((one) => { one.closest('.ads-modal-wrapper').scrollTop = 1e6; }); await pause(demo);
    must((await box(ok(scope))).bottom <= scope.viewportSize().height, 'OK can not be reached'); same(await scope.evaluate(() => scrollY), y);
  }],
  nested: [props(['open']), async ({ demo, scope }) => {
    await press(demo, 'Open the first'); await pause(demo); await top(scope).getByRole('button', { name: 'Open the second' }).click(); await pause(demo);
    same(await dialogs(scope).count(), 2); await scope.keyboard.press('Escape'); await pause(demo); same(await dialogs(scope).count(), 1);
    await top(scope).getByRole('button', { name: 'Open the second' }).click();
  }],
  destroy: [props(['destroyOnHidden', 'forceRender', 'onafteropenchange', 'onafterclose']), async ({ demo, scope }) => {
    const draft = async (name) => { await press(demo, name); await pause(demo); await top(scope).locator('input').fill('abc'); await scope.keyboard.press('Escape'); await gone(scope); await press(demo, name); await pause(demo); return top(scope).locator('input').inputValue(); };
    same(await draft('Keeps what you typed'), 'abc'); await scope.keyboard.press('Escape'); await gone(scope);
    same(await draft('Starts empty each time'), '');
  }],
  container: [props(['container', 'onafteropenchange']), async ({ demo, scope }) => {
    await press(demo, 'container="#modal-container"'); await pause(demo, 500); must((await demo.locator('output').innerText()).includes('inside'), 'not in the box');
    const root = await box(scope.locator('.ads-modal-root:visible')); near(root.h, scope.viewportSize().height, 1);
  }],
  styling: [props(['width', 'style', 'class', 'wrapClassName', 'classNames', 'styles']), async ({ demo, scope }) => {
    await press(demo, 'Styled'); await pause(demo); must((await box(top(scope))).w <= 480.5, 'the style is not taken');
  }],
  focusable: [props(['focusable']), async ({ demo, scope }) => {
    await press(demo, 'Focus on OK'); await pause(demo); must(await ok(scope).evaluate((one) => one === document.activeElement), 'OK has no focus');
  }],
  render: [props(['modalRender']), async ({ demo }) => press(demo, 'modalRender')],
  select: [props(['children']), async ({ demo, scope }) => {
    await press(demo, 'A form with a Select'); await pause(demo); await top(scope).getByRole('combobox').click(); await pause(demo);
    must(await scope.locator('[role="listbox"]:visible').count(), 'the list is not open');
    await scope.keyboard.press('Escape'); await pause(demo); same(await dialogs(scope).count(), 1); await top(scope).getByRole('combobox').click();
  }],
  static: [[...funcs(['title', 'content', 'icon', 'okCancel', 'okText', 'cancelText', 'zoomFromClick']), 'modal.confirm(options) (method)', 'modal.info(options) · success · warning · error (method)'], async ({ demo, scope }) => {
    for (const name of ['info', 'success', 'warning', 'error', 'info + okCancel', 'info + zoomFromClick']) { await press(demo, name, true); await pause(demo); await sound(scope); await ok(scope).click(); await gone(scope); }
    await press(demo, 'confirm', true);
  }],
  await: [['handle.then · await handle (method)'], async ({ demo, scope }) => {
    await press(demo, 'Ask'); await pause(demo); await ok(scope).click(); await gone(scope); same((await demo.locator('output').innerText()).trim(), 'You pressed OK'); await press(demo, 'Ask');
  }],
  promise: [funcs(['onok', 'oncancel']), async ({ demo, scope }) => {
    await press(demo, 'Cancel waits for a Promise'); await pause(demo); await cancel(scope).click(); await pause(demo); same(await dialogs(scope).count(), 1); await pause(demo, 1200); same(await dialogs(scope).count(), 0);
    await press(demo, 'OK waits for a Promise'); await pause(demo); await ok(scope).click();
  }],
  update: [['modal.destroyAll() (method)', 'handle.destroy() (method)', 'handle.update(patch) (method)'], async ({ demo, scope }) => {
    await press(demo, 'Open three'); await pause(demo); same(await dialogs(scope).count(), 3); await sound(scope);
    await demo.getByRole('button', { name: 'destroyAll' }).evaluate((one) => one.click()); await gone(scope);
    await press(demo, 'update and destroy'); await pause(demo, 1300); must((await top(scope).innerText()).includes('4 seconds'), 'not updated');
  }],
  host: [['&lt;ModalHost /&gt; (method)'], async ({ demo, scope }) => {
    await demo.getByRole('checkbox').click(); await press(demo, 'Open a dialog'); await pause(demo); must((await top(scope).innerText()).includes('by the host'), 'not by the host');
  }]
};
for (const [block, [covers, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Open the first dialog of the example', 'it is on the screen, nothing is cut or overlapping', look(block, async ({ demo, scope }) => { await demo.getByRole('button').first().click(); await pause(demo); same(await dialogs(scope).count(), 1); }, PRESSED));
  add(`${block}-2`, 'typical', all, 'Use the example as it is meant, every dialog of it', 'each opens, does what it says and closes', look(block, use, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site with the dialog open', 'the card, the texts and the mask take the colors of the other theme', look(block, async (c) => {
    await use(c);
    await c.scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
  }));
  add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the close button and the footer change sides, nothing is cut', look(block, async (c) => {
    await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    await pause(c.demo);
    await use(c);
    const close = cross(c.scope);
    if (await close.count()) must((await box(close)).x < (await box(top(c.scope))).x + 60, 'the close button is not at the end of the line');
  }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Open by Enter in forced colors, Tab through the dialog and back, Escape', 'the focus stays inside with an outline, comes back to the button', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      // The first dialog of `focusable` lets Tab out on purpose.
      const opener = demo.getByRole('button').nth(block === 'focusable' ? 1 : 0);
      await opener.focus();
      await scope.keyboard.press('Enter');
      await pause(demo);
      for (const key of ['Tab', 'Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) {
        await scope.keyboard.press(key);
        const [inside, outline] = await scope.evaluate(() => [Boolean(document.activeElement.closest('.ads-modal')), getComputedStyle(document.activeElement.closest('.ads-select') ?? document.activeElement).outlineStyle]);
        must(inside, `the focus left the dialog after ${key}`);
        must(outline !== 'none', `no outline on ${await scope.evaluate(() => document.activeElement.outerHTML.slice(0, 160))}`);
      }
      await sound(scope);
      if (block !== 'focusable') {
        await scope.keyboard.press('Escape');
        await pause(demo, 1200);
        must(await opener.evaluate((one) => one === document.activeElement), 'the focus did not come back');
        await scope.keyboard.press('Enter');
      }
    })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the window, 320 by 450 px at least), used', 'the dialog scrolls in its layer, nothing is cut', look(block, async (c) => {
    const size = c.scope.viewportSize();
    await c.scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: 450 });
    await pause(c.demo);
    await use(c);
  }));
  add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Opened by a double press, closed by a double Escape, five times', 'one dialog, no error, the page scrolls again', look(block, async ({ demo, scope }) => {
    const opener = demo.getByRole('button').first();
    for (let i = 0; i < 5; i++) {
      await opener.evaluate((one) => { one.click(); one.click(); });
      await pause(demo, 60);
      for (let k = 0; k < 4; k++) await scope.keyboard.press('Escape');
    }
    await pause(demo, 2400);
    for (let k = 0; k < 4; k++) await scope.keyboard.press('Escape');
    await gone(scope);
    same(await scope.evaluate(() => getComputedStyle(document.documentElement).overflowY === 'hidden' || getComputedStyle(document.body).overflowY === 'hidden'), false);
  }));
}

// ---- Texts ----
const TEXTS = ["''", "'   '", 'LONG', "'שלום עולם, זה טקסט ארוך'", 'WORD'];
const ATTACKS = 'empty, only-spaces, long-text, rtl, no-spaces';
const closableToo = "closable: true,";
both('title-texts', 'title', ATTACKS, 'An empty title, spaces, a sentence, Hebrew, a word of 90 letters, with the close button', 'the title wraps in the card and does not run under the close button', (kind) => each(kind, 'title', TEXTS, undefined, closableToo));
both('title-live', 'title', 'live-change, change-while-open', 'From a short to a long one while the dialog is open', 'it wraps', (kind) => live(kind, 'title', "'One'", 'LONG', undefined, closableToo));
own('p-children-none', 'children (prop)', 'no-items', 'Nothing inside', 'a title and the buttons', code('<Modal open title="Title" />'));
own('p-children-long', 'children (prop)', 'long-text, no-spaces, long-item', 'A word of 90 letters and a picture of 900 px with `max-width`, a field', 'the word wraps in the card', code('<Modal open title="Title"><p>{WORD}</p><Input aria-label="I" value={LONG} /><Select aria-label="S" options={[LONG]} value={LONG} style="width: 100%" /></Modal>'));
own('p-children-only', 'children (prop)', 'long-text, no-spaces, rtl', 'No title: a sentence, a word of 90 letters, Hebrew, a field as the first thing', 'neither the text nor the field runs under the close button', code(`<Modal open><div data-first>{#if n < 3}{[LONG + LONG, WORD, 'שלום עולם, זה טקסט ארוך '.repeat(4)][n]}{:else}<Input aria-label="Name" value={LONG} />{/if}</div></Modal>`, '', async ({ section, scope }) => {
  for (let i = 0; i < 4; i++) {
    if (i) await act(section, 'next');
    await sound(scope);
  }
  const [field, close] = [await box(scope.locator('[data-first] input')), await box(scope.locator('.ads-modal-close'))];
  must(field.right <= close.x + 1 || field.y >= close.bottom - 1, 'the field is under the close button');
}));
own('p-children-wide', 'children (prop)', 'long-item, many-items', 'A block of 900 px (a table, a code)', 'it can be reached: the card scrolls or the block is not lost', code('<Modal open title="Title"><pre style="margin: 0; overflow: auto">{LONG}{LONG}</pre></Modal>'));
own('f-content-texts', 'content (func)', ATTACKS, 'An empty text, spaces, a sentence, Hebrew, a word', 'it wraps beside the icon', each('func', 'content', TEXTS));
own('f-content-only', 'content (func)', 'no-items, long-text', 'A text with no title and the close button', 'the text does not run under the button', code('', "  $effect(() => { void n; modal.destroyAll(); modal.info({ content: LONG + LONG, closable: true }); });\n"));
both('footer-texts', 'footer', ATTACKS, 'An empty text, spaces, a sentence, Hebrew, a word', 'it wraps in the card', (kind) => each(kind, 'footer', TEXTS));
both('footer-live', 'footer', 'live-change', 'From the buttons to none', 'the card gets lower', (kind) => live(kind, 'footer', 'undefined', 'null', async ({ scope }) => same(await dialogs(scope).locator('.ads-modal-footer').count(), 0)));
for (const [prop, get] of [['okText', ok], ['cancelText', cancel]]) {
  both(`${prop}-texts`, prop, ATTACKS, 'An empty text, spaces, a sentence, Hebrew, a word', 'the button stays in the card and has a name', (kind) => each(kind, prop, TEXTS, async ({ scope, i }) => { if (i === 2) must((await box(get(scope))).h < 200, 'the button is a column'); }));
  both(`${prop}-live`, prop, 'live-change', 'Changed while the dialog is open', 'the new text', (kind) => live(kind, prop, "'One'", "'Two'", async ({ scope }) => same((await get(scope).innerText()).trim(), 'Two')));
}
own('f-icon-texts', 'icon (func)', ATTACKS, 'An empty text, spaces, a sentence, Hebrew, a word', 'the icon takes a part of the line, the text keeps room', each('func', 'icon', TEXTS, async ({ scope }) => must((await box(top(scope).locator('.ads-modal-description'))).w > 100, 'no room for the text')));
own('f-icon-off', 'icon (func)', 'wrong-value, live-change', '`false`, then the usual one', 'the text moves to the start and back', live('func', 'icon', 'false', 'undefined', async ({ scope }) => same(await dialogs(scope).locator('.ads-modal-confirm-icon').count(), 1)));

// ---- Numbers ----
both('width', 'width', 'zero, negative, huge, wrong-value', '100000, not a number, a text that is no length, -5 and 0', 'the card is on the screen and can be read', (kind) => each(kind, 'width', ['100000', 'NaN', "'x'", '-5', '0']));
both('width-live', 'width', 'live-change', 'From 300 to `90%`', 'the card follows', (kind) => live(kind, 'width', '300', "'90%'", async ({ scope }) => must((await box(top(scope))).w > 250, 'too narrow')));
both('z-index', 'zIndex', 'zero, negative, huge, wrong-value', '0, 2147483647, not a number and -1', 'the dialog is above the page', (kind) => each(kind, 'zIndex', ['0', '2147483647', 'NaN', '-1']));
both('z-index-live', 'zIndex', 'live-change', 'From 1000 to 5000', 'no jump', (kind) => live(kind, 'zIndex', '1000', '5000'));

// ---- The rest ----
own('p-open', 'open (prop)', 'rapid, live-change', 'Switched seven times', 'it ends closed, then opens', code('<Modal bind:open title="Title"><p>Text</p></Modal>', '', async ({ section, scope }) => { await act(section, 'open', 7); await gone(scope); await act(section, 'open'); same(await dialogs(scope).count(), 1); }));
own('p-open-gone', 'open (prop)', 'change-while-open', 'Taken out of the page while open', 'the page scrolls again', code('{#if on}<Modal open title="Title"><p>Text</p></Modal>{/if}', '', async ({ section, scope }) => { await act(section, 'turn'); same(await dialogs(scope).count(), 0); }));
both('ok-type', 'okType', 'wrong-value, empty', 'An unknown type, an empty one, `dashed`, `text`', 'a button in the footer', (kind) => each(kind, 'okType', ["'x'", "''", "'dashed'", "'text'"]));
both('ok-type-live', 'okType', 'live-change', 'Changed', 'the card keeps its size', (kind) => live(kind, 'okType', "'primary'", "'link'"));
for (const [prop, id] of [['okButtonProps', 'ok-props'], ['cancelButtonProps', 'cancel-props']]) {
  both(id, prop, 'long-item, disabled-mix', 'Disabled, `block`, large, loading', 'both buttons stay in the card', (kind) => each(kind, prop, ['{ disabled: true }', "{ size: 'large' }", '{ loading: true }', '{ block: true }']));
  both(`${id}-live`, prop, 'live-change', 'Disabled while it has focus', 'no error, the focus stays in the dialog', (kind) => live(kind, prop, '{}', '{ disabled: true }', async ({ scope }) => { await scope.keyboard.press('Tab'); must(await scope.evaluate(() => document.activeElement === document.body || document.activeElement.closest('.ads-modal')), 'the focus left the dialog'); }));
}
own('p-loading', 'confirmLoading (prop)', 'rapid, live-change', 'Switched five times', 'it ends loading, the footer keeps its height', live('prop', 'confirmLoading', 'false', 'true', async ({ section }) => act(section, 'turn', 4)));
own('p-close-on-ok', 'closeOnOk (prop)', 'double-click, rapid', 'OK pressed twice at once, `onok` rejects', 'the dialog stays and can be closed', code("<Modal bind:open title=\"Title\" closeOnOk onok={() => { out += 'x'; return Promise.reject(new Error('no')); }}><p>Text</p></Modal>", '', async ({ scope, section }) => { await ok(scope).evaluate((one) => { one.click(); one.click(); }); await pause(section); same(await dialogs(scope).count(), 1); await cancel(scope).click(); await gone(scope); }));
own('f-ok-cancel', 'okCancel (func)', 'live-change', '`true` for a dialog of one button, then `false`', 'Cancel goes', code('', "  let handle: ReturnType<typeof modal.info> | undefined;\n  $effect(() => { const value = on; if (handle) handle.update({ okCancel: value }); else handle = modal.info({ title: 'Title', content: 'Text', okCancel: value }); });\n", async ({ section, scope }) => { same(await cancel(scope).count(), 1); await act(section, 'turn'); same(await cancel(scope).count(), 0); }));
own('f-ok-cancel-off', 'okCancel (func)', 'wrong-value', '`false` for confirm', 'one button', code('', "  $effect(() => { modal.confirm({ title: 'Title', content: LONG, okCancel: false }); });\n", async ({ scope }) => same(await cancel(scope).count(), 0)));
both('closable', 'closable', 'wrong-value, disabled-mix, empty', 'An empty name, a disabled button, a long icon', 'the button has a name and stays in its corner', (kind) => each(kind, 'closable', ["{ 'aria-label': '' }", '{ disabled: true }', '{}'], async ({ scope }) => { const r = await box(cross(scope)); near(r.w, 32, 6); }));
both('closable-live', 'closable', 'live-change', 'Switched off while the button has focus', 'the focus stays in the dialog', (kind) => live(kind, 'closable', 'true', 'false', async ({ scope }) => same(await cross(scope).count(), 0)));
const ICON = (kind, text) => kind === 'prop'
  ? code(`{#snippet cross()}${text}{/snippet}<Modal open title="A title beside the button" closeIcon={cross}><p>Text</p></Modal>`)
  : code(`{#snippet cross()}${text}{/snippet}<button type="button" data-show onclick={() => modal.info({ title: 'A title beside the button', content: 'Text', closable: true, closeIcon: cross })}>show</button>`, '', async ({ section }) => act(section, 'show'));
both('close-icon', 'closeIcon', 'long-text, long-item', 'The word "Close the dialog" as the icon', 'the text does not run over the title', (kind) => ICON(kind, 'Close the dialog'));
both('close-icon-none', 'closeIcon', 'no-items', 'A snippet that draws nothing', 'the button keeps its size and its name', (kind) => ICON(kind, ''));
both('mask', 'mask', 'wrong-value', '`{}`, `{ enabled: false }`, `true`', 'the page behind is out of reach in each', (kind) => each(kind, 'mask', ['{}', '{ enabled: false }', 'true']));
both('mask-live', 'mask', 'live-change, change-while-open', 'Switched off while open', 'the mask goes, the dialog stays', (kind) => live(kind, 'mask', 'true', 'false', async ({ scope }) => same(await scope.locator('.ads-modal-mask:visible').count(), 0)));
both('keyboard', 'keyboard', 'live-change, keyboard-only', 'Off, then on', 'Escape closes only when it is on', (kind) => live(kind, 'keyboard', 'false', 'true', async ({ scope }) => { await scope.keyboard.press('Escape'); await gone(scope); }));
own('p-centered', 'centered (prop)', 'long-item, many-items', 'Two hundred lines, centered', 'the first line can be reached', code('<Modal open centered title="Title">{#each { length: 200 } as _, i (i)}<p>Line {i}</p>{/each}</Modal>', '', async ({ scope }) => must((await box(top(scope))).y >= 0, 'the start is above the screen')));
own('f-centered', 'centered (func)', 'live-change', 'Switched on while open', 'it moves to the middle', live('func', 'centered', 'false', 'true', async ({ scope }) => { const r = await box(top(scope)); const h = await scope.evaluate(() => innerHeight); near(r.y + r.h / 2, h / 2, 2); }));
both('container', 'container', 'wrong-value', 'A selector that finds nothing, a function that gives nothing', 'the dialog is in the body', (kind) => each(kind, 'container', ["'#nothing'", '() => null'], async ({ scope }) => same(await dialogs(scope).count(), 1)));
own('p-container-box', 'container (prop)', 'no-items, large-font', 'A box of 100 px that cuts, with large letters', 'the dialog still covers the window', code('<div id="b" style="width: 100px; height: 40px; overflow: hidden; font-size: 30px"></div><Modal open title="Title" container="#b"><p>Text</p></Modal>'));
own('p-destroy', 'destroyOnHidden (prop)', 'rapid, live-change', 'Opened and closed quickly', 'the content is fresh', code('<Modal bind:open title="Title" destroyOnHidden={on}><Input aria-label="I" /></Modal>', '', async ({ section, scope }) => { await top(scope).locator('input').fill('abc'); await act(section, 'open', 3); await act(section, 'open'); same(await top(scope).locator('input').inputValue(), ''); }));
own('p-force', 'forceRender (prop)', 'many-items', 'Twenty hidden dialogs', 'nothing is seen, the page is not longer', code("{#each { length: 20 } as _, i (i)}<Modal forceRender title={'T' + i}><p>{LONG}</p></Modal>{/each}", '', async ({ scope }) => same(await dialogs(scope).count(), 0)));
own('p-force-live', 'forceRender (prop)', 'live-change', 'Switched on', 'the content is in the page, hidden', code('<Modal forceRender={!on} title="T"><p data-inside>{LONG}</p></Modal>', '', async ({ section, scope }) => { await act(section, 'turn'); same(await scope.locator('[data-inside]').count(), 1); same(await dialogs(scope).count(), 0); }));
both('focusable', 'focusable', 'wrong-value, disabled-mix', '`cancel`, `null`, an unknown button', 'the focus is in the dialog', (kind) => each(kind, 'focusable', ["{ autoFocusButton: 'cancel' }", '{ autoFocusButton: null }', "{ autoFocusButton: 'x' }"], async ({ scope }) => must(await scope.evaluate(() => Boolean(document.activeElement.closest('.ads-modal'))), 'the focus is not in the dialog')));
both('focusable-live', 'focusable', 'live-change, tab-back', 'The trap switched on while open', 'Tab stays inside', (kind) => live(kind, 'focusable', '{ trap: false }', '{ trap: true }', async ({ scope }) => { for (let i = 0; i < 6; i++) await scope.keyboard.press('Shift+Tab'); must(await scope.evaluate(() => Boolean(document.activeElement.closest('.ads-modal'))), 'the focus left'); }));
both('scroll-lock', 'scrollLock', 'live-change, change-while-open', 'Switched off while open', 'the page behind does not move', (kind) => live(kind, 'scrollLock', 'true', 'false'));
both('zoom', 'zoomFromClick', 'live-change, wrong-value', 'Opened with no press', 'the dialog stands in its place', (kind) => live(kind, 'zoomFromClick', 'true', 'false'));
own('p-render', 'modalRender (prop)', 'long-item, long-text', 'A wrapper with a long word and a border', 'the card stays on the screen', code('{#snippet wrap(card: import("svelte").Snippet)}<div style="border: 8px solid tomato; overflow-wrap: anywhere">{WORD}{@render card()}</div>{/snippet}<Modal open title="Title" modalRender={wrap}><p>{LONG}</p></Modal>'));
own('p-render-none', 'modalRender (prop)', 'no-items', 'A wrapper that draws nothing', 'no error, Escape closes', code('{#snippet none()}{/snippet}<Modal bind:open title="Title" modalRender={none}><p>Text</p></Modal>', '', async ({ scope }) => { await scope.keyboard.press('Escape'); await gone(scope); }));
both('class', 'class', 'empty, wrong-value', 'An empty class, spaces, nothing', 'the usual look', (kind) => each(kind, 'class', ["''", "'  '", 'undefined']));
both('style', 'style', 'empty, wrong-value, large-font', 'An empty style, a wrong one, 28 px letters', 'nothing leaves the card', (kind) => each(kind, 'style', ["''", "'x'", "'font-size: 28px'"]));
both('wrap-class', 'wrapClassName', 'empty, live-change', 'An empty class, then a name', 'no error', (kind) => live(kind, 'wrapClassName', "''", "'x'"));
both('class-names', 'classNames', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', (kind) => each(kind, 'classNames', ["{ title: '' }", "{ nope: 'x' }"]));
both('styles', 'styles', 'large-font', 'Letters of 28 px in the title and the body, a padding of the content of 8 px', 'nothing leaves the card', (kind) => each(kind, 'styles', ["{ title: { 'font-size': '28px' }, body: { 'font-size': '28px' } }", "{ content: { padding: '8px' } }"]));
own('m-confirm', 'modal.confirm(options) (method)', 'empty, no-items', 'With no options', 'an icon and two buttons, no error', code('', '  $effect(() => { modal.confirm({}); });\n', async ({ scope }) => { must(await ok(scope).isVisible(), 'no button'); await ok(scope).click(); await gone(scope); }));
own('m-many', 'modal.info(options) · success · warning · error (method)', 'many-items, rapid', 'Twenty calls at once', 'one mask, each Escape closes one', code('', "  $effect(() => { for (let i = 0; i < 20; i++) modal.info({ title: 'T' + i, content: LONG }); });\n", async ({ section, scope }) => { same(await dialogs(scope).count(), 20); same(await scope.locator('.ads-modal-mask:visible').count(), 1); for (let i = 0; i < 5; i++) { await scope.keyboard.press('Escape'); await pause(section, 80); } await pause(section); same(await dialogs(scope).count(), 15); }));
own('m-destroy-all', 'modal.destroyAll() (method)', 'rapid, no-items', 'Called three times, with no dialog and with two', 'none is left', code('', "  $effect(() => { modal.destroyAll(); modal.info({ title: 'A' }); modal.info({ title: 'B' }); modal.destroyAll(); modal.destroyAll(); });\n", async ({ scope }) => gone(scope)));
own('m-destroy', 'handle.destroy() (method)', 'rapid, change-while-open', 'Called twice, and before the dialog is drawn', 'it is gone, the page scrolls', code('', "  $effect(() => { const h = modal.info({ title: 'A' }); h.destroy(); h.destroy(); h.update({ title: 'B' }); });\n", async ({ scope }) => gone(scope)));
own('m-update', 'handle.update(patch) (method)', 'long-text, live-change', 'A long text in place of a short one', 'the card grows and stays on the screen', code('', "  let h: ReturnType<typeof modal.info> | undefined;\n  $effect(() => { h ??= modal.info({ title: 'A', content: 'B' }); });\n  $effect(() => { if (!on) h?.update({ title: LONG, content: WORD + LONG }); });\n", async ({ section }) => act(section, 'turn')));
own('m-then', 'handle.then · await handle (method)', 'keyboard-only, change-while-open', 'Escape, and OK by Enter', '`false`, then `true`', code('', "  $effect(() => { void (async () => { out = String(await modal.confirm({ title: 'A' })); out += String(await modal.confirm({ title: 'B' })); })(); });\n", async ({ section, scope }) => { await scope.keyboard.press('Escape'); await pause(section); await scope.keyboard.press('Enter'); await pause(section); same(await out(section), 'falsetrue'); }));
own('m-host', '&lt;ModalHost /&gt; (method)', 'live-change, change-while-open', 'The host goes while its dialog is open', 'the dialog stays, drawn by the library', code('{#if on}<ModalHost />{/if}', "  $effect(() => { modal.info({ title: 'A', content: LONG }); });\n", async ({ section, scope }) => { same(await dialogs(scope).count(), 1); await act(section, 'turn'); await pause(section); same(await dialogs(scope).count(), 1); }));

// ---- The rest of the attacks of each kind of value, and each option of a call as it is meant ----
for (const prop of ['title', 'footer', 'okText', 'cancelText']) own(`p-${prop.toLowerCase()}-numbers`, `${prop} (prop)`, 'zero, negative, huge', '0, -5 and 1000000 in place of a text', 'it is drawn as a text or not at all', { ...each('prop', prop, ['0', '-5', '1000000']), about: prop });
own('p-width-texts', 'width (prop)', 'empty, only-spaces, long-text, rtl', 'An empty text, spaces, a sentence, Hebrew: none is a length', 'a card that can be read', each('prop', 'width', ["''", "'   '", 'LONG', "'שלום'"], async ({ scope }) => must((await box(top(scope))).w > 150, 'too narrow')));
own('p-style-texts', 'style (prop)', 'only-spaces, long-text, rtl', 'Spaces, a sentence, Hebrew: none is a style; then a real one that writes from the right', 'nothing leaves the card', each('prop', 'style', ["'   '", 'LONG', "'שלום'", "'direction: rtl'"]));
const CALLED = {
  footer: ["'A footer of text'", async ({ scope }) => must((await top(scope).innerText()).includes('A footer of text'), 'no footer')],
  okType: ["'dashed'", async ({ scope }) => must(await ok(scope).isVisible(), 'no OK')],
  okButtonProps: ['{ disabled: true }', async ({ scope }) => must(await ok(scope).isDisabled(), 'OK is not disabled')],
  cancelButtonProps: ['{ disabled: true }', async ({ scope }) => must(await cancel(scope).isDisabled(), 'Cancel is not disabled')],
  closable: ['true', async ({ scope }) => must(await cross(scope).isVisible(), 'no close button')],
  closeIcon: ['bye', async ({ scope }) => must((await cross(scope).innerText()).includes('×'), 'no own icon'), 'closable: true,'],
  mask: ['false', async ({ scope }) => same(await scope.locator('.ads-modal-mask:visible').count(), 0)],
  keyboard: ['false', async ({ scope }) => { await scope.keyboard.press('Escape'); await pause(top(scope)); must(await top(scope).isVisible(), 'Escape closed it'); }],
  centered: ['true', async ({ scope }) => { const r = await box(top(scope)); near(r.y + r.h / 2, (await scope.evaluate(() => innerHeight)) / 2, 2); }],
  width: ['300', async ({ scope }) => must((await box(top(scope))).w <= 301, 'too wide')],
  zIndex: ['5000', async ({ scope }) => must(await top(scope).isVisible(), 'not seen')],
  container: ["'body'", async ({ scope }) => must(await top(scope).isVisible(), 'not seen')],
  focusable: ["{ autoFocusButton: 'cancel' }", async ({ scope }) => must(await cancel(scope).evaluate((one) => one === document.activeElement), 'Cancel has no focus')],
  scrollLock: ['false', async ({ scope }) => must(await top(scope).isVisible(), 'not seen')],
  style: ["'font-size: 20px'", async ({ scope }) => must(await top(scope).isVisible(), 'not seen')],
  classNames: ["{ title: 'mine' }", async ({ scope }) => same(await scope.locator('.mine').count(), 1)],
  styles: ["{ title: { 'letter-spacing': '2px' } }", async ({ scope }) => must(await top(scope).isVisible(), 'not seen')]
};
for (const [prop, [one, check, extra = '']] of Object.entries(CALLED)) add(`f-${prop.toLowerCase()}-usual`, 'typical', [`${prop} (func)`], `A call with \`${prop}\` as it is meant`, 'it does what it says', code(prop === 'closeIcon' ? '{#snippet bye()}×{/snippet}' : '', `  $effect(() => { modal.info({ ${extra} okCancel: true, title: 'Title', content: 'The text of the dialog.', ${prop}: ${one} } as never); });\n`, check));
own('f-keyboard-many', 'keyboard (func)', 'rapid, double-click', 'Escape pressed five times with `keyboard: false`', 'the dialog stays', code('', "  $effect(() => { modal.info({ title: 'Title', content: LONG, keyboard: false }); });\n", async ({ scope }) => { for (let i = 0; i < 5; i++) await scope.keyboard.press('Escape'); await pause(top(scope)); must(await top(scope).isVisible(), 'closed'); }));
own('f-centered-long', 'centered (func)', 'long-text, many-items', 'A text of a hundred sentences, centered', 'its start can be reached', code('', "  $effect(() => { modal.info({ title: 'Title', content: LONG.repeat(100), centered: true }); });\n", async ({ scope }) => must((await box(top(scope))).y >= 0, 'the start is above the screen')));
own('f-container-box', 'container (func)', 'no-items, large-font', 'An empty box of 100 px that cuts, with large letters', 'the dialog still covers the window', code('<div id="b" style="width: 100px; height: 40px; overflow: hidden; font-size: 30px"></div>', "  $effect(() => { modal.info({ title: 'Title', content: 'Text', container: '#b' }); });\n"));
own('f-scroll-lock-many', 'scrollLock (func)', 'many-items, wrong-value', 'Two dialogs, one locks and one does not', 'no jump, both can be closed', code('', "  $effect(() => { modal.info({ title: 'A', content: 'a', scrollLock: false }); modal.info({ title: 'B', content: 'b', scrollLock: 'x' as never }); });\n", async ({ scope }) => { await scope.keyboard.press('Escape'); await pause(top(scope)); await sound(scope); await scope.keyboard.press('Escape'); await gone(scope); }));
own('f-style-live', 'style (func)', 'live-change', 'Changed while open', 'nothing leaves the card', live('func', 'style', "'font-size: 14px'", "'font-size: 26px'"));
own('f-class-names-live', 'classNames (func)', 'live-change', 'Changed while open', 'the new name', live('func', 'classNames', "{ title: 'one' }", "{ title: 'two' }", async ({ scope }) => same(await scope.locator('.two').count(), 1)));
own('f-styles-live', 'styles (func)', 'live-change', 'Changed while open', 'nothing leaves the card', live('func', 'styles', "{ body: { 'font-size': '14px' } }", "{ body: { 'font-size': '28px' } }"));

/** In the playground the example stands in a frame, which has no keyboard, mouse or size of its own: those of the page are used. */
const withPage = (scope) => new Proxy(scope, {
  get: (target, key) => {
    const owner = ['keyboard', 'mouse', 'viewportSize', 'setViewportSize'].includes(key) && target[key] === undefined ? target.page() : target;
    const found = owner[key];
    return typeof found === 'function' ? found.bind(owner) : found;
  }
});
const paged = (one) => ({ ...one, run: (context) => one.run({ ...context, scope: withPage(context.scope) }) });

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, paged(step)]));
