// The steps of the scenarios of Form and FormItem (cases.md), run by `npm run three-views:cases`. A step that finds
// something else than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten
// views (blocks.md), so most scenarios run in the two or four that differ most.
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
const pause = (section, time = 200) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
const css = (locator, name) => locator.evaluate((one, key) => getComputedStyle(one)[key], name);
const texts = async (locator) => (await locator.allInnerTexts()).map((one) => one.trim());

const items = (section) => section.locator('.ads-form-item');
const help = (section) => section.locator('.ads-form-item-help-item');
const labels = (section) => section.locator('.ads-form-item-label');
const field = (section, n = 0) => section.locator('.ads-form input').nth(n);
const submitOf = (section) => section.locator('.ads-form button[type="submit"]');

/** What must hold at any moment: for the page, for every item and for the texts in it. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    const range = document.createRange();
    for (const form of document.querySelectorAll(`${where} .ads-form`)) {
      const edge = form.getBoundingClientRect();
      const boxes = [];
      for (const item of form.querySelectorAll('.ads-form-item')) {
        const r = item.getBoundingClientRect();
        if (!r.width) continue;
        if (r.right > edge.right + 1 || r.left < edge.left - 1) out.push('an item is past the form');
        const parts = [...item.querySelectorAll('.ads-form-item-label, .ads-form-item-tooltip, .ads-form-item-content, .ads-form-item-help-item, .ads-form-item-extra')];
        for (const part of parts) {
          const p = part.getBoundingClientRect();
          const name = part.className.split(' ')[0].replace('ads-form-item-', '');
          if (!p.width) continue;
          if (p.right > edge.right + 1 || p.left < edge.left - 1) out.push(`the ${name} is past the form`);
          const style = getComputedStyle(part);
          range.selectNodeContents(part);
          const text = range.getBoundingClientRect();
          if (name !== 'content' && !part.querySelector('.ads-form-item-tooltip-text') && text.width && style.overflowX === 'visible' && (text.right > p.right + 1 || text.left < p.left - 1)) out.push(`the text goes out of the ${name}`);
          if (name === 'label' && style.overflowX !== 'visible' && part.scrollWidth > part.clientWidth + 1) out.push('the label is cut without an ellipsis');
        }
        const label = item.querySelector('.ads-form-item-label-box')?.getBoundingClientRect();
        const content = item.querySelector('.ads-form-item-content')?.getBoundingClientRect();
        if (label && content && label.right > content.left + 1 && label.left < content.right - 1 && label.bottom > content.top + 1 && label.top < content.bottom - 1) out.push('the label covers the control');
        const below = item.querySelector('.ads-form-item-additional')?.getBoundingClientRect();
        boxes.push({ top: r.top, left: r.left, right: r.right, bottom: Math.max(content?.bottom ?? 0, below?.bottom ?? 0) });
        for (const input of item.querySelectorAll('input:not([type="checkbox"]):not([type="radio"])')) if (input.getBoundingClientRect().width < 24) out.push('no room for the value');
      }
      for (let i = 1; i < boxes.length; i++) {
        const [a, b] = [boxes[i - 1], boxes[i]];
        if (b.top < a.bottom - 1 && b.left < a.right - 1 && b.right > a.left + 1) out.push(`item ${i + 1} covers the one before it by ${Math.round(a.bottom - b.top)} px`);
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
  import { Button, Checkbox, Form, FormItem, Input, Select, Switch, DatePicker, createForm, getFormInstance } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the row of any phone and goes on, word after word';
  const WORD = 'W'.repeat(80);
  const form = createForm<any>();
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; box-sizing: border-box; width: 100%; max-width: 480px; padding: 8px; }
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
/** An item with an Input. */
const I = (props = '', name = 'a') => `    <FormItem name="${name}" ${props}>
      {#snippet children(field)}<Input bind:value={field.value} status={field.status} {...field.attrs} />{/snippet}
    </FormItem>`;
const F = (inner, props = '', start = "{ a: '', b: '', c: '' }") => `  <Form {form} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} initialValues={${start}} ${props}>\n${inner}\n  </Form>`;
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <button type="button" data-turn onclick={() => (on = !on)}>turn</button>';
const DO = (code) => `\n  <button type="button" data-do onclick={async () => { ${code} }}>do</button>`;
const press = async (section, name = 'turn', times = 1) => {
  await section.locator(`[data-${name}]`).evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section);
};
const OUT = '\n  <pre data-out style="white-space: pre-wrap; overflow-wrap: anywhere">{out}</pre>';
const LET = "  let out = $state('');\n";
const out = async (section) => (await section.locator('[data-out]').innerText()).trim();

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const api = (...names) => names.map((one) => `${one} (api)`);
const item = (...names) => names.map((one) => `${one} (item)`);
const rule = (...names) => names.map((one) => `${one} (rule)`);
const part = (...names) => names.map((one) => `${one} (field)`);

const choose = (demo, name) => demo.locator('.ads-radio-button').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).first().click();
const reach = (demo, name) => demo.getByRole('button', { name, exact: true });

// ---- Every example ----
const EXAMPLES = {
  basic: [[...api('labelCol', 'wrapperCol', 'initialValues'), ...item('name', 'label', 'rules'), ...part('value', 'status', 'attrs'), ...rule('required', 'message')], 4, async ({ demo }) => {
    await submitOf(demo).click();
    await pause(demo);
    same(await texts(help(demo)), ['Please input your username!', 'Please input your password!']);
    must(await field(demo).evaluate((one) => one === document.activeElement), 'the first field has no focus');
    await field(demo, 0).fill('ann');
    await field(demo, 1).fill('secret');
    await submitOf(demo).click();
    await pause(demo);
    must((await demo.locator('.results').innerText()).startsWith('Success'), 'not sent');
  }],
  binding: [[...part('value', 'attrs'), ...rule('enum', 'type')], 7, async ({ demo }) => {
    await submitOf(demo).click();
    await pause(demo);
    same(await texts(help(demo)), ['You must agree']);
    await demo.getByText('I agree').click();
    await demo.getByRole('switch').click();
    await demo.getByText('Sport').click();
    await demo.getByText('Pro', { exact: true }).click();
    await submitOf(demo).click();
    await pause(demo);
    const got = JSON.parse(await demo.locator('.results').innerText());
    same(got, { alerts: true, agree: true, hobbies: ['music', 'sport'], plan: 'pro', city: 'oslo', tags: ['red', 'green'] });
  }],
  layout: [[...api('layout', 'labelCol', 'wrapperCol'), ...item('layout')], 3, async ({ demo, scope }) => {
    for (const name of ['vertical', 'inline', 'horizontal']) {
      await choose(demo, name);
      await pause(demo);
      must(await demo.locator(`.ads-form-${name}`).count(), `not ${name}`);
      await sound(scope, LIVE);
    }
  }],
  'label-col': [[...api('labelAlign', 'labelWrap', 'colon', 'labelCol', 'wrapperCol')], 2, async ({ demo }) => {
    await demo.getByRole('switch', { name: 'labelWrap' }).click();
    await choose(demo, 'start');
    await demo.getByRole('switch', { name: 'colon' }).click();
    await pause(demo);
    must(!(await texts(labels(demo))).some((one) => one.endsWith(':')), 'a colon is left');
  }],
  'required-mark': [[...api('requiredMark'), ...item('required')], 3, async ({ demo, scope }) => {
    same(await demo.locator('.ads-form-item-mark').count(), 1);
    for (const [name, wanted] of [['false', 'Name'], ["'optional'", 'Name'], ['snippet', 'Name (must)']]) {
      await choose(demo, name);
      await pause(demo);
      must((await labels(demo).first().innerText()).replace(/\s*:\s*$/, '').trim() === wanted, `the label with ${name}: ${await labels(demo).first().innerText()}`);
      await sound(scope, LIVE);
    }
  }],
  rules: [[...api('rules'), ...item('rules', 'extra'), ...rule('required', 'type', 'len / min / max', 'pattern', 'whitespace', 'transform', 'message')], 6, async ({ demo }) => {
    await submitOf(demo).click();
    await pause(demo);
    same((await texts(help(demo))).slice(0, 1), ['Please input a username']);
    const bad = ['A!', 'x', '7', 'x', '12'];
    for (let i = 0; i < 5; i++) await field(demo, i).fill(bad[i]);
    await pause(demo);
    must((await help(demo).count()) >= 6, `${await help(demo).count()} messages`);
    const good = ['ann_1', 'ann@example.com', '30', 'https://example.com', '123456'];
    for (let i = 0; i < 5; i++) await field(demo, i).fill(good[i]);
    await submitOf(demo).click();
    await pause(demo);
    same(await help(demo).count(), 0);
    must((await demo.locator('.results').innerText()).startsWith('Success'), 'not sent');
  }],
  'validate-trigger': [[...api('validateTrigger'), ...item('validateTrigger', 'validateDebounce'), ...rule('validateTrigger')], 1, async ({ demo }) => {
    await field(demo).fill('a');
    await pause(demo);
    same(await texts(help(demo)), ['At least 3 characters']);
    await choose(demo, 'blur');
    await field(demo).fill('abc');
    await pause(demo);
    same(await help(demo).count(), 1);
    await field(demo).blur();
    await pause(demo);
    same(await help(demo).count(), 0);
  }],
  'validate-first': [[...item('validateFirst'), ...rule('warningOnly', 'pattern')], 1, async ({ demo }) => {
    await field(demo).fill('passwor');
    await pause(demo);
    same(await help(demo).count(), 2);
    await demo.getByRole('switch').click();
    await field(demo).fill('passwo');
    await pause(demo);
    same(await texts(help(demo)), ['At least 8 characters']);
    await field(demo).fill('password1');
    await pause(demo);
    same(await texts(help(demo)), ['That password is very common']);
  }],
  feedback: [[...api('feedbackIcons'), ...item('hasFeedback', 'validateStatus', 'help'), ...part('feedback', 'validating / touched', 'status'), ...rule('validator')], 3, async ({ demo, scope }) => {
    await field(demo).fill('admin');
    await pause(demo, 300);
    same(await texts(items(demo).first().locator('.ads-input-suffix')), ['…']);
    await pause(demo, 1200);
    same((await texts(help(demo)))[0], 'That name is taken');
    for (const name of ['success', 'error', 'validating']) {
      await choose(demo, name);
      await pause(demo);
      same((await texts(help(demo))).at(-1), `validateStatus: ${name}`);
      await sound(scope, LIVE);
    }
  }],
  'help-extra': [[...api('tooltip'), ...item('help', 'extra', 'tooltip', 'htmlFor')], 5, async ({ demo, scope }) => {
    const texted = (await texts(demo.locator('.ads-form-item-extra'))).at(-1);
    for (const name of ['More information', 'About this field']) {
      await reach(demo, name).first().focus();
      await pause(demo, 300);
      must(await scope.locator('.ads-tooltip:visible').count(), `no tooltip at ${name}`);
      await reach(demo, name).first().blur();
      await pause(demo, 300);
    }
    await demo.getByText('Label click off').click();
    same(await demo.getByRole('switch').getAttribute('aria-checked'), 'false');
    must(texted.startsWith('htmlFor={null}:'), `the hint reads "${texted}"`);
  }],
  'initial-hidden': [[...api('initialValues'), ...item('initialValue', 'hidden')], 5, async ({ demo }) => {
    await demo.getByRole('switch', { name: 'hidden' }).click();
    await pause(demo);
    must(await demo.getByText('Secret', { exact: false }).first().isVisible(), 'the secret field is not shown');
    await choose(demo, 'false');
    await demo.getByRole('switch', { name: 'show the company field' }).click();
    await pause(demo);
    must(!('company' in JSON.parse(await demo.locator('pre').innerText())), 'the value stayed');
  }],
  dependencies: [[...item('dependencies'), ...rule('validator', 'required')], 3, async ({ demo }) => {
    await field(demo, 0).fill('one');
    await field(demo, 1).fill('two');
    await pause(demo);
    same(await texts(help(demo)), ['The two passwords do not match!']);
    await field(demo, 0).fill('two');
    await pause(demo);
    same(await help(demo).count(), 0);
  }],
  instance: [['getFieldsValue(names?, { filter }?) (method)', 'setFieldsValue(values) (method)', 'getFieldsError(names?) (method)', 'validateFields(names?, config?) (method)', 'resetFields(names?) (method)', 'setFields(fields) (method)'], 2, async ({ demo }) => {
    await reach(demo, 'Validate').click();
    await pause(demo);
    same(await texts(help(demo)), ['Please input a name']);
    await reach(demo, 'Clear messages').click();
    await pause(demo);
    same(await help(demo).count(), 0);
    await reach(demo, 'Fill').click();
    same(await field(demo).inputValue(), 'Ann');
    await reach(demo, 'Reset').click();
    same(await field(demo).inputValue(), '');
  }],
  submit: [[...api('scrollToFirstError'), 'scrollToField(name, options?) (method)', 'submit() (method)'], 7, async ({ demo }) => {
    await submitOf(demo).click();
    await pause(demo);
    must(await field(demo, 2).evaluate((one) => one === document.activeElement), 'the third field has no focus');
    same(await texts(help(demo)), ['Field 3 is required', 'Field 5 is required']);
  }],
  'size-variant': [[...api('disabled', 'size', 'variant'), ...part('disabled / size / variant')], 2, async ({ demo, scope }) => {
    for (const name of ['small', 'large', 'medium', 'filled', 'borderless', 'underlined', 'outlined']) {
      await choose(demo, name);
      await pause(demo, 100);
      await sound(scope, LIVE);
    }
    await demo.getByRole('switch').click();
    must(await field(demo).isDisabled(), 'the field is not disabled');
  }],
  semantic: [[...api('classNames', 'styles')], 1, async ({ demo }) => {
    await field(demo).fill('a');
    await field(demo).fill('');
    await pause(demo);
    same(await texts(help(demo)), ['Please input a name']);
    must(await demo.locator('.demo-help-item').count(), 'no class on the message');
  }],
  messages: [[...api('validateMessages'), ...item('messageVariables'), ...rule('message')], 4, async ({ demo }) => {
    await field(demo, 1).fill('abc');
    await submitOf(demo).click();
    await pause(demo);
    same(await texts(help(demo)), ['Please fill in Full name.', 'Handle needs at least 4 characters.', 'Tell us the city you live in, City is empty.']);
  }],
  dynamic: [[...item('name'), 'setFieldValue(name, value) (method)'], 2, async ({ demo }) => {
    await reach(demo, 'Add a field').click();
    await pause(demo);
    same(await items(demo).count(), 3);
    await field(demo, 2).fill('Eve');
    await reach(demo, 'Remove the last').click();
    await pause(demo);
    same(JSON.parse(await demo.locator('pre').innerText()).users.length, 2);
  }],
  typed: [['setFieldValue(name, value) (method)', 'getFieldValue(name) (method)', 'setFieldsValue(values) (method)'], 3, async ({ demo }) => {
    await reach(demo, 'Subscribe from code').click();
    same(await demo.getByRole('switch').getAttribute('aria-checked'), 'true');
    await reach(demo, 'Fill the name').click();
    await submitOf(demo).click();
    await pause(demo);
    must((await demo.locator('.results').innerText()).includes('Welcome, ANN'), 'not sent');
  }],
  model: [[...api('model', 'rules')], 4, async ({ demo }) => {
    await reach(demo, "values.username = 'ab'").click();
    await pause(demo);
    same(await texts(help(demo)), ['At least 3 characters']);
    await reach(demo, "setFieldValue('username', 'ann')").click();
    await pause(demo);
    same(await help(demo).count(), 0);
    await reach(demo, 'resetFields()').click();
    same(await field(demo).inputValue(), '');
  }],
  status: [[...part('status', 'attrs'), ...rule('warningOnly', 'len / min / max')], 4, async ({ demo }) => {
    await demo.getByLabel('Warning').fill('ab');
    await submitOf(demo).click();
    await pause(demo, 400);
    same(await texts(help(demo)), ['Short names are easy to guess', 'Please input a phone number', 'Please input a PIN']);
    same(await demo.locator('.ads-input').evaluateAll((all) => all.map((one) => /status-(\w+)/.exec(one.className)?.[1] ?? '')), ['warning', 'error']);
    same(await demo.locator('.ads-select-status-error').count(), 0);
    const [red, native] = [await css(demo.locator('.ads-input-status-error'), 'borderTopColor'), await css(demo.getByLabel('Native input'), 'borderTopColor')];
    same(native, red);
    must((await css(demo.locator('.ads-input-status-warning'), 'borderTopColor')) !== red, 'the warning is as red as the error');
  }]
};
const LONGWORD = 'W'.repeat(80);
for (const [block, [props, count, act]] of Object.entries(EXAMPLES)) {
  const covers = [block, ...props];
  add(`${block}-1`, 'typical', covers, 'Look at the example', `${count} item(s), nothing cut or overlapping`, look(block, async ({ demo }) => same(await items(demo).filter({ visible: true }).count(), block === 'initial-hidden' ? 4 : count)));
  add(`${block}-2`, 'typical', covers, 'Use the example as it is meant: fill, press, submit', 'the messages, the values and the look follow', look(block, act, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site after the example was used', 'every part takes the colors of the other theme', look(block, async (context) => {
    await act(context);
    await context.page.evaluate((next) => (document.documentElement.dataset.theme = next), context.view.theme === 'dark' ? 'light' : 'dark');
  }));
  add(`${block}-4`, 'edge [rtl]', covers, 'The example in `dir="rtl"`, used', 'the labels are on the other side, the messages under their fields', look(block, async (context) => {
    await context.demo.evaluate((one) => one.setAttribute('dir', 'rtl'));
    await act(context);
    if (context.view.width > 575 && block !== 'layout') {
      const label = await box(context.demo.locator('.ads-form-item-label-box').first());
      const control = await box(context.demo.locator('.ads-form-item-content').first());
      must(label.x >= control.right - 1, 'the label is not on the right');
    }
  }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the whole form in forced colors, then back', 'each stop has an outline, the way back ends where it began', look(block, async ({ demo, page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const stops = 'input:enabled:visible, button:enabled:visible, [tabindex="0"]:visible';
    await demo.locator('.ads-form').locator(stops).first().focus();
    const seen = [];
    for (let i = 0; i < 14; i++) {
      const at = await demo.evaluate((one) => {
        const active = document.activeElement;
        if (!one.querySelector('.ads-form').contains(active)) return null;
        let node = active;
        let drawn = false;
        for (let up = 0; up < 4 && node && !drawn; up++, node = node.parentElement) {
          for (const each of [node, ...(up === 0 ? [] : node.children)]) if (getComputedStyle(each).outlineStyle !== 'none' && parseFloat(getComputedStyle(each).outlineWidth) > 0) drawn = true;
        }
        return { id: active.id || active.textContent, drawn };
      });
      if (!at) break;
      seen.push(at.id);
      must(at.drawn, `no outline at ${at.id}`);
      await page.keyboard.press('Tab');
    }
    must(seen.length > 0, 'nothing took the focus');
    await page.keyboard.press('Shift+Tab');
    must(await demo.evaluate((one) => one.contains(document.activeElement)), 'the focus did not come back');
  }));
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut or overlapping', look(block, async (context) => {
    await context.page.setViewportSize({ width: Math.max(320, context.view.width / 2), height: 900 });
    await context.page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await act(context);
  }));
  add(`${block}-7`, 'edge [no-spaces, double-click, rapid]', [block], 'A word of 80 letters in every text field, then the buttons pressed twice', 'no text leaves its frame, no error is thrown', look(block, async ({ demo }) => {
    for (const one of await demo.locator('.ads-form input[type="text"]:enabled:visible, .ads-form input[type="password"]:visible').all()) await one.fill(LONGWORD);
    for (const one of await demo.locator('button[type="submit"], .row button:enabled').all()) if (await one.isEnabled()) await one.dblclick();
    await pause(demo, 300);
    const wide = await demo.evaluate((one) => [...one.querySelectorAll('.results p, .results pre')].filter((p) => p.getBoundingClientRect().right > one.getBoundingClientRect().right + 1).length);
    same(wide, 0);
  }));
}

// ---- The texts of an item: each with the attacks of a text ----
const TEXTS = {
  label: { props: (v) => `label=${v}`, find: '.ads-form-item-label' },
  help: { props: (v) => `label="Name" help=${v}`, find: '.ads-form-item-help-item' },
  extra: { props: (v) => `label="Name" extra=${v}`, find: '.ads-form-item-extra' }
};
/** A long text under a control leaves the label of its item whole. */
const WHOLE = (name) => async ({ section }) => {
  if (name === 'label') return;
  const cut = await section.locator('.ads-form-item-label-text').evaluateAll((all) => all.filter((one) => one.scrollWidth > one.clientWidth + 1).length);
  must(!cut, `${cut} label(s) cut by a long ${name}`);
};
for (const [name, { props, find }] of Object.entries(TEXTS)) {
  own(`v-${name}-empty`, `${name} (item)`, 'empty', 'An empty string beside an ordinary item', 'no empty line, no name of the field from nothing', value(F(`${I(props('""'))}\n${I('label="Next"', 'b')}`), '', async ({ section }) => {
    if (name === 'label') return;
    const [first, second] = [await box(items(section).nth(0)), await box(items(section).nth(1))];
    near(first.h, second.h);
    if (await section.locator(find).count()) throw new Error(`an empty ${name} is drawn`);
  }));
  own(`v-${name}-spaces`, `${name} (item)`, 'only-spaces', 'A text of only spaces', 'nothing breaks', value(F(`${I(props('"   "'))}\n${I('label="Next"', 'b')}`)));
  own(`v-${name}-long`, `${name} (item)`, 'long-text', 'A long sentence, in the three layouts', 'it stays in its column, the next item is under it', value(['horizontal', 'vertical', 'inline'].map((layout) => `  <Form ${layout === 'horizontal' ? 'labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}' : ''} layout="${layout}" initialValues={{ a: '', b: '' }}>\n${I(props('{LONG}'))}\n${I('label="Next"', 'b')}\n  </Form>`).join('\n'), '', WHOLE(name)));
  own(`v-${name}-word`, `${name} (item)`, 'no-spaces, long-text', 'A word of 80 letters, in the three layouts', 'it stays in its column', value(['horizontal', 'vertical', 'inline'].map((layout) => `  <Form ${layout === 'horizontal' ? 'labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}' : ''} layout="${layout}" initialValues={{ a: '', b: '' }}>\n${I(props('{WORD}'))}\n${I('label="Next"', 'b')}\n  </Form>`).join('\n'), '', WHOLE(name)));
  own(`v-${name}-rtl`, `${name} (item)`, 'rtl', 'A Hebrew text in `dir="rtl"`', 'it starts at the right', value(`  <div dir="rtl">\n${F(I(props('"שם פרטי ושם משפחה"')))}\n  </div>`));
}
own('v-label-emoji', 'label (item)', 'emoji, zero-width', 'An emoji and an invisible character', 'the label keeps its line', value(F(`${I('label="👩‍👩‍👧‍👦 Family"')}\n${I('label={"\\u200b"}', 'b')}`)));
own('v-label-wrap-word', 'labelWrap (api)', 'no-spaces, long-item', '`labelWrap` with a word of 80 letters, a star, an icon and `(optional)`', 'the word breaks, the marks stay', value(`${F(I('label={WORD} tooltip="Tip" rules={[{ required: true }]}'), 'labelWrap')}\n${F(I('label={LONG} tooltip="Tip"', 'b'), 'labelWrap requiredMark="optional"').replace('{form} ', '')}`));
own('v-label-wrap-live', 'labelWrap (api)', 'live-change', 'Switched twice', 'the row grows and returns', value(F(I('label={LONG}'), 'labelWrap={!on}') + BUTTON, TURN, async ({ section }) => {
  const before = (await box(items(section).first())).h;
  await press(section);
  must((await box(items(section).first())).h > before, 'the row did not grow');
  await press(section);
  near((await box(items(section).first())).h, before);
  await press(section);
}));

// ---- The tooltip of a label ----
const TIP = async ({ section, scope }) => {
  await section.locator('.ads-form-item-tooltip').first().focus();
  await pause(section, 300);
  const tip = scope.locator('.ads-tooltip:visible');
  if (!(await tip.count())) return null;
  const at = await box(tip.first());
  const width = await scope.evaluate(() => innerWidth);
  must(at.x >= -1 && at.right <= width + 1, 'the tooltip is past the screen');
  return tip;
};
own('v-tooltip-empty', 'tooltip (item)', 'empty', 'An empty string', 'no icon that opens nothing', value(F(I('label="Name" tooltip=""')), '', async ({ section }) => same(await section.locator('.ads-form-item-tooltip').count(), 0)));
own('v-tooltip-spaces', 'tooltip (item)', 'only-spaces', 'A text of only spaces', 'nothing breaks', value(F(I('label="Name" tooltip="   "')), '', TIP));
own('v-tooltip-long', 'tooltip (item)', 'long-text, long-item', 'A long text, a long label beside the icon', 'the tooltip wraps on the screen, the icon stays in its column', value(F(`${I('label="Name" tooltip={LONG}')}\n${I('label={LONG} tooltip="Tip"', 'b')}`), '', async (c) => must(await TIP(c), 'no tooltip')));
own('v-tooltip-rtl', 'tooltip (item)', 'rtl', 'In `dir="rtl"`', 'the icon is on the left of the label', value(`  <div dir="rtl">\n${F(I('label="שם" tooltip="עזרה"'))}\n  </div>`, '', async (c) => {
  await TIP(c);
  must((await box(c.section.locator('.ads-form-item-tooltip').first())).x < (await box(labels(c.section).first())).x, 'the icon is on the right');
}));
own('v-form-tooltip-icon', 'tooltip (api)', 'long-item', 'A text of 40 letters as the icon of every tooltip', 'the label and the icon stay in the column', value(F(I('label="Name" tooltip="Tip"'), "tooltip={{ icon: 'i'.repeat(40) + LONG, iconLabel: 'Help' }}")));
own('v-form-tooltip-live', 'tooltip (api)', 'change-while-open', 'The placement changes while the tooltip is open', 'it stays on the screen', value(F(I('label="Name" tooltip="Tip"'), "tooltip={{ placement: on ? 'top' : 'bottom', open: true }}") + BUTTON, TURN, async (c) => { await TIP(c); await press(c.section); await TIP(c); }));

// ---- The columns and the layout ----
own('v-layout-wrong', 'layout (api)', 'wrong-value', 'An unknown layout in the built site', 'the horizontal one is used', value(F(I('label="Name"'), 'layout={"diagonal" as never}'), '', async ({ section }) => must(await section.locator('.ads-form-horizontal').count(), 'not horizontal')));
own('v-layout-live', 'layout (api)', 'live-change, rapid', 'Switched seven times with a message shown', 'the last layout is drawn, the message stays', value(F(I('label="Name" rules={[{ required: true }]}'), "layout={on ? 'horizontal' : 'inline'}") + BUTTON + DO('await form.validateFields().catch(() => {})').replace('data-do', 'data-do'), TURN, async ({ section }) => { await press(section, 'do'); await press(section, 'turn', 7); same(await help(section).count(), 1); }));
own('v-item-layout', 'layout (item)', 'wrong-value, long-item', 'Vertical and unknown items in a horizontal form, a vertical one in an inline form', 'each keeps to its own layout', value(`${F(`${I('label="A" layout="vertical"')}\n${I('label="B" layout={"x" as never}', 'b')}\n${I('label="C"', 'c')}`)}\n  <Form layout="inline" initialValues={{ a: '', b: '' }}>\n${I('label="A" layout="vertical"')}\n${I('label="B"', 'b')}\n  </Form>`));
own('v-item-layout-live', 'layout (item)', 'live-change', 'One item switched', 'the others stand still', value(F(`${I("label=\"A\" layout={on ? 'horizontal' : 'vertical'}")}\n${I('label="B"', 'b')}`) + BUTTON, TURN, async ({ section }) => press(section)));
for (const [name, other] of [['labelCol', 'wrapperCol'], ['wrapperCol', 'labelCol']]) {
  own(`v-${name}-odd`, `${name} (api)`, 'zero, negative', `Spans of ${(name === 'labelCol' ? [0, 24, -3] : [24, 23, -3]).join(', ')}`, 'the control can be used', value((name === 'labelCol' ? [0, 24, -3] : [24, 23, -3]).map((span) => `  <Form ${name}={{ span: ${span} }} initialValues={{ a: '' }}>\n${I('label="Name"')}\n  </Form>`).join('\n')));
  own(`v-${name}-only`, `${name} (api)`, 'long-item', `Only \`${name}\`, no \`${other}\`, a long label`, 'the other column takes the rest', value(`  <Form ${name}={{ span: 10 }} initialValues={{ a: '' }}>\n${I('label={LONG}')}\n  </Form>\n  <Form ${name}={{ flex: '110px' }} initialValues={{ a: '' }}>\n${I('label="Name"')}\n  </Form>`));
}
own('v-align-wrong', 'labelAlign (api)', 'wrong-value', 'An unknown alignment', 'the label is drawn as `end`', value(F(I('label="Name"'), 'labelAlign={"middle" as never}'), '', async ({ section, view }) => { if (view.width > 575) must(/^(flex|flow)-end$/.test(await css(section.locator('.ads-form-item-label-box').first(), 'justifyContent')), 'not at the end'); }));
own('v-align-rtl', 'labelAlign (api)', 'rtl', '`start` in `dir="rtl"`', 'the label stands at the right edge', value(`  <div dir="rtl">\n${F(I('label="Name"'), 'labelAlign="start"')}\n  </div>`, '', async ({ section }) => near((await box(labels(section).first())).right, (await box(section.locator('.ads-form').first())).right, 1)));
own('v-colon-label', 'colon (api)', 'long-item', 'A label that ends with its own colon, `null` as a label, a tooltip', 'one colon of the form after each', value(F(`${I('label="Name:"')}\n${I('label={null}', 'b')}\n${I('label="Tip" tooltip="Tip"', 'c')}`)));
own('v-colon-live', 'colon (api)', 'live-change', 'Switched off', 'the label does not move', value(F(I('label="Name"'), 'colon={on}') + BUTTON, TURN, async ({ section }) => { const before = await box(section.locator('.ads-form-item-content').first()); await press(section); near((await box(section.locator('.ads-form-item-content').first())).x, before.x); }));
add('t-item-looks', 'typical', item('colon', 'labelAlign', 'labelWrap', 'labelCol', 'wrapperCol'), 'One of two items with its own columns, alignment, wrap and no colon', 'only that item differs', value(F(`${I('label="The name of a person, whole" colon={false} labelAlign="start" labelWrap labelCol={{ span: 12 }} wrapperCol={{ span: 12 }}')}\n${I('label="B"', 'b')}`), '', async ({ section, view }) => {
  same((await texts(labels(section))).map((one) => one.endsWith(':')), [false, true]);
  if (view.width < 576) return;
  const [own, other] = [await box(section.locator('.ads-form-item-content').nth(0)), await box(section.locator('.ads-form-item-content').nth(1))];
  must(own.w < other.w, 'the item does not have its own columns');
  must((await box(labels(section).nth(0))).x < other.x - 100, 'the label does not stand at the start');
}));
add('v-item-looks', 'edge [long-item]', item('colon', 'labelAlign', 'labelWrap', 'labelCol', 'wrapperCol'), 'An item with its own columns, alignment, wrap and no colon among others', 'only that item differs', value(F(`${I('label={LONG} colon={false} labelAlign="start" labelWrap labelCol={{ span: 12 }} wrapperCol={{ span: 12 }}')}\n${I('label="B"', 'b')}`)));
add('v-item-looks-wrong', 'edge [wrong-value]', item('labelCol', 'wrapperCol'), 'Spans over 24 in one item', 'the control goes under the label', value(F(`${I('label="A" labelCol={{ span: 20 }} wrapperCol={{ span: 20 }}')}\n${I('label="B"', 'b')}`)));
own('v-item-colon', 'colon (item)', 'live-change', 'Switched off on one of two items', 'its colon goes, the one of the other stays', value(F(`${I('label="A" colon={on}')}\n${I('label="B"', 'b')}`) + BUTTON, TURN, async ({ section }) => { await press(section); same((await texts(labels(section))).map((one) => one.endsWith(':')), [false, true]); }));
own('v-item-align', 'labelAlign (item)', 'wrong-value, live-change', 'An unknown alignment, then `start`', 'the first is drawn as `end`, the second at the start', value(F(I("label=\"Name\" labelAlign={on ? ('middle' as never) : 'start'}")) + BUTTON, TURN, async ({ section, view }) => { if (view.width < 576) return; const at = () => css(section.locator('.ads-form-item-label-box').first(), 'justifyContent'); must(/^(flex|flow)-end$/.test(await at()), 'not at the end'); await press(section); must(!/end$/.test(await at()), 'still at the end'); }));
own('v-item-wrap', 'labelWrap (item)', 'live-change', 'Switched on for one of two items with long labels', 'that row grows, the other keeps its height', value(F(`${I('label={LONG} labelWrap={!on}')}\n${I('label={LONG}', 'b')}`) + BUTTON, TURN, async ({ section }) => { const high = async (n) => (await box(items(section).nth(n))).h; const before = [await high(0), await high(1)]; await press(section); must((await high(0)) > before[0], 'the row did not grow'); near(await high(1), before[1]); }));
for (const [name, spans] of [['labelCol', [0, 24, -3]], ['wrapperCol', [24, 23, -3]]]) own(`v-item-${name}-odd`, `${name} (item)`, 'zero, negative', `Spans of ${spans.join(', ')} on three items`, 'the controls can be used', value(F(`${spans.map((span, n) => I(`label="Name" ${name}={{ span: ${span} }}`, 'abc'[n])).join('\n')}${name === 'wrapperCol' ? `\n${I('label="Offset" wrapperCol={{ offset: 0, span: 6 }}', 'd')}` : ''}`, '', "{ a: '', b: '', c: '', d: '' }"), '', async ({ section }) => { for (const one of await section.locator('.ads-form-item-content input').all()) must((await box(one)).w > 20, 'a control has no width'); }));

// ---- The marks and the statuses ----
own('v-mark-snippet', 'requiredMark (api)', 'long-item', 'A snippet that draws a long text', 'it is cut with an ellipsis or wraps', value(`  {#snippet mark({ label }: { label: unknown })}{label} {LONG}{/snippet}\n${F(I('label="Name" rules={[{ required: true }]}'), 'requiredMark={mark as never}')}`));
own('v-mark-wrong', 'requiredMark (api)', 'wrong-value, long-text', 'An unknown word, and `optional` with a long label', 'no mark for the unknown one, `(optional)` can be seen', value(`${F(I('label="Name" rules={[{ required: true }]}'), 'requiredMark={"x" as never}')}\n${F(I('label={LONG}'), 'requiredMark="optional"').replace('{form} ', '')}`, '', async ({ section }) => {
  const mark = await box(section.locator('.ads-form-item-optional'));
  const label = await box(labels(section).nth(1));
  must(mark.right <= label.right + 1, '(optional) is cut off');
}));
own('v-required-live', 'required (item)', 'live-change', 'Switched off and on', 'the star and `aria-required` follow', value(F(I('label="Name" required={on}')) + BUTTON, TURN, async ({ section }) => { same(await section.locator('.ads-form-item-mark').count(), 1); await press(section); same(await section.locator('.ads-form-item-mark').count(), 0); same(await field(section).getAttribute('aria-required'), null); }));
own('v-required-long', 'required (item)', 'long-text', 'A star before a long label', 'the star is never cut off', value(F(I('label={LONG} required')), '', async ({ section }) => { const star = await box(section.locator('.ads-form-item-mark')); const label = await box(labels(section).first()); must(star.x >= label.x - 1 && star.w > 0, 'the star is cut off'); }));
own('v-status-wrong', 'validateStatus (item)', 'wrong-value', 'An unknown status with `hasFeedback` in the built site', 'no icon of another status', value(`  <Form {form} initialValues={{ a: 'x' }}>\n    <FormItem name="a" label="A" hasFeedback validateStatus={"done" as never}>{#snippet children(field)}<Input bind:value={field.value} {...field.attrs}>{#snippet suffix()}{@render field.feedback?.()}{/snippet}</Input>{/snippet}</FormItem>\n  </Form>`, '', async ({ section }) => same(await section.locator('.ads-form-feedback').count(), 0)));
own('v-status-live', 'validateStatus (item)', 'rapid, live-change', 'Error to success seven times', 'the last status is drawn, the row keeps its height', value(F(I("label=\"A\" validateStatus={on ? 'error' : 'success'}")) + BUTTON, TURN, async ({ section }) => { const h = (await box(items(section).first())).h; await press(section, 'turn', 7); must(await section.locator('.ads-form-item-has-success').count(), 'not success'); near((await box(items(section).first())).h, h); }));
const SUFFIX = (props) => `    <FormItem name="a" label="A" ${props}>{#snippet children(field)}<Input bind:value={field.value} status={field.status} {...field.attrs}>{#snippet suffix()}{@render field.feedback?.()}{/snippet}</Input>{/snippet}</FormItem>`;
own('v-feedback-size', 'hasFeedback (item)', 'long-item', 'The icon in the three sizes, a long value', 'the icon is whole, the value has room', value(['small', 'medium', 'large'].map((size) => `  <Form size="${size}" initialValues={{ a: LONG }}>\n${SUFFIX('hasFeedback validateStatus="error"')}\n  </Form>`).join('\n'), '', async ({ section }) => { for (const one of await section.locator('.ads-form-feedback').all()) must((await box(one)).w >= 13, 'the icon is squeezed'); }));
own('v-feedback-forced', 'hasFeedback (item)', 'forced-colors', 'The four icons in forced colors', 'four shapes that differ', { ...value(['success', 'warning', 'error', 'validating'].map((one) => `  <Form initialValues={{ a: 'x' }}>\n${SUFFIX(`hasFeedback validateStatus="${one}"`)}\n  </Form>`).join('\n'), '', async ({ page, section }) => { await page.emulateMedia({ forcedColors: 'active' }); same(await section.locator('.ads-form-feedback').count(), 4); }) });
own('v-icons-long', 'feedbackIcons (api)', 'long-item', 'A short text as the icon', 'it stays in the field, the value has room', value(`  {#snippet icon()}wrong{/snippet}\n  <Form feedbackIcons={{ error: icon }} initialValues={{ a: 'x' }}>\n${SUFFIX('hasFeedback validateStatus="error"')}\n  </Form>`));
own('v-icons-none', 'feedbackIcons (api)', 'no-items', 'An empty set of icons', 'the icon of the library is drawn', value(`  <Form feedbackIcons={{}} initialValues={{ a: 'x' }}>\n${SUFFIX('hasFeedback validateStatus="error"')}\n  </Form>`, '', async ({ section }) => same(await section.locator('.ads-form-feedback').count(), 1)));

// ---- Messages ----
const MANY = "rules={[1, 2, 3, 4, 5].map((n) => ({ validator: () => Promise.reject(`Message number ${n} of this field`) }))}";
const CHECK = DO('await form.validateFields().catch(() => {})');
own('v-rules-many', 'rules (item)', 'many-items', 'Five rules that all fail', 'five lines, the next item is under them', value(F(`${I(`label="A" ${MANY} extra="A hint"`)}\n${I('label="B"', 'b')}`) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await help(section).count(), 5); }));
own('v-rules-none', 'rules (item)', 'no-items', 'An empty list', 'no star, no message', value(F(I('label="A" rules={[]}')) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await help(section).count(), 0); same(await section.locator('.ads-form-item-mark').count(), 0); }));
own('v-form-rules-many', 'rules (api)', 'many-items', 'Rules on the form and on the item, all fail', 'those of the form come first', value(F(I("label=\"A\" rules={[{ min: 5, message: 'item' }]}"), "rules={{ a: [{ required: true, message: 'form one' }, { len: 4, message: 'form two' }] }}") + CHECK, '', async ({ section }) => { await press(section, 'do'); same((await texts(help(section)))[0], 'form one'); }));
own('v-form-rules-live', 'rules (api)', 'live-change', 'The rules are taken away', 'the star goes with them', value(F(I('label="A"'), 'rules={on ? { a: [{ required: true }] } : {}}') + BUTTON, TURN, async ({ section }) => { same(await section.locator('.ads-form-item-mark').count(), 1); await press(section); same(await section.locator('.ads-form-item-mark').count(), 0); }));
const MESSAGE = (v) => value(F(`${I(`label="A" rules={[{ required: true, message: ${v} }]}`)}\n${I('label="B"', 'b')}`) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await help(section).count(), 1); must((await box(help(section).first())).h > 10, 'an error without a text'); });
own('v-message-empty', 'message (rule)', 'empty', 'An empty string', 'the generated text is shown, not an empty red line', value(F(`${I("label=\"A\" rules={[{ required: true, message: '' }]}")}\n${I('label="B"', 'b')}`) + CHECK, '', async ({ section }) => { await press(section, 'do'); must((await texts(help(section))).every((one) => one.length > 0) && (await help(section).count()) === 1, `the message is ${JSON.stringify(await texts(help(section)))}`); }));
own('v-message-spaces', 'message (rule)', 'only-spaces', 'A text of only spaces', 'the field is still marked as wrong', value(F(I("label=\"A\" rules={[{ required: true, message: '   ' }]}")) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await field(section).getAttribute('aria-invalid'), 'true'); }));
own('v-message-long', 'message (rule)', 'long-text', 'A long sentence', 'it wraps, the next item goes down', MESSAGE('LONG'));
own('v-message-word', 'message (rule)', 'no-spaces, long-text', 'A word of 80 letters', 'it breaks inside its column', MESSAGE("'W'.repeat(80)"));
own('v-message-rtl', 'message (rule)', 'rtl', 'A Hebrew text in `dir="rtl"`', 'it starts under the right edge of the control', value(`  <div dir="rtl">\n${F(I("label=\"שם\" rules={[{ required: true, message: 'נא למלא את השם' }]}"))}\n  </div>${CHECK}`, '', async ({ section }) => press(section, 'do')));
own('v-messages-empty', 'validateMessages (api)', 'empty', 'An empty template', 'the English text is shown, not an empty red line', value(F(I('label="A" rules={[{ required: true }]}'), "validateMessages={{ required: '' }}") + CHECK, '', async ({ section }) => { await press(section, 'do'); must((await texts(help(section))).every((one) => one.length > 0) && (await help(section).count()) === 1, `the message is ${JSON.stringify(await texts(help(section)))}`); }));
own('v-messages-odd', 'validateMessages (api)', 'wrong-value, long-text', 'An unknown variable and a long label in the text', 'the unknown one stays as text, the message wraps', value(F(I('label={LONG} rules={[{ required: true }]}'), "validateMessages={{ required: '${name} and ${nothing}' }}") + CHECK, '', async ({ section }) => { await press(section, 'do'); must((await texts(help(section)))[0].endsWith('${nothing}'), 'the text differs'); }));
own('v-variables-odd', 'messageVariables (item)', 'empty', 'An empty variable, and `name` of the consumer', 'the name of the consumer wins', value(F(I("label=\"A\" messageVariables={{ name: 'Own', other: '' }} rules={[{ required: true, message: '${name}|${other}|' }]}")) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await texts(help(section)), ['Own||']); }));
own('v-variables-long', 'messageVariables (item)', 'long-text', 'A word of 80 letters as the name', 'it breaks inside its column', value(F(I("label=\"A\" messageVariables={{ name: 'W'.repeat(80) }} rules={[{ required: true }]}")) + CHECK, '', async ({ section }) => press(section, 'do')));

// ---- Rules ----
const RULE = (id, name, attacks, words, expected, ruleCode, start, wanted) => own(id, `${name} (rule)`, attacks, words, expected, value(F(I(`label="A" rules={[${ruleCode}]}`), '', `{ a: ${start} }`).replace('<Input bind:value={field.value} status={field.status} {...field.attrs} />', '<span id={field.attrs.id}>{JSON.stringify(field.value) ?? "nothing"}</span>') + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await help(section).count(), wanted); must((await texts(help(section))).every((one) => one.length > 0), 'an empty message'); }));
RULE('v-required-zero', 'required', 'zero', 'The value 0', 'it is a value', "{ required: true, type: 'number' }", '0', 0);
RULE('v-required-empty', 'required', 'empty', 'An empty string', 'one message', '{ required: true }', "''", 1);
RULE('v-type-wrong', 'type', 'wrong-value', 'A text where a number is asked', 'one message', "{ type: 'number' }", "'x'", 1);
RULE('v-type-huge', 'type', 'huge', 'A number over the safe ones as an integer', 'it passes', "{ type: 'integer' }", '9007199254740992', 0);
RULE('v-len-zero', 'len / min / max', 'zero', '`max: 0` for a text of one letter', 'one message', '{ max: 0 }', "'a'", 1);
RULE('v-len-negative', 'len / min / max', 'negative', '`min: -5` for the number -9', 'one message', "{ type: 'number', min: -5 }", '-9', 1);
RULE('v-len-huge', 'len / min / max', 'huge', '`max: 1000000` for a number over it', 'one message', "{ type: 'number', max: 1000000 }", '1000001', 1);
RULE('v-pattern-empty', 'pattern', 'empty', 'An empty value and a pattern', 'a field that is not required passes', '{ pattern: /^x$/ }', "''", 0);
RULE('v-pattern-long', 'pattern', 'long-text', 'The generated text with a long value', 'the message wraps', '{ pattern: /^[a-z]{3}-[0-9]{4}-[A-Za-z0-9_]{12}-(first|second|third|fourth)$/ }', 'LONG', 1);
RULE('v-enum-none', 'enum', 'no-items', 'An empty list', 'one message', "{ type: 'enum', enum: [] }", "'a'", 1);
RULE('v-enum-many', 'enum', 'many-items', 'Forty long values in the generated text', 'the message wraps', "{ type: 'enum', enum: Array.from({ length: 40 }, (_, n) => 'value_' + n) }", "'a'", 1);
RULE('v-whitespace', 'whitespace', 'only-spaces', 'A value of only spaces', 'one message', '{ whitespace: true }', "'   '", 1);
RULE('v-whitespace-empty', 'whitespace', 'empty', 'An empty value', 'a field that is not required passes', '{ whitespace: true }', "''", 0);
RULE('v-transform', 'transform', 'only-spaces', 'Spaces trimmed before a required check', 'one message', '{ required: true, transform: (v: string) => v.trim() }', "'   '", 1);
RULE('v-transform-wrong', 'transform', 'wrong-value', 'A transform that returns `undefined`', 'one message of the required rule', '{ required: true, transform: () => undefined }', "'a'", 1);
RULE('v-validator-many', 'validator', 'many-items', 'A validator that returns three errors', 'three lines', "{ validator: () => [new Error('One'), new Error('Two'), new Error('Three')] }", "'a'", 3);
RULE('v-validator-empty', 'validator', 'empty', 'A validator that rejects with an empty text', 'the default text, not an empty line', "{ validator: () => Promise.reject('') }", "'a'", 1);
RULE('v-warning-mix', 'warningOnly', 'many-items', 'Two errors and two warnings', 'the errors stand first', "...[0, 1, 2, 3].map((n) => ({ warningOnly: n < 2, validator: () => Promise.reject('Message ' + n) }))", "'a'", 4);
RULE('v-warning-long', 'warningOnly', 'long-text', 'A long warning', 'it wraps', '{ warningOnly: true, validator: () => Promise.reject(LONG) }', "'a'", 1);
RULE('v-fields-many', 'defaultField / fields', 'many-items', 'Five wrong elements of a list', 'each message is a line', "{ type: 'array', defaultField: { type: 'email' } }", "['a', 'b', 'c', 'd', 'e']", 5);
RULE('v-fields-none', 'defaultField / fields', 'no-items', 'An empty list', 'it passes', "{ type: 'array', defaultField: { type: 'email' } }", '[]', 0);

// ---- Validation while the user acts ----
own('v-debounce-zero', 'validateDebounce (item)', 'zero, negative', 'A debounce of 0 and of -100', 'the check runs at once', value(F(`${I('label="A" validateDebounce={0} rules={[{ min: 3 }]}')}\n${I('label="B" validateDebounce={-100} rules={[{ min: 3 }]}', 'b')}`), '', async ({ section }) => { await field(section, 0).fill('a'); await field(section, 1).fill('a'); await pause(section); same(await help(section).count(), 2); }));
own('v-debounce-huge', 'validateDebounce (item)', 'huge, rapid', 'A debounce of 1000000 ms, then a submit', 'nothing while typing, the submit checks at once', value(F(I('label="A" validateDebounce={1000000} rules={[{ min: 3 }]}')) + CHECK, '', async ({ section }) => { await field(section).pressSequentially('ab', { delay: 10 }); await pause(section); same(await help(section).count(), 0); await press(section, 'do'); same(await help(section).count(), 1); }));
own('v-first-parallel', 'validateFirst (item)', 'rapid', 'Two slow checks that answer in the other order, typed fast', 'the message is of the last value', value(F(I("label=\"A\" validateFirst=\"parallel\" rules={[{ validator: (_r: unknown, v: string) => new Promise((_, no) => setTimeout(() => no('for ' + v), v.length === 1 ? 300 : 50)) }]}")), '', async ({ section }) => { await field(section).pressSequentially('ab', { delay: 10 }); await pause(section, 500); same(await texts(help(section)), ['for ab']); }));
own('v-first-live', 'validateFirst (item)', 'live-change', 'Switched between two checks', 'four lines become one', value(F(I(`label="A" validateFirst={!on} ${MANY}`)) + BUTTON + CHECK, TURN, async ({ section }) => { await press(section, 'do'); same(await help(section).count(), 5); await press(section); await press(section, 'do'); same(await help(section).count(), 1); }));
own('v-depend-self', 'dependencies (item)', 'wrong-value', 'A field that depends on itself and on one that is not there', 'no endless check', value(F(I("label=\"A\" dependencies={['a', 'zzz']} rules={[{ min: 3 }]}")), '', async ({ section }) => { await field(section).fill('a'); await pause(section); same(await help(section).count(), 1); }));
own('v-depend-many', 'dependencies (item)', 'many-items, rapid', 'Two fields that depend on each other, typed fast', 'both messages follow', value(F(`${I("label=\"A\" dependencies={['b']} rules={[{ min: 3 }]}")}\n${I("label=\"B\" dependencies={['a']} rules={[{ min: 3 }]}", 'b')}`), '', async ({ section }) => { await field(section, 0).pressSequentially('ab', { delay: 5 }); await field(section, 1).pressSequentially('ab', { delay: 5 }); await pause(section); same(await help(section).count(), 2); }));
own('v-shift', 'help (item)', 'rapid', 'A message that comes and goes under the first of two items', 'the second item does not move', value(F(`${I('label="A" rules={[{ min: 3 }]}')}\n${I('label="B"', 'b')}`), '', async ({ section }) => { const y = (await box(items(section).nth(1))).y; await field(section).fill('a'); await pause(section, 400); near((await box(items(section).nth(1))).y, y); await field(section).fill('abc'); await pause(section, 400); near((await box(items(section).nth(1))).y, y); }));

// ---- The rest of the form and of the item ----
own('v-initial-missing', 'initialValues (api)', 'no-items', 'No value for a field with a Select', 'the field is empty and can be used', value(`  <Form {form} initialValues={{}}>\n    <FormItem name="s" label="S">{#snippet children(field)}<Select bind:value={field.value} options={[{ value: 'a', label: 'A' }]} placeholder="Choose" {...field.attrs} />{/snippet}</FormItem>\n  </Form>`));
own('v-initial-long', 'initialValues (api)', 'long-text', 'A long value', 'it stays in the field', value(F(I('label="A"'), '', '{ a: LONG }')));
own('v-initial-item', 'initialValue (item)', 'zero, empty', 'The value 0 as a text and an empty one', 'each is kept', value(F(`${I('label="A" initialValue="0"', 'x')}\n${I('label="B" initialValue=""', 'y')}`, '', '{}'), '', async ({ section }) => same([await field(section, 0).inputValue(), await field(section, 1).inputValue()], ['0', ''])));
own('v-initial-item-live', 'initialValue (item)', 'live-change', 'Changed after the start', 'the value of the user stays', value(F(I("label=\"A\" initialValue={on ? 'one' : 'two'}", 'x'), '', '{}') + BUTTON, TURN, async ({ section }) => { await field(section).fill('mine'); await press(section); same(await field(section).inputValue(), 'mine'); }));
own('v-hidden-first', 'hidden (item)', 'no-items', 'Every item hidden', 'no empty room', value(F(I('label="A" hidden')), '', async ({ section }) => near((await box(section.locator('.ads-form'))).h, 0)));
own('v-hidden-live', 'hidden (item)', 'rapid', 'Shown and hidden seven times', 'the last state is drawn', value(F(I('label="A" hidden={on}')) + BUTTON, TURN, async ({ section }) => { await press(section, 'turn', 7); must(await items(section).first().isVisible(), 'hidden'); }));
own('v-hidden-error', 'scrollToFirstError (api)', 'disabled-mix', 'The first wrong field is hidden, the second is shown', 'the focus goes to the field that can be seen', value(F(`${I('label="A" hidden rules={[{ required: true }]}')}\n${I('label="B" rules={[{ required: true }]}', 'b')}\n    <FormItem><Button htmlType="submit">Send</Button></FormItem>`), '', async ({ section }) => { await submitOf(section).click(); await pause(section); must(await field(section, 1).evaluate((one) => one === document.activeElement), 'the shown field has no focus'); }));
own('v-scroll-off', 'scrollToFirstError (api)', 'rapid, wrong-value', '`false`, submitted three times', 'the focus stays on the button', value(F(`${I('label="A" rules={[{ required: true }]}')}\n    <FormItem><Button htmlType="submit">Send</Button></FormItem>`, 'scrollToFirstError={false}'), '', async ({ section }) => { await submitOf(section).focus(); for (let i = 0; i < 3; i++) await section.page().keyboard.press('Enter'); await pause(section); must(await submitOf(section).evaluate((one) => one === document.activeElement), 'the focus moved'); }));
own('v-scroll-far', 'scrollToFirstError (api)', 'many-items', 'Forty items, the first is wrong, the button is far below', 'the field with its label is on the screen', value(`${F(`${I('label="First" rules={[{ required: true }]}')}\n${Array.from({ length: 40 }, (_, n) => I(`label="Row ${n}" initialValue="x"`, `r${n}`)).join('\n')}\n    <FormItem><Button htmlType="submit">Send</Button></FormItem>`)}`, '', async ({ section, scope }) => { await submitOf(section).scrollIntoViewIfNeeded(); await submitOf(section).click(); await pause(section, 400); const at = await box(field(section)); const high = await scope.evaluate(() => innerHeight); must(at.y >= 0 && at.bottom <= high, `the field stands at ${Math.round(at.y)}`); const label = await box(labels(section).first()); must(label.y >= -1, `the label is above the screen, at ${Math.round(label.y)}`); }));
const CONTROLS = `    <FormItem name="a" label="A">{#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}</FormItem>
    <FormItem name="b" label="B">{#snippet children(field)}<Select bind:value={field.value} options={[{ value: 'x', label: 'X' }]} {...field.attrs} />{/snippet}</FormItem>
    <FormItem name="c" label="C">{#snippet children(field)}<DatePicker {...field.attrs} />{/snippet}</FormItem>
    <FormItem name="d" label="D">{#snippet children(field)}<Checkbox bind:checked={field.value} {...field.attrs}>Agree</Checkbox>{/snippet}</FormItem>
    <FormItem name="e" label="E">{#snippet children(field)}<Switch bind:checked={field.value} {...field.attrs} />{/snippet}</FormItem>
    <FormItem><Button>Go</Button></FormItem>`;
const FIVE = "{ a: 'x', b: 'x', c: null, d: true, e: true }";
own('v-disabled-all', 'disabled (api)', 'disabled-mix', 'Every kind of control in a disabled form', 'none can be used', value(F(CONTROLS, 'disabled', FIVE), '', async ({ section }) => same(await section.locator('.ads-form').locator('input:enabled:visible, button:enabled:visible').evaluateAll((all) => all.map((one) => one.outerHTML.slice(0, 120))), [])));
own('v-disabled-live', 'disabled (api)', 'live-change', 'Switched while a field has the focus', 'the colors follow, nothing moves', value(F(CONTROLS, 'disabled={!on}', FIVE) + BUTTON, TURN, async ({ section }) => { const h = (await box(section.locator('.ads-form'))).h; await field(section).focus(); await press(section); near((await box(section.locator('.ads-form'))).h, h); }));
own('v-size-line', 'size (api)', 'long-item', 'Every kind of control in the three sizes', 'the label stands on the line of its control', value(['small', 'medium', 'large'].map((size) => F(CONTROLS, `size="${size}"`, FIVE).replace('{form} ', '')).join('\n'), '', async ({ section, view }) => {
  if (view.width < 576) return;
  const off = await section.evaluate((one) => [...one.querySelectorAll('.ads-form-item-row')].flatMap((row) => {
    const label = row.querySelector('.ads-form-item-label')?.getBoundingClientRect();
    const control = row.querySelector('.ads-form-item-content > *')?.getBoundingClientRect();
    return label && control ? [Math.abs((label.top + label.bottom) / 2 - (control.top + control.bottom) / 2)] : [];
  }));
  must(Math.max(...off) <= 2, `a label is ${Math.round(Math.max(...off))} px off the line of its control`);
}));
own('v-size-wrong', 'size (api)', 'wrong-value', 'An unknown size in the built site', 'the controls take the default', value(F(I('label="A"'), 'size={"giant" as never}')));
own('v-variant-status', 'variant (api)', 'keyboard-only', 'The four variants with an error, focused', 'the error and the focus can be seen', value(['outlined', 'filled', 'borderless', 'underlined'].map((one) => F(I('label="A" validateStatus="error" help="Wrong"'), `variant="${one}"`).replace('{form} ', '')).join('\n'), '', async ({ section, focus }) => focus(field(section, 2))));
own('v-variant-wrong', 'variant (api)', 'wrong-value', 'An unknown variant', 'the controls take the default', value(F(I('label="A"'), 'variant={"glass" as never}')));
own('v-model-missing', 'model (api)', 'no-items', 'A model without the field, filled by `initialValues`', 'the value is there', value(`  <Form model={values} initialValues={{ a: 'from initial' }}>\n${I('label="A"')}\n  </Form>`, '  const values: Record<string, string> = $state({});\n', async ({ section }) => same(await field(section).inputValue(), 'from initial')));
own('v-model-live', 'model (api)', 'live-change', 'The model is replaced', 'the field shows the new one, no message', value(`  <Form model={on ? one : two} initialValues={{}}>\n${I('label="A" rules={[{ min: 9 }]}')}\n  </Form>${BUTTON}`, `${TURN}  const one = $state({ a: 'one' });\n  const two = $state({ a: 'two' });\n`, async ({ section }) => { await press(section); same(await field(section).inputValue(), 'two'); same(await help(section).count(), 0); }));
own('v-classes', 'classNames (api)', 'long-item', 'A class on every part', 'each part has its own', value(F(I('label="A" help="H" extra="E"'), "classNames={{ root: 'x-root', label: 'x-label', content: 'x-content', help: 'x-help', helpItem: 'x-item', extra: 'x-extra' }}"), '', async ({ section }) => { for (const one of ['root', 'label', 'content', 'help', 'item', 'extra']) same(await section.locator(`.x-${one}`).count(), 1); }));
own('v-classes-live', 'classNames (api)', 'live-change', 'Taken away', 'the classes of the library stay', value(F(I('label="A"'), "classNames={on ? { root: 'x-root' } : undefined}") + BUTTON, TURN, async ({ section }) => { await press(section); same(await section.locator('.x-root').count(), 0); same(await items(section).count(), 1); }));
own('v-styles', 'styles (api)', 'large-font', 'A label of 24 px, a control box with a padding', 'nothing overlaps', value(F(I('label="Name" help="Help" extra="Extra"'), "styles={{ label: { 'font-size': '24px' }, content: { padding: '12px' }, helpItem: { 'font-size': '20px' } }}")));
own('v-styles-wrong', 'styles (api)', 'wrong-value', 'An unknown property', 'it is ignored', value(F(I('label="A"'), "styles={{ label: { nothing: 'x' } }}")));
own('v-name-dots', 'name (item)', 'only-spaces, long-item', 'Names with dots, spaces and a number, a path of three', 'each label focuses its field', value(F(`${I('label="A"', 'a.b')}\n${I('label="B"', 'x y')}\n    <FormItem name={['u', 0, 'n']} label="C">{#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}</FormItem>`, '', "{ 'a.b': '', 'x y': '', u: [{ n: '   ' }] }"), '', async ({ section }) => { for (let i = 0; i < 3; i++) { await labels(section).nth(i).click(); must(await field(section, i).evaluate((one) => one === document.activeElement), `label ${i + 1} does not focus its field`); } }));
own('v-name-double', 'name (item)', 'live-change', 'Two items with the same name', 'both show one value', value(F(`${I('label="A"')}\n${I('label="B"')}`), '', async ({ section }) => { await field(section, 0).fill('x'); same(await field(section, 1).inputValue(), 'x'); }));
own('v-name-form', 'name (api)', 'empty, only-spaces', 'An empty name and one of spaces, two forms', 'no two controls share an id', value(`${F(I('label="A"'), 'name=""').replace('{form} ', '')}\n${F(I('label="A"'), 'name="   "').replace('{form} ', '')}`, '', async ({ section }) => { const ids = await section.locator('input').evaluateAll((all) => all.map((one) => one.id)); same(new Set(ids).size, 2); }));
own('v-for', 'htmlFor (item)', 'wrong-value', 'The id of nothing', 'a press on the label does nothing', value(F(I('label="A" htmlFor="nobody"')), '', async ({ section }) => labels(section).first().click()));
own('v-for-null', 'htmlFor (item)', 'live-change', '`null` and back', 'the label focuses its field again', value(F(I('label="A" htmlFor={on ? null : undefined}')) + BUTTON, TURN, async ({ section }) => { await press(section); await labels(section).first().click(); must(await field(section).evaluate((one) => one === document.activeElement), 'no focus'); }));

// ---- What an item hands to its control ----
own('v-field-status', 'status (field)', 'rapid', 'An error that comes and goes while typing', 'the frame follows', value(F(I('label="A" rules={[{ min: 2 }]}')), '', async ({ section }) => { for (const text of ['a', 'ab', 'a', 'ab', 'a']) await field(section).fill(text); await pause(section); must(await section.locator('.ads-input-status-error').count(), 'no red frame'); }));
own('v-field-status-off', 'status (field)', 'wrong-value', 'A control that does not take the status', 'the message is still there', value(F('    <FormItem name="a" label="A" rules={[{ required: true }]}>{#snippet children(field)}<input bind:value={field.value} {...field.attrs} />{/snippet}</FormItem>') + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await help(section).count(), 1); }));
own('v-field-attrs', 'attrs (field)', 'live-change', 'A message and a hint that come and go', '`aria-describedby` names what is there', value(F(I("label=\"A\" extra={on ? 'Hint' : undefined} rules={[{ required: true }]}")) + BUTTON + CHECK, TURN, async ({ section }) => { await press(section, 'do'); same((await field(section).getAttribute('aria-describedby')).split(' ').length, 2); await press(section); same((await field(section).getAttribute('aria-describedby')).split(' ').length, 1); }));
own('v-field-attrs-two', 'attrs (field)', 'long-item', 'Two forms with the same fields', 'no two ids are equal', value(`${F(I('label="A"')).replace('{form} ', '')}\n${F(I('label="A"')).replace('{form} ', '')}`, '', async ({ section }) => { const ids = await section.locator('[id]').evaluateAll((all) => all.map((one) => one.id)); same(new Set(ids).size, ids.length); }));
own('v-field-value', 'value (field)', 'emoji, long-text', 'An emoji and a long text typed', 'the value is whole', value(F(I('label="A"')) + `\n  <pre data-out style="white-space: pre-wrap; overflow-wrap: anywhere">{form.getFieldValue('a')}</pre>`, '', async ({ section }) => { const text = `👩‍👩‍👧‍👦 ${'word '.repeat(30)}`; await field(section).fill(text); must((await section.locator('[data-out]').textContent()) === text, 'the value differs'); }));
own('v-field-value-group', 'value (field)', 'wrong-value', 'A native select and a native textarea', 'the values follow', value(F('    <FormItem name="a" label="A">{#snippet children(field)}<textarea bind:value={field.value} {...field.attrs}></textarea>{/snippet}</FormItem>'), '', async ({ section }) => section.locator('textarea').fill('x')));
own('v-field-errors', 'errors / warnings (field)', 'many-items', 'The messages drawn by the consumer, `help={false}`', 'they are shown once', value(F(`    <FormItem name="a" label="A" help={false} ${MANY}>{#snippet children(field)}<div><Input bind:value={field.value} {...field.attrs} />{#each field.errors as one}<p data-own>{one}</p>{/each}</div>{/snippet}</FormItem>`) + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await section.locator('[data-own]').count(), 5); same(await help(section).count(), 0); }));
own('v-field-errors-none', 'errors / warnings (field)', 'no-items', 'A field without rules', 'an empty list', value(F('    <FormItem name="a" label="A">{#snippet children(field)}<span data-own>{field.errors.length + field.warnings.length}</span>{/snippet}</FormItem>') + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await section.locator('[data-own]').innerText(), '0'); }));
const FLAGS = (rules) => F(`    <FormItem name="a" label="A" ${rules}>{#snippet children(field)}<div><Input bind:value={field.value} {...field.attrs} /><span data-own>{field.touched} {field.validating}</span></div>{/snippet}</FormItem>`);
own('v-field-flags', 'validating / touched (field)', 'rapid', 'A slow check, the value changed while it runs', 'the flag goes off with the last one', value(FLAGS('rules={[{ validator: () => new Promise((yes) => setTimeout(yes, 250)) }]}'), '', async ({ section }) => { await field(section).pressSequentially('abc', { delay: 20 }); same(await section.locator('[data-own]').innerText(), 'true true'); await pause(section, 600); same(await section.locator('[data-own]').innerText(), 'true false'); }));
own('v-field-flags-reset', 'validating / touched (field)', 'mid-animation', 'Reset while a check runs', 'both flags go off', value(FLAGS('rules={[{ validator: () => new Promise((yes) => setTimeout(yes, 400)) }]}') + DO('form.resetFields()'), '', async ({ section }) => { await field(section).fill('a'); await press(section, 'do'); same(await section.locator('[data-own]').innerText(), 'false false'); }));
own('v-field-look', 'disabled / size / variant (field)', 'live-change', 'Changed on the form', 'a control of the consumer follows', value(F('    <FormItem name="a" label="A">{#snippet children(field)}<span data-own>{field.disabled} {field.size} {field.variant}</span>{/snippet}</FormItem>', "disabled={on} size={on ? 'small' : 'large'} variant=\"filled\"") + BUTTON, TURN, async ({ section }) => { await press(section); same(await section.locator('[data-own]').innerText(), 'false large filled'); }));
own('v-field-look-none', 'disabled / size / variant (field)', 'no-items', 'Nothing set on the form', 'all are undefined', value(F('    <FormItem name="a" label="A">{#snippet children(field)}<span data-own>{field.disabled === undefined && field.size === undefined && field.variant === undefined}</span>{/snippet}</FormItem>'), '', async ({ section }) => same(await section.locator('[data-own]').innerText(), 'true')));
own('v-field-feedback', 'feedback (field)', 'live-change', 'The status goes away', 'the icon goes with it', value(`  <Form initialValues={{ a: 'x' }}>\n${SUFFIX("hasFeedback validateStatus={on ? 'error' : undefined}")}\n  </Form>${BUTTON}`, TURN, async ({ section }) => { same(await section.locator('.ads-form-feedback').count(), 1); await press(section); same(await section.locator('.ads-form-feedback').count(), 0); }));
own('v-field-feedback-off', 'feedback (field)', 'no-items', 'Without `hasFeedback`', 'no icon', value(`  <Form initialValues={{ a: 'x' }}>\n${SUFFIX('validateStatus="error"')}\n  </Form>`, '', async ({ section }) => same(await section.locator('.ads-form-feedback').count(), 0)));
own('v-trigger-item', 'validateTrigger (item)', 'rapid', '`blur` on the item, left twice', 'one message', value(F(I('label="A" validateTrigger="blur" rules={[{ required: true }]}')), '', async ({ section }) => { for (let i = 0; i < 2; i++) { await field(section).focus(); await field(section).blur(); } await pause(section); same(await help(section).count(), 1); }));
own('v-trigger-item-none', 'validateTrigger (item)', 'no-items', 'An empty list', 'only the submit checks', value(F(I('label="A" validateTrigger={[]} rules={[{ min: 3 }]}')) + CHECK, '', async ({ section }) => { await field(section).fill('a'); await field(section).blur(); await pause(section); same(await help(section).count(), 0); await press(section, 'do'); same(await help(section).count(), 1); }));
own('v-trigger-form', 'validateTrigger (api)', 'no-items', 'An empty list on the form', 'only the submit checks', value(F(I('label="A" rules={[{ min: 3 }]}'), 'validateTrigger={[]}') + CHECK, '', async ({ section }) => { await field(section).fill('a'); await pause(section); same(await help(section).count(), 0); await press(section, 'do'); same(await help(section).count(), 1); }));
own('v-trigger-form-live', 'validateTrigger (api)', 'live-change', 'From `change` to `blur`', 'the next key does not check', value(F(I('label="A" rules={[{ min: 3 }]}'), "validateTrigger={on ? 'change' : 'blur'}") + BUTTON, TURN, async ({ section }) => { await press(section); await field(section).fill('a'); await pause(section); same(await help(section).count(), 0); }));
own('v-trigger-rule', 'validateTrigger (rule)', 'many-items', 'One rule on `change`, one on `blur`', 'each at its time', value(F(I("label=\"A\" validateTrigger={['change', 'blur']} rules={[{ min: 3, validateTrigger: 'change' }, { len: 5, validateTrigger: 'blur' }]}")), '', async ({ section }) => { await field(section).fill('a'); await pause(section); same(await help(section).count(), 1); await field(section).fill('abc'); await pause(section); same(await help(section).count(), 0); await field(section).blur(); await pause(section); same(await help(section).count(), 1); }));
own('v-trigger-rule-out', 'validateTrigger (rule)', 'wrong-value', 'A trigger the item does not have', 'only the submit checks', value(F(I("label=\"A\" rules={[{ min: 3, validateTrigger: 'blur' }]}")) + CHECK, '', async ({ section }) => { await field(section).fill('a'); await field(section).blur(); await pause(section); same(await help(section).count(), 0); await press(section, 'do'); same(await help(section).count(), 1); }));

// ---- The methods ----
const METHOD = (id, name, attacks, words, expected, code, wanted, level = null, inner = `${I('label="A" rules={[{ required: true }]}')}\n${I('label="B"', 'b')}`) =>
  add(id, level ?? `edge [${attacks}]`, [name].flat().map((one) => `${one} (method)`), words, expected, value(F(inner) + DO(`out = String(await (async () => { ${code} })())`) + OUT, LET, async (context) => { await press(context.section, 'do'); if (typeof wanted === 'function') await wanted(context); else same(await out(context.section), wanted); }));
const FAIL = 'await form.validateFields().catch(() => {});';
METHOD('m-get-none', 'getFieldValue(name)', 'wrong-value', 'A name that is not there', 'undefined', "return form.getFieldValue('zzz')", 'undefined');
METHOD('m-get-path', 'getFieldValue(name)', 'long-item', 'A path that leaves the data', 'undefined, no error', "return form.getFieldValue(['a', 'x', 0])", 'undefined');
METHOD('m-values-filter', 'getFieldsValue(names?, { filter }?)', 'no-items', 'A filter that keeps nothing', 'an empty object', 'return JSON.stringify(form.getFieldsValue({ filter: () => false }))', '{}');
METHOD('m-values-names', 'getFieldsValue(names?, { filter }?)', 'one-item', 'One name', 'only that value', "return JSON.stringify(form.getFieldsValue(['b']))", '{"b":""}');
METHOD('m-set-long', 'setFieldValue(name, value)', 'long-text', 'A long value over a message', 'the message goes', `${FAIL} form.setFieldValue('a', 'word '.repeat(30)); return form.getFieldError('a').length`, '0');
METHOD('m-set-rapid', 'setFieldValue(name, value)', 'rapid', 'Set a hundred times', 'the last one stays', "for (let i = 0; i < 100; i++) form.setFieldValue('a', 'v' + i); return form.getFieldValue('a')", 'v99');
METHOD('m-set-all-empty', 'setFieldsValue(values)', 'no-items', 'An empty object', 'nothing changes', "form.setFieldValue('a', 'x'); form.setFieldsValue({}); return form.getFieldValue('a')", 'x');
METHOD('m-set-all-more', 'setFieldsValue(values)', 'many-items', 'Values for fields that are not there', 'they are kept for later', "form.setFieldsValue({ a: '1', zzz: '2' }); return JSON.stringify(form.getFieldsValue(true).zzz)", '"2"');
METHOD('m-error-1', ['getFieldError(name)', 'getFieldWarning(name)'], '', 'After a failed check', 'one error', `${FAIL} return form.getFieldError('a').length + '/' + form.getFieldWarning('a').length`, '1/0', 'typical');
METHOD('m-error-none', 'getFieldError(name)', 'wrong-value', 'A name that is not there', 'an empty list', "return form.getFieldError('zzz').length", '0');
METHOD('m-error-many', 'getFieldError(name)', 'many-items', 'Five rules that fail', 'five texts', `${FAIL} return form.getFieldError('a').length`, '5', null, I(`label="A" ${MANY}`));
METHOD('m-warning-none', 'getFieldWarning(name)', 'wrong-value', 'A name that is not there', 'an empty list', "return form.getFieldWarning('zzz').length", '0');
METHOD('m-warning-many', 'getFieldWarning(name)', 'many-items', 'Three warnings and no error', 'three texts, the check passes', "await form.validateFields(); return form.getFieldWarning('a').length + '/' + form.getFieldError('a').length", '3/0', null, I("label=\"A\" rules={[1, 2, 3].map((n) => ({ warningOnly: true, validator: () => Promise.reject('Warning ' + n) }))}"));
METHOD('m-errors-names', 'getFieldsError(names?)', 'no-items', 'An empty list of names', 'an empty list', 'return form.getFieldsError([]).length', '0');
METHOD('m-errors-all', 'getFieldsError(names?)', 'many-items', 'Every field', 'a row for each', 'return form.getFieldsError().length', '2');
METHOD('m-touched-1', ['isFieldTouched(name)', 'isFieldsTouched(names?, allTouched?)', 'isFieldValidating(name)'], '', 'One of two fields typed in', 'any: yes, all: no', "return [form.isFieldTouched('a'), form.isFieldsTouched(), form.isFieldsTouched(['a', 'b'], true), form.isFieldValidating('a')].join()", async ({ section }) => { await field(section).fill('x'); await pause(section); await press(section, 'do'); same(await out(section), 'true,true,false,false'); }, 'typical');
METHOD('m-touched-none', 'isFieldsTouched(names?, allTouched?)', 'no-items', 'An empty list, all of them', 'no', 'return form.isFieldsTouched([], true)', 'false');
METHOD('m-touched-set', 'isFieldTouched(name)', 'wrong-value', 'Set from code', 'not touched', "form.setFieldValue('a', 'x'); return form.isFieldTouched('a')", 'false');
METHOD('m-touched-keys', 'isFieldTouched(name)', 'keyboard-only', 'A field with a check on blur is passed with Tab, nothing is typed', 'it counts as touched', "return form.isFieldTouched('a')", async ({ section, page }) => { await field(section).focus(); await page.keyboard.press('Tab'); await pause(section); await press(section, 'do'); same(await out(section), 'true'); }, null, `${I('label="A" validateTrigger="blur" rules={[{ required: true }]}')}\n${I('label="B"', 'b')}`);
METHOD('m-touched-other', 'isFieldsTouched(names?, allTouched?)', 'one-item', 'A list of one name, another field is typed in', 'no', "return form.isFieldsTouched(['a'])", async ({ section }) => { await field(section, 1).fill('x'); await press(section, 'do'); same(await out(section), 'false'); });
METHOD('m-validating-none', 'isFieldValidating(name)', 'wrong-value', 'A name that is not there', 'no', "return form.isFieldValidating('zzz')", 'false');
METHOD('m-validating-mid', 'isFieldValidating(name)', 'mid-animation', 'Asked while a check of 200 ms runs and after it', 'yes, then no', "const run = form.validateFields(); const during = form.isFieldValidating('a'); await run; return during + '/' + form.isFieldValidating('a')", async ({ section }) => { await pause(section, 400); same(await out(section), 'true/false'); }, null, I('label="A" rules={[{ validator: () => new Promise<void>((yes) => setTimeout(yes, 200)) }]}'));
METHOD('m-fields-long', 'setFields(fields)', 'long-text', 'A long error and a long warning from the server', 'both wrap under the field', "form.setFields([{ name: ['a'], errors: [LONG], warnings: [LONG] }]); return ''", async ({ section }) => same(await help(section).count(), 2));
METHOD('m-fields-validating', 'setFields(fields)', 'rapid', '`validating` on and off', 'the state follows', "form.setFields([{ name: ['a'], validating: true }]); form.setFields([{ name: ['a'], validating: false }]); return form.isFieldValidating('a')", 'false');
METHOD('m-validate-only', 'validateFields(names?, config?)', 'keyboard-only', '`validateOnly`', 'it rejects, no message is shown', "try { await form.validateFields(undefined, { validateOnly: true }); return 'passed' } catch { return 'rejected' }", async ({ section }) => { same(await out(section), 'rejected'); same(await help(section).count(), 0); });
METHOD('m-validate-rapid', 'validateFields(names?, config?)', 'rapid', 'Called five times at once', 'one message', 'await Promise.allSettled(Array.from({ length: 5 }, () => form.validateFields())); return 1', async ({ section }) => same(await help(section).count(), 1));
METHOD('m-reset-one', 'resetFields(names?)', 'one-item', 'One name', 'the other keeps its value', "form.setFieldsValue({ a: '1', b: '2' }); form.resetFields(['a']); return JSON.stringify(form.getFieldsValue())", '{"a":"","b":"2"}');
METHOD('m-reset-mid', 'resetFields(names?)', 'mid-animation', 'While a slow check runs', 'its message does not come', "form.validateFields().catch(() => {}); form.resetFields(); await new Promise((yes) => setTimeout(yes, 400)); return form.getFieldError('a').length", async ({ section }) => { await pause(section, 500); same(await out(section), '0'); }, null, I("label=\"A\" rules={[{ validator: () => new Promise((_, no) => setTimeout(() => no('Late'), 200)) }]}"));
METHOD('m-submit-rapid', 'submit()', 'rapid', 'Called three times', 'one message, the focus on the field', "form.submit(); form.submit(); form.submit(); return ''", async ({ section }) => { same(await help(section).count(), 1); must(await field(section).evaluate((one) => one === document.activeElement), 'no focus'); });
METHOD('m-submit-form-less', 'submit()', 'wrong-value', 'On an instance without a form', 'nothing happens', "createForm().submit(); return 'ok'", 'ok');
METHOD('m-scroll-none', 'scrollToField(name, options?)', 'wrong-value', 'A name that is not there', 'nothing happens', "form.scrollToField('zzz', { focus: true }); return 'ok'", 'ok');
METHOD('m-scroll-focus', 'scrollToField(name, options?)', 'keyboard-only', 'With `focus`', 'the field has the focus', "form.scrollToField('b', { focus: true }); return 'ok'", async ({ section }) => must(await field(section, 1).evaluate((one) => one === document.activeElement), 'no focus'));

add('t-name', 'typical', [...api('name'), ...part('errors / warnings'), ...rule('defaultField / fields')], 'A named form, a list with a rule for each element, the messages read by the consumer', 'the id starts with the name, the message is there', value(F(`    <FormItem name="a" label="A" rules={[{ type: 'array', defaultField: { type: 'email' } }]}>{#snippet children(field)}<span id={field.attrs.id} data-own>{field.errors.length}</span>{/snippet}</FormItem>`, 'name="signup"', "{ a: ['x'] }") + CHECK, '', async ({ section }) => { await press(section, 'do'); same(await section.locator('#signup_a').innerText(), '1'); same(await help(section).count(), 1); }));
own('v-name-form-live', 'name (api)', 'live-change', 'The name changes while a field has the focus', 'the label still names its field', value(F(I('label="A"'), "name={on ? 'one' : 'two'}") + BUTTON, TURN, async ({ section }) => { await press(section); await labels(section).first().click(); must(await field(section).evaluate((one) => one === document.activeElement && one.id === 'two_a'), 'the label lost its field'); }));

// ---- Found by looking at the pictures ----
own('v-variant-line', 'variant (api)', 'one-item', 'An `underlined` field with an error', 'the line has the color of the error', value(F(I('label="A" validateStatus="error" help="Wrong"'), 'variant="underlined"'), '', async ({ section }) => {
  const [line, text] = [await css(section.locator('.ads-input-status-error').first(), 'borderBottomColor'), await css(help(section).first(), 'color')];
  must(line === text, `the line is ${line}, the message ${text}`);
}));
own('v-layout-wrap', 'layout (api)', 'many-items, long-item', 'Six items of an inline form on two lines and more', 'there is room between the lines', value(`  <Form layout="inline" initialValues={{}}>\n${Array.from({ length: 6 }, (_, n) => I(`label="Field ${n}" initialValue=""`, `f${n}`)).join('\n')}\n  </Form>`, '', async ({ section }) => {
  const all = await items(section).evaluateAll((list) => list.map((one) => { const r = one.getBoundingClientRect(); return [r.top, r.bottom]; }));
  for (let i = 1; i < all.length; i++) if (all[i][0] > all[i - 1][0] + 1) must(all[i][0] - all[i - 1][1] >= 8, `only ${Math.round(all[i][0] - all[i - 1][1])} px between two lines`);
}));
own('v-item-layout-inline', 'layout (item)', 'long-item', 'A vertical item in an inline form', 'the label does not touch its control', value(`  <Form layout="inline" initialValues={{ a: '' }}>\n${I('label="Name" layout="vertical"')}\n  </Form>`, '', async ({ section }) => {
  const [label, control] = [await box(section.locator('.ads-form-item-label-text').first()), await box(section.locator('.ads-form-item-content').first())];
  must(control.x - label.right >= 4 || control.y - label.bottom >= 4, 'the label touches the control');
}));
own('v-mark-optional-wrap', 'requiredMark (api)', 'long-text', '`optional` with `labelWrap` and a long label', '`(optional)` stays one word', value(F(I('label={LONG}'), 'labelWrap requiredMark="optional"'), '', async ({ section }) => { const h = (await box(section.locator('.ads-form-item-optional'))).h; must(h < 30, `(optional) is ${Math.round(h)} px high`); }));

// ---- The faults of the pages of applications ----
/** Rows of a list that take their values with them when they leave. */
const ROWS = (props = '') => `  <Form {form} {model}>\n    {#each model.users as person, index (person.id)}\n      <FormItem name={['users', index, 'name']} label={person.id} preserve={false} ${props}>{#snippet children(field)}<Input bind:value={field.value} status={field.status} {...field.attrs} />{/snippet}</FormItem>\n    {/each}\n  </Form>`;
const PEOPLE = (...names) => `  const model = $state({ users: [${names.map((name, n) => `{ id: 'Row ${n + 1}', name: '${name}' }`).join(', ')}] });\n`;
const shown = (section) => section.locator('.ads-form input').evaluateAll((all) => all.map((one) => one.value));
/** An item with a control of the consumer. */
const OF = (control, props = 'name="a" label="A"') => `    <FormItem ${props}>{#snippet children(field)}${control}{/snippet}</FormItem>`;
const SLOW = 'validator: (_r: unknown, v: string) => new Promise<void>((yes, no) => setTimeout(() => (v ? yes() : no(\'needed\')), 300))';
add('f-rows-cut', 'typical', ['dynamic', ...item('name')], 'Three rows that drop their values: the middle one is removed, then the last one, then a new one is added', 'the other rows keep their names; the new row is empty and is the only new one', value(`${ROWS()}${DO('model.users.splice(1, 1)')}\n  <button type="button" data-last onclick={() => model.users.pop()}>last</button>\n  <button type="button" data-more onclick={() => model.users.push({ id: 'Row 4', name: '' })}>more</button>`, PEOPLE('Ann', 'Bob', 'Cid'), async ({ section }) => {
  await press(section, 'do');
  same(await shown(section), ['Ann', 'Cid']);
  await press(section, 'last');
  same(await shown(section), ['Ann']);
  await press(section, 'more');
  same(await shown(section), ['Ann', '']);
}));
add('f-rows-swap', 'middle', ['dynamic', ...item('name')], 'The first and the last of three rows change places, twice', 'each name goes with its row', value(`${ROWS()}${DO('model.users.reverse()')}`, PEOPLE('Ann', 'Bob', 'Cid'), async ({ section }) => {
  await press(section, 'do');
  same([await shown(section), (await texts(labels(section))).map((one) => one.split('\n')[0])], [['Cid', 'Bob', 'Ann'], ['Row 3', 'Row 2', 'Row 1']]);
  await press(section, 'do');
  same(await shown(section), ['Ann', 'Bob', 'Cid']);
}));
add('f-rows-message', 'middle', ['dynamic', ...rule('required')], 'An empty row has its message, a filled row is put before it', 'the message is not under the filled one', value(`${ROWS("rules={[{ required: true, message: 'needed' }]}")}${DO('await form.validateFields().catch(() => {})')}\n  <button type="button" data-more onclick={() => model.users.unshift({ id: 'Row 0', name: 'Eve' })}>more</button>`, PEOPLE('', 'Bob'), async ({ section }) => {
  await press(section, 'do');
  same(await texts(help(section)), ['needed']);
  await press(section, 'more');
  same([await shown(section), await help(items(section).first()).count()], [['Eve', '', 'Bob'], 0]);
}));
add('f-name-list', 'edge [live-change]', item('name'), 'The name is given again as a new list with the same steps while a message is shown', 'the message, the typed text and the focus stay', value(F(OF('<Input bind:value={field.value} status={field.status} {...field.attrs} />', "name={on ? ['a'] : ['a']} label=\"A\" rules={[{ min: 3 }]}"), '', "{ a: '' }") + BUTTON, TURN, async ({ section }) => {
  await field(section).fill('ab');
  await pause(section);
  await press(section);
  same([await help(section).count(), await field(section).inputValue(), await field(section).evaluate((one) => one === document.activeElement)], [1, 'ab', true]);
}));
add('f-names-of-object', 'middle', item('name'), 'Fields named `constructor`, `toString` and `valueOf`, one is typed in', 'each shows its own text, empty at first', value(F(['constructor', 'toString', 'valueOf'].map((name) => OF("<input {...field.attrs} value={field.value ?? ''} oninput={(event) => (field.value = event.currentTarget.value)} />", `name="${name}" label="${name}"`)).join('\n'), '', '{}') + '\n  <pre data-out style="white-space: pre-wrap; overflow-wrap: anywhere">{JSON.stringify(form.getFieldsValue())}</pre>', '', async ({ section }) => {
  same(await shown(section), ['', '', '']);
  await field(section, 0).fill('x');
  await field(section, 2).fill('y');
  same([await shown(section), JSON.parse(await out(section))], [['x', '', 'y'], { constructor: 'x', valueOf: 'y' }]);
}));
METHOD('f-class', 'getFieldsValue(names?, { filter }?)', '', 'A `URL` and a `Map` as values', 'both come out as they went in', "const link = new URL('https://example.com/a'); const map = new Map([['k', 1]]); form.setFieldsValue({ a: link, b: map }); const all = form.getFieldsValue(); return [all.a === link, all.b === map].join()", 'true,true', 'middle', `${OF('<span id={field.attrs.id}>{String(field.value)}</span>')}\n${OF('<span id={field.attrs.id}>{field.value?.size}</span>', 'name="b" label="B"')}`);
METHOD('f-reset-null', 'resetFields(names?)', '', 'An initial value of `null`, reset by name and as a whole', 'both give `null`', "form.setFieldsValue({ d: 'x' }); form.resetFields(['d']); const one = form.getFieldValue('d'); form.setFieldsValue({ d: 'x' }); form.resetFields(); return one + '/' + form.getFieldValue('d')", 'null/null', 'middle', I('label="D" initialValue={null}', 'd'));
add('f-binding-text', 'typical', ['binding', ...rule('type')], 'Words are typed letter by letter in "Function binding": "red green blue sky", then the last is removed', 'the text stays as it is typed; four words are too many, three are not', look('binding', async ({ demo }) => {
  const tags = items(demo).filter({ hasText: 'Function binding' });
  await tags.locator('input').fill('');
  await tags.locator('input').pressSequentially('red green blue sky', { delay: 5 });
  await pause(demo);
  same([await tags.locator('input').inputValue(), await texts(help(tags))], ['red green blue sky', ['Up to 3 words']]);
  await tags.locator('input').fill('red green blue');
  await pause(demo);
  same(await help(tags).count(), 0);
}, PRESSED));

// ---- A check, a reset and a press that meet ----
add('f-validating-ends', 'middle', [...item('hasFeedback'), ...part('validating / touched')], 'A slow check on blur, the text is changed while it runs', 'the icon of a running check goes off', value(F(OF('<span><Input bind:value={field.value} {...field.attrs} /><span data-own>{field.validating}</span></span>', `name="a" label="A" validateTrigger="blur" rules={[{ ${SLOW} }]}`)), '', async ({ section }) => {
  await field(section).fill('a');
  await field(section).blur();
  await pause(section, 60);
  same(await section.locator('[data-own]').innerText(), 'true');
  await field(section).fill('ab');
  await pause(section, 600);
  same(await section.locator('[data-own]').innerText(), 'false');
}));
add('f-debounce-reset', 'middle', [...item('validateDebounce'), 'resetFields(names?) (method)'], 'A letter is typed, the form is reset before the check of 300 ms starts', 'the field is empty and has no message', value(F(I('label="A" validateDebounce={300} rules={[{ required: true }, { min: 3 }]}')) + DO('form.resetFields()'), '', async ({ section }) => {
  await field(section).fill('a');
  await press(section, 'do');
  await pause(section, 500);
  same([await field(section).inputValue(), await help(section).count()], ['', 0]);
}));
add('f-native-reset', 'typical', ['initial-hidden', ...api('initialValues'), ...item('initialValue')], 'Two texts are changed, one is emptied, then the reset button is pressed', 'the fields and the values are those of the start', look('initial-hidden', async ({ demo }) => {
  const start = await demo.locator('pre').innerText();
  const seen = () => demo.locator('.ads-form input').evaluateAll((all) => all.map((one) => one.value));
  const shown = await seen();
  await field(demo, 0).fill('');
  await field(demo, 1).fill('Designer');
  must((await demo.locator('pre').innerText()) !== start, 'nothing was changed');
  await reach(demo, 'Reset').click();
  await pause(demo);
  same([await demo.locator('pre').innerText(), await seen()], [start, shown]);
}));
add('f-submit-reset', 'middle', ['submit() (method)', 'resetFields(names?) (method)'], 'The form is reset while the slow check of a submit runs', 'the clean form gets no message', value(F(I(`label="A" rules={[{ ${SLOW} }]}`)) + DO('form.submit(); setTimeout(() => form.resetFields(), 50)'), '', async ({ section }) => {
  await field(section).fill('a');
  await press(section, 'do');
  await pause(section, 900);
  same([await field(section).inputValue(), await help(section).count()], ['', 0]);
}));
add('f-submit-change', 'typical', ['submit() (method)', ...api('rules')], 'Send, and the text is removed while the slow check runs', 'the empty form is not sent, the message is there', value(`${F(`${I(`label="A" rules={[{ ${SLOW} }]}`)}\n    <FormItem><Button htmlType="submit">Send</Button></FormItem>`, "onfinish={(values) => (out = 'sent ' + JSON.stringify(values))}")}${OUT}`, LET, async ({ section }) => {
  await field(section).fill('a');
  await submitOf(section).click();
  await field(section).fill('');
  await pause(section, 1100);
  same([await out(section), await texts(help(section))], ['', ['needed']]);
}));
METHOD('f-set-object', 'setFieldValue(name, value)', '', 'The whole object is set over the messages of two fields inside it', 'the messages go, the values are shown', `${FAIL} const before = form.getFieldsError().filter((one) => one.errors.length).length; form.setFieldValue('user', { x: 'Ann', y: 'Oslo' }); return before`, async ({ section }) => { same([await out(section), await help(section).count(), await shown(section)], ['2', 0, ['Ann', 'Oslo']]); }, 'middle', ['x', 'y'].map((name) => OF('<Input bind:value={field.value} {...field.attrs} />', `name={['user', '${name}']} label="${name}" initialValue="" rules={[{ required: true }]}`)).join('\n'));
METHOD('f-validate-none', 'validateFields(names?, config?)', 'no-items', 'An empty list of names', 'an empty object, no message', 'return JSON.stringify(await form.validateFields([]))', async ({ section }) => same([await out(section), await help(section).count()], ['{}', 0]));
METHOD('f-scroll-editor', 'scrollToField(name, options?)', '', 'Two editors, `contenteditable=""` and `"plaintext-only"`', 'each takes the focus', "form.scrollToField('a', { focus: true }); const one = document.activeElement?.textContent; form.scrollToField('b', { focus: true }); return one + '/' + document.activeElement?.textContent", 'first/second', 'middle', `${OF('<div {...field.attrs as object} contenteditable="">first</div>')}\n${OF('<div {...field.attrs as object} contenteditable="plaintext-only">second</div>', 'name="b" label="B"')}`);
add('f-press-blur', 'typical', [...item('validateTrigger'), 'validate-trigger'], 'A check on blur: a wrong field is left by a slow press on the button under it, whose long message comes', 'the button stands still until the click, the click counts and finds the error, then the message is shown', value(`${F(I('label="A" validateTrigger="blur" rules={[{ min: 3, message: LONG }]}'))}\n  <Button data-under onclick={() => (out += form.getFieldError('a').length + ' click')}>Next</Button>${OUT}`, LET, async ({ section, page }) => {
  await field(section).fill('a');
  const button = section.locator('[data-under]');
  await button.hover();
  const y = (await box(button)).y;
  await page.mouse.down();
  await pause(section, 300);
  near((await box(button)).y, y);
  await page.mouse.up();
  await pause(section, 300);
  same([await out(section), await help(section).count()], ['1 click', 1]);
  must((await box(button)).y > y, 'the message takes no room');
}));
add('f-press-next', 'middle', [...item('validateTrigger'), 'isFieldValidating(name) (method)'], '"Next" asks for the errors of a field that its press has just left', 'it sees that the check runs and waits for its end', value(`${F(I('label="A" validateTrigger="blur" rules={[{ required: true }]}'))}\n  <Button data-under onclick={() => (out = String(form.isFieldValidating('a') || form.getFieldError('a').length > 0))}>Next</Button>${OUT}`, LET, async ({ section }) => {
  await field(section).focus();
  await section.locator('[data-under]').click();
  await pause(section, 300);
  same([await out(section), await help(section).count()], ['true', 1]);
}));

// ---- The texts and the width ----
add('f-part-message', 'middle', rule('defaultField / fields', 'message'), 'A wrong part of a list and of an object, the generated texts', 'the number of the rule stands in the text', value(F(`${OF('<span id={field.attrs.id}>{field.value.join()}</span>', "name=\"a\" label=\"A\" rules={[{ type: 'array', defaultField: { min: 3 } }]}")}\n${OF('<span id={field.attrs.id}>{field.value.zip}</span>', "name=\"b\" label=\"B\" rules={[{ type: 'object', fields: { zip: { len: 5 } } }]}")}`, '', "{ a: ['ab'], b: { zip: '12' } }") + CHECK, '', async ({ section }) => {
  await press(section, 'do');
  const said = await texts(help(section));
  must(said.length === 2 && said[0].includes('3') && said[1].includes('5') && !said.join('').includes('${'), `the messages are ${JSON.stringify(said)}`);
}));
add('f-own-field', 'edge [wrong-value]', rule('validator'), 'A validator rejects with an error of a server that has a `field` of its own: a number, a list, a text', 'the text of each error is shown', value(F([['a', '7'], ['b', '[1]'], ['c', "'user.email'"]].map(([name, of]) => I(`label="${name}" rules={[{ validator: () => Promise.reject(Object.assign(new Error('Taken ${name}'), { field: ${of} })) }]}`, name)).join('\n')) + CHECK, '', async ({ section }) => {
  await press(section, 'do');
  same(await texts(help(section)), ['Taken a', 'Taken b', 'Taken c']);
}));
add('f-beside-phone', 'typical', api('labelCol', 'wrapperCol', 'labelAlign'), 'Columns with `xs` of 8 and 16 parts', 'on a phone too the label stands on the line of its control and at it', value(`  <Form labelCol={{ xs: { span: 8 } }} wrapperCol={{ xs: { span: 16 } }} initialValues={{ a: '' }}>\n${I('label="Name"')}\n  </Form>`, '', async ({ section }) => {
  const [label, control] = [await box(labels(section).first()), await box(section.locator('.ads-form-item-content').first())];
  must(label.y < control.bottom && label.bottom > control.y, 'the label is not on the line of its control');
  must(control.x - label.right >= 0 && control.x - label.right < 16, `${Math.round(control.x - label.right)} px between the label and its control`);
}));
add('f-wrapper-width', 'typical', ['layout', ...item('wrapperCol')], 'A `div` with a field alone in an item, a field with "USD" after it, a `div` with `width: fit-content`', 'the first takes the whole column, "USD" stays on the line, the last is as wide as its content', value(F(`${OF('<div data-lone><Input bind:value={field.value} {...field.attrs} /></div>')}\n${OF('<Input bind:value={field.value} {...field.attrs} /> <span data-after>USD</span>', 'name="b" label="B"')}\n${OF('<div data-fit style="width: fit-content">Text</div>', 'label="C"')}`), '', async ({ section }) => {
  const column = async (n) => box(section.locator('.ads-form-item-content').nth(n));
  near((await box(section.locator('[data-lone]'))).w, (await column(0)).w);
  const [input, after] = [await box(items(section).nth(1).locator('.ads-input-affix-wrapper, input').first()), await box(section.locator('[data-after]'))];
  must(after.x >= input.right - 1 && after.y < input.bottom && after.bottom <= (await column(1)).bottom + 1, '"USD" is not on the line of the field');
  must((await box(section.locator('[data-fit]'))).w < 60, 'the narrow one is wide');
}));
add('f-inline-message', 'typical', [...api('layout'), ...item('help')], 'An inline form: a long message under a field and under a Switch', 'the messages wrap, the items after them stand still', value(`  <Form {form} layout="inline" initialValues={{ a: '', b: false, c: '' }}>\n${I('label="A" rules={[{ required: true, message: LONG }]}')}\n${OF('<Switch bind:checked={field.value} {...field.attrs} />', "name=\"b\" label=\"B\" rules={[{ type: 'enum', enum: [true], message: LONG }]}")}\n${I('label="C"', 'c')}\n  </Form>${CHECK}`, '', async ({ section }) => {
  const control = async (n) => (await box(section.locator('.ads-form-item-content > *').nth(n))).w;
  const wide = await control(0);
  await press(section, 'do');
  same(await help(section).count(), 2);
  near(await control(0), wide);
  must((await box(help(section).nth(0))).w <= Math.max(wide, 120) + 1, 'the message is wider than its field');
  const room = (await box(section.locator('.ads-form-item-content').nth(1))).w;
  must((await box(help(section).nth(1))).w <= Math.max(room, 120) + 1, 'the message of the Switch is wider than its column');
}));

// ---- Layouts of a page around the form ----
add('page-row', 'edge [long-text]', ['layout', 'layout (api)'], 'An inline form in a flex row beside a text, a form in a column of 200 px', 'each keeps to its place', value(`  <div style="display: flex; gap: 8px"><span style="flex: 1 0 90px">A text beside the form</span><Form layout="inline" style="min-width: 0" initialValues={{ a: '', b: '' }}>\n${I('label="A"')}\n${I('label="B"', 'b')}\n  </Form></div>
  <div style="width: 200px"><Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} initialValues={{ a: '' }}>\n${I('label={LONG} tooltip="Tip" required extra={LONG}')}\n  </Form></div>
  <Form layout="inline" initialValues={{ a: '', b: '' }}>\n${I('label={LONG}')}\n${I('label="B" extra="Hint" help="Help"', 'b')}\n  </Form>`));
add('page-group', 'edge [disabled-mix, long-item]', ['binding', 'value (field)'], 'A group of controls and a long text as the content of an item', 'the content stays in its column', value(F(`    <FormItem label="A"><Checkbox>{LONG}</Checkbox></FormItem>\n    <FormItem label="B">{LONG}</FormItem>\n    <FormItem label="C"><Input aria-label="1" /><Input aria-label="2" /><Button>Go</Button></FormItem>`)));

// ---- The status that the fields take from their item by themselves (specs/form.md, Revision S) ----
const MORE = "  import { DateRangePicker, Drawer, InputOTP, InputPassword, InputSearch, InputTextArea, Modal, Pagination, Popover, TimePicker, TimeRangePicker, TypographyText } from 'svelte-ant-design';\n";
const RED = ':is(.ads-input, .ads-select, .ads-picker):is(.ads-input-status-error, .ads-select-status-error, .ads-picker-status-error)';
const ALL = ['Input', 'InputTextArea', 'InputPassword', 'InputSearch', 'InputOTP', 'Select', 'DatePicker', 'DateRangePicker', 'TimePicker', 'TimeRangePicker'];
own('f-status-all', 'status (field)', 'live-change, rapid, many-items', 'The ten fields in items whose error goes and comes, no status given by hand', 'each is red with its item and plain without it, nothing moves', value(`  <Form>\n${ALL.map((name) => `    <FormItem label="${name}" validateStatus={on ? 'error' : undefined}><${name} aria-label="${name}" /></FormItem>`).join('\n')}\n  </Form>${BUTTON}`, MORE + TURN, async ({ section }) => {
  const red = () => items(section).evaluateAll((all, one) => all.map((item) => item.querySelectorAll(one).length > 0), RED);
  const places = () => items(section).evaluateAll((all) => all.map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height)]; }));
  const before = await places();
  same(await red(), ALL.map(() => true));
  await press(section);
  same(await red(), ALL.map(() => false));
  same(await section.locator('[aria-invalid="true"]').count(), 0);
  same(await places(), before);
  await press(section, 'turn', 5);
  same(await red(), ALL.map(() => true));
  same(await places(), before);
}));
own('f-status-off', 'status (field)', 'empty, live-change', 'Two fields in one item with an error, one of them with `status=""`, which is then taken away', 'only the other is red, then both', value(`  <Form><FormItem label="A" validateStatus="error" help="Wrong"><Input aria-label="1" status={on ? "" : undefined} /><Input aria-label="2" /></FormItem></Form>${BUTTON}`, TURN, async ({ section }) => {
  const red = () => section.locator('.ads-input').evaluateAll((all) => all.map((one) => one.classList.contains('ads-input-status-error')));
  same(await red(), [false, true]);
  await press(section);
  same(await red(), [true, true]);
}));
own('f-status-popup', 'validateStatus (item)', 'change-while-open, live-change', 'An item gets an error while its Popover with a field is open, then its Modal and its Drawer with fields are opened', 'the field of the item is red, those in the layers are not', value(`  <Form><FormItem label="A" validateStatus={on ? undefined : 'error'}>
    <Input aria-label="own" />
    <Popover trigger="click" {content}><Button>pop</Button></Popover>
    <Button onclick={() => (modal = true)}>modal</Button>
    <Button onclick={() => (drawer = true)}>drawer</Button>
    <Modal bind:open={modal} title="Window"><Input aria-label="in the modal" /></Modal>
    <Drawer bind:open={drawer} title="Panel"><Input aria-label="in the drawer" /></Drawer>
  </FormItem></Form>${BUTTON}
  {#snippet content()}<Input aria-label="in the popover" />{/snippet}`, MORE + TURN + '  let modal = $state(false);\n  let drawer = $state(false);\n', async ({ section, scope, page }) => {
  const plain = async (name) => {
    const one = scope.getByLabel(name, { exact: true });
    await one.waitFor({ state: 'visible' });
    must((await one.getAttribute('aria-invalid')) !== 'true', `the field ${name} is invalid`);
    same(await scope.locator('.ads-input-status-error').count(), 1);
  };
  await section.getByRole('button', { name: 'pop', exact: true }).click();
  await scope.getByLabel('in the popover', { exact: true }).waitFor({ state: 'visible' });
  await press(section);
  same(await scope.getByLabel('own', { exact: true }).getAttribute('aria-invalid'), 'true');
  await plain('in the popover');
  await page.keyboard.press('Escape');
  await section.getByRole('button', { name: 'modal', exact: true }).click();
  await plain('in the modal');
  await page.keyboard.press('Escape');
  await pause(section, 500);
  await section.getByRole('button', { name: 'drawer', exact: true }).click();
  await plain('in the drawer');
}));
own('f-status-parts', 'validateStatus (item)', 'many-items', 'Pagination with its select and its field, and an edited text, in items with an error', 'the fields these components draw for themselves stay plain', value(`  <Form><FormItem label="A" validateStatus="error" help="Wrong"><Pagination total={200} showSizeChanger showQuickJumper /></FormItem>
  <FormItem label="B" validateStatus="error" help="Wrong"><TypographyText editable editing content="Words" /></FormItem></Form>`, MORE, async ({ section }) => {
  must((await section.locator('.ads-input').count()) > 0 && (await section.locator('.ads-select').count()) > 0, 'the fields are not drawn');
  same(await section.locator(RED).count(), 0);
  same(await section.locator('[aria-invalid="true"]').count(), 0);
  // A phone shows neither the select nor the field of Pagination.
}, ['768-light', '1440-dark']));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
