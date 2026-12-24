// The steps of the scenarios of ConfigProvider (cases.md), run by `npm run three-views:cases`. A step that finds something
// else than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two views that differ most.
const TWO = ['320-dark', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const live = (section) => section.locator('.demo-pre').first();

/** Nothing of the example goes past its frame (a horizontal scroller, such as a table, keeps its own content). */
const inside = async (section) => {
  const out = await section.evaluate((root) => {
    const demo = root.querySelector('.demo-pre') ?? root;
    const frame = demo.getBoundingClientRect();
    return [...demo.querySelectorAll('*')].filter((one) => {
      if (one.closest('.ads-table-content, .ads-table-body, [style*="overflow"]')) return false;
      const r = one.getBoundingClientRect();
      return r.width > 0 && (r.left < frame.left - 1 || r.right > frame.right + 1);
    }).length;
  });
  must(out === 0, `${out} element(s) past the frame`);
};
/** Whether the panel is wholly in what the box shows of its content. */
const shownWhole = (box, panel) =>
  box.evaluate((element, selector) => {
    const own = element.getBoundingClientRect();
    const [left, top] = [own.left + element.clientLeft, own.top + element.clientTop];
    const r = [...element.querySelectorAll(selector)].find((one) => one.getClientRects().length)?.getBoundingClientRect();
    return Boolean(r) && r.left >= left - 1 && r.top >= top - 1 && r.right <= left + element.clientWidth + 1 && r.bottom <= top + element.clientHeight + 1;
  }, panel);
const providers = (section) => live(section).locator('.ads-config-provider');

const look = (block) => ({ block, views: TWO, run: ({ section }) => inside(section) });
/** The site changes its theme while the example is shown: the example follows, nothing moves out. */
const theme = (block) => ({
  block,
  views: TWO,
  run: async ({ page, section, view }) => {
    const color = () => live(section).evaluate((el) => getComputedStyle(el).color);
    const before = await color();
    await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark');
    await inside(section);
    must((await color()) !== before, 'the example did not follow the page theme');
  }
});
const rtl = (block) => ({
  block,
  views: TWO,
  run: async ({ section }) => {
    await live(section).evaluate((element) => element.setAttribute('dir', 'rtl'));
    await inside(section);
  }
});
const forced = (block) => ({
  block,
  views: ['320-light', '1440-light'],
  forced: true,
  run: async ({ page, section }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await inside(section);
  }
});
const zoom = (block) => ({
  block,
  views: TWO,
  run: async ({ page, section, view }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await inside(section);
  }
});
const press = (block, run) => ({ block, run });

const svelte = (markup, script = '', imports = 'ConfigProvider') => `<script lang="ts">
  import { ${imports} } from 'svelte-ant-design';
${script}</script>

<div class="page">
${markup}
</div>

<style>
  .page { display: grid; gap: 12px; justify-items: start; width: 100%; }
</style>`;
const code = (markup, script, imports, run, views = VALUES) => ({ code: svelte(markup, script, imports), views, run });

export default {
  // ---- the examples ----
  'locale-1': look('locale'),
  'locale-2': press('locale', async ({ section }) => {
    await live(section).getByRole('radio', { name: '中文' }).check({ force: true });
    must((await live(section).getByText('暂无数据').count()) === 1, 'Empty is not Chinese');
    await live(section).getByRole('radio', { name: 'English' }).check({ force: true });
    must((await live(section).getByText('No data').count()) === 1, 'Empty is not English');
  }),
  'locale-3': theme('locale'),
  'locale-4': rtl('locale'),
  'locale-5': forced('locale'),
  'locale-6': zoom('locale'),

  'direction-1': look('direction'),
  'direction-2': press('direction', async ({ page, section }) => {
    await live(section).getByRole('combobox', { name: 'Drink' }).click();
    const popup = page.locator('.ads-popup:visible').last();
    must((await popup.getAttribute('dir')) === 'rtl', 'the list of the Select is not right to left');
    await page.keyboard.press('Escape');
    await live(section).getByRole('radio', { name: 'Left to right' }).check({ force: true });
    must((await providers(section).first().getAttribute('dir')) === 'ltr', 'the wrapper did not turn');
  }),
  'direction-3': theme('direction'),
  'direction-4': rtl('direction'),
  'direction-5': forced('direction'),
  'direction-6': zoom('direction'),

  'size-1': look('size'),
  'size-2': press('size', async ({ section }) => {
    const heights = async () => live(section).locator('.ads-btn').first().evaluate((el) => el.getBoundingClientRect().height);
    const small = await heights();
    await live(section).getByRole('radio', { name: 'large' }).check({ force: true });
    const large = await heights();
    must(large > small, `the button did not grow: ${small} -> ${large}`);
  }),
  'size-3': theme('size'),
  'size-4': rtl('size'),
  'size-5': forced('size'),
  'size-6': zoom('size'),

  'disabled-1': look('disabled'),
  'disabled-2': press('disabled', async ({ section }) => {
    must(await live(section).getByRole('textbox', { name: 'Name' }).isDisabled(), 'the field is enabled');
    must(await live(section).getByRole('button', { name: 'Help' }).isEnabled(), 'disabled={false} lost');
    await live(section).getByRole('switch', { name: 'Disable the fields' }).click();
    must(await live(section).getByRole('textbox', { name: 'Name' }).isEnabled(), 'the field stays disabled');
  }),
  'disabled-3': theme('disabled'),
  'disabled-4': rtl('disabled'),
  'disabled-5': forced('disabled'),
  'disabled-6': zoom('disabled'),

  'theme-1': look('theme'),
  'theme-2': press('theme', async ({ section }) => {
    await live(section).getByRole('radio', { name: 'Purple' }).check({ force: true });
    const color = await live(section).getByRole('button', { name: 'Save' }).evaluate((el) => getComputedStyle(el).backgroundColor);
    must(color === 'rgb(114, 46, 209)', `the primary button is ${color}`);
    await live(section).getByRole('switch', { name: 'Dark' }).click();
    must((await providers(section).first().getAttribute('data-ads-theme')) === 'dark', 'not dark');
  }),
  'theme-3': theme('theme'),
  'theme-4': rtl('theme'),
  'theme-5': forced('theme'),
  'theme-6': zoom('theme'),

  'nested-1': look('nested'),
  'nested-2': press('nested', async ({ section }) => {
    const [outer, inner] = await live(section).locator('.ads-btn-primary').evaluateAll((all) => all.map((el) => [getComputedStyle(el).backgroundColor, el.getBoundingClientRect().height]));
    must(outer[0] === 'rgb(114, 46, 209)', `outer button: ${outer[0]}`);
    must(inner[0] === 'rgb(100, 42, 181)', `the dark button lost the purple seed: ${inner[0]}`);
    must(outer[1] > inner[1], `the inner button is not smaller: ${outer[1]} / ${inner[1]}`);
  }),
  'nested-3': theme('nested'),
  'nested-4': rtl('nested'),
  'nested-5': forced('nested'),
  'nested-6': zoom('nested'),

  'render-empty-1': look('render-empty'),
  'render-empty-2': press('render-empty', async ({ page, section }) => {
    await live(section).getByRole('combobox', { name: 'Warehouse' }).click();
    must((await page.getByText('Nothing to choose').count()) >= 1, 'the snippet is not in the list');
    must((await live(section).getByText('No orders yet').count()) === 1, 'the table has no snippet');
  }),
  'render-empty-3': theme('render-empty'),
  'render-empty-4': rtl('render-empty'),
  'render-empty-5': forced('render-empty'),
  'render-empty-6': zoom('render-empty'),

  'container-1': look('container'),
  'container-2': press('container', async ({ page, section }) => {
    await live(section).getByRole('combobox', { name: 'Region' }).click();
    const inBox = await page.locator('.ads-popup:visible').last().evaluate((el) => Boolean(el.closest('.box')));
    must(inBox, 'the list is not inside the box');
    const options = live(section).locator('.box').getByRole('option');
    must(await options.count() === 2, 'expected two options');
    must(await options.evaluateAll((items) => items.every((item) => {
      const frame = item.closest('.box').getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      return rect.height > 0 && rect.top >= frame.top && rect.bottom <= frame.bottom;
    })), 'the scroll box clips the list');
  }),
  'container-3': theme('container'),
  'container-4': rtl('container'),
  'container-5': forced('container'),
  'container-6': zoom('container'),
  'container-7': press('container', async ({ page, section }) => {
    const box = live(section).locator('.box');
    const combobox = box.getByRole('combobox', { name: 'Region' });
    await combobox.click();
    // The field goes to the top edge of the box and the list stays with it, in sight.
    await box.evaluate((element) => { element.scrollTop = 14; });
    await page.waitForTimeout(200);
    must(await shownWhole(box, '.ads-popup-dropdown'), 'the list left what the box shows after a scroll');
    await page.keyboard.press('Escape');
    await box.evaluate((element) => { element.scrollTop = 50; });
    await box.getByRole('button', { name: 'Hint' }).focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await box.evaluate((element) => { element.scrollTop = 50; });
    await page.waitForTimeout(400);
    must(await shownWhole(box, '.ads-popup-tooltip'), 'the box clips the tip of a button at its top');
  }),

  'keys-1': look('keys'),
  'keys-2': press('keys', async ({ section }) => {
    must((await live(section).locator('.ads-btn-round').count()) === 2, 'the buttons are not round');
    must((await live(section).locator('.ads-tag.roomy').count()) === 2, 'the tags lack the class of the key');
    const styles = await live(section).locator('.ads-divider').evaluateAll((all) => all.map((el) => getComputedStyle(el).borderTopStyle));
    must(styles.join() === 'dashed,solid', `the dividers are ${styles}`);
  }),
  'keys-3': theme('keys'),
  'keys-4': rtl('keys'),
  'keys-5': forced('keys'),
  'keys-6': zoom('keys'),

  'get-config-1': look('get-config'),
  'get-config-2': press('get-config', async ({ section }) => {
    await live(section).getByRole('radio', { name: 'small' }).check({ force: true });
    must((await live(section).getByText('Size here: small; direction: ltr').count()) === 1, 'the note did not follow');
    must((await live(section).getByText('Size here: not set; direction: not set').count()) === 1, 'the outside note is wrong');
  }),
  'get-config-3': theme('get-config'),
  'get-config-4': rtl('get-config'),
  'get-config-5': forced('get-config'),
  'get-config-6': zoom('get-config'),

  'static-1': look('static'),
  'static-2': press('static', async ({ page, section }) => {
    await live(section).getByRole('button', { name: 'Delete the draft' }).click();
    const cancel = page.getByRole('alertdialog').getByRole('button', { name: 'Отмена' });
    await cancel.waitFor({ timeout: 5000 });
    must((await cancel.count()) === 1, 'Cancel is not Russian');
    await cancel.click();
    must((await live(section).getByText('Pressed: Cancel').count()) === 1, 'no answer');
  }),
  'static-3': theme('static'),
  'static-4': rtl('static'),
  'static-5': forced('static'),
  'static-6': zoom('static'),

  'fields-1': look('fields'),
  'fields-2': press('fields', async ({ page, section }) => {
    must((await live(section).locator('.ads-input-filled').count()) >= 1, 'the field is not filled');
    must((await live(section).getByRole('treeitem').count()) === 500, 'expected all 500 tree rows');
    await live(section).getByRole('combobox', { name: 'Size of the shirt' }).click();
    // At 320px the field and the longest option both happen to need 270px.
    const popup = page.locator('.ads-popup:visible').last();
    const minWidth = await popup.evaluate((el) => getComputedStyle(el).minWidth);
    must(minWidth === '0px' || minWidth === 'auto', `the field sets a minimum list width of ${minWidth}`);
    const longest = page.getByRole('option', { name: 'Extra large, with a long sleeve and a hood' });
    must(await longest.isVisible(), 'the long option is missing');
    must(await longest.evaluate((el) => el.scrollWidth <= el.clientWidth + 1), 'the long option overflows');
  }),
  'fields-3': theme('fields'),
  'fields-4': rtl('fields'),
  'fields-5': forced('fields'),
  'fields-6': zoom('fields'),

  // ---- the properties: each with scenarios of its own ----
  'p-locale-1': code(`  <ConfigProvider locale={ru}>\n    <Pagination total={30} />\n  </ConfigProvider>`, "  import ru from 'svelte-ant-design/locales/ru';\n", 'ConfigProvider, Pagination', async ({ section }) => {
    must((await section.getByRole('navigation', { name: 'Страницы' }).count()) === 1, 'not Russian');
  }),
  'p-locale-2': code(`  <ConfigProvider locale={{ empty: { description: '' }, pagination: { nextPage: 'Next page, the one that follows the current one in the list of all pages' } }}>\n    <Empty />\n    <Pagination total={30} />\n  </ConfigProvider>`, '', 'ConfigProvider, Empty, Pagination', async ({ section }) => {
    await inside(section);
    must((await section.getByRole('button', { name: /Next page, the one/ }).count()) === 1, 'the long name is lost');
  }),
  'p-locale-3': code(`  <button type="button" onclick={() => (ru = !ru)}>Switch</button>\n  <ConfigProvider locale={ru ? rus : undefined}>\n    <Empty />\n  </ConfigProvider>`, "  import rus from 'svelte-ant-design/locales/ru';\n  let ru = $state(false);\n", 'ConfigProvider, Empty', async ({ section }) => {
    for (let i = 0; i < 5; i += 1) await section.getByRole('button', { name: 'Switch' }).click();
    must((await section.getByText('Нет данных').count()) === 1, 'not Russian after five changes');
  }),

  'p-direction-1': code(`  <ConfigProvider direction="rtl">\n    <Input prefix="@" aria-label="Name" />\n  </ConfigProvider>`, '', 'ConfigProvider, Input', async ({ section }) => {
    const dir = await section.getByRole('textbox', { name: 'Name' }).evaluate((el) => getComputedStyle(el).direction);
    must(dir === 'rtl', dir);
  }),
  'p-direction-2': code(`  <ConfigProvider direction="rtl">\n    <Tooltip title="Saved two minutes ago by the editor of the issue, before the review" open>\n      <button type="button">Status</button>\n    </Tooltip>\n  </ConfigProvider>`, '', 'ConfigProvider, Tooltip', async ({ scope, section }) => {
    must((await scope.locator('.ads-popup[dir="rtl"]').count()) >= 1, 'the tip has no rtl');
    await inside(section);
  }),
  'p-direction-3': code(`  <button type="button" onclick={() => (rtl = !rtl)}>Turn</button>\n  <ConfigProvider direction={rtl ? 'rtl' : 'ltr'}>\n    <Select open value="a" options={[{ label: 'A', value: 'a' }]} aria-label="Pick" />\n  </ConfigProvider>`, '  let rtl = $state(false);\n', 'ConfigProvider, Select', async ({ scope, section }) => {
    // A pointer press outside dismisses Select. Activate the control with the keyboard instead.
    const panel = scope.locator('.ads-popup:visible');
    must(await panel.getAttribute('dir', { timeout: 3000 }) === 'ltr', 'unexpected initial dir');
    await section.getByRole('button', { name: 'Turn' }).press('Enter');
    must(await section.getByRole('combobox').getAttribute('aria-expanded') === 'true', 'the list closed');
    must(await panel.getAttribute('dir', { timeout: 3000 }) === 'rtl', 'the open list did not update dir');
  }),

  'p-componentSize-1': code(`  <ConfigProvider componentSize="large">\n    <Button>Go</Button>\n  </ConfigProvider>`, '', 'Button, ConfigProvider', async ({ section }) => {
    must((await section.locator('.ads-btn-large').count()) === 1, 'not large');
  }),
  'p-componentSize-2': code(`  <ConfigProvider componentSize="large">\n    <Switch aria-label="On" />\n    <Card title="No large card">Body</Card>\n  </ConfigProvider>`, '', 'Card, ConfigProvider, Switch', async ({ section }) => {
    must(await section.getByRole('switch').isVisible() && (await section.locator('.ads-switch-small').count()) === 0, 'the switch changed');
    must(await section.locator('.ads-card:not(.ads-card-small)').isVisible(), 'the card changed');
    await inside(section);
  }),
  'p-componentSize-3': code(`  <ConfigProvider componentSize="small">\n    <SpaceCompact size="large">\n      <Button>Joined</Button>\n    </SpaceCompact>\n  </ConfigProvider>`, '', 'Button, ConfigProvider, SpaceCompact', async ({ section }) => {
    must((await section.locator('.ads-btn-large').count()) === 1, 'the block does not win');
  }),

  'p-componentDisabled-1': code(`  <ConfigProvider componentDisabled>\n    <Input aria-label="Name" />\n  </ConfigProvider>`, '', 'ConfigProvider, Input', async ({ section }) => {
    must(await section.getByRole('textbox', { name: 'Name' }).isDisabled(), 'enabled');
  }),
  'p-componentDisabled-2': code(`  <button type="button">Start</button>\n  <ConfigProvider componentDisabled>\n    <Input aria-label="Name" />\n    <Input aria-label="Own" disabled={false} />\n  </ConfigProvider>`, '', 'ConfigProvider, Input', async ({ section }) => {
    const disabled = section.getByRole('textbox', { name: 'Name' });
    const own = section.getByRole('textbox', { name: 'Own' });
    must(await disabled.isDisabled(), 'the first field is enabled');
    must(await own.isEnabled(), 'the own false lost');
    await section.getByRole('button', { name: 'Start' }).press('Tab');
    must(await own.evaluate((el) => el === document.activeElement), 'Tab did not skip the disabled field');
  }),
  'p-componentDisabled-3': code(`  <button type="button" onclick={() => (off = !off)}>Toggle</button>\n  <ConfigProvider componentDisabled={off}>\n    <Checkbox>Send</Checkbox>\n  </ConfigProvider>`, '  let off = $state(false);\n', 'Checkbox, ConfigProvider', async ({ section }) => {
    for (let i = 0; i < 3; i += 1) await section.getByRole('button', { name: 'Toggle' }).click();
    must(await section.getByRole('checkbox', { name: 'Send' }).isDisabled(), 'not disabled after three toggles');
  }),

  'p-theme-1': code(`  <ConfigProvider theme={{ token: { colorPrimary: '#00b96b' } }}>\n    <Button type="primary">Go</Button>\n  </ConfigProvider>`, '', 'Button, ConfigProvider', async ({ section }) => {
    const color = await section.locator('.ads-btn').evaluate((el) => getComputedStyle(el).backgroundColor);
    must(color === 'rgb(0, 185, 107)', color);
  }),
  'p-theme-2': code(`  <ConfigProvider theme={{ token: { borderRadius: 0, fontSize: 30 } }}>\n    <Button style="white-space: normal; height: auto">A very long label of a button that should wrap or stay inside</Button>\n  </ConfigProvider>`, '', 'Button, ConfigProvider', async ({ section }) => {
    const radius = await section.locator('.ads-btn').evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
    must(radius === '0px', radius);
    must(await section.locator('.ads-btn').evaluate((el) => getComputedStyle(el).fontSize === '30px'), 'font size lost');
    await inside(section);
  }),
  'p-theme-3': code(`  <button type="button" onclick={() => (dark = !dark)}>Dark</button>\n  <ConfigProvider theme={{ algorithm: dark ? 'dark' : undefined }}>\n    <Select open value="a" options={[{ label: 'A', value: 'a' }]} aria-label="Pick" />\n  </ConfigProvider>`, '  let dark = $state(false);\n', 'ConfigProvider, Select', async ({ scope, section }) => {
    // A pointer press outside dismisses Select. Activate the control with the keyboard instead.
    const panel = scope.locator('.ads-popup:visible');
    must(await panel.getAttribute('data-ads-theme', { timeout: 3000 }) === 'inherit', 'unexpected initial data-ads-theme');
    await section.getByRole('button', { name: 'Dark' }).press('Enter');
    must(await section.getByRole('combobox').getAttribute('aria-expanded') === 'true', 'the list closed');
    must(await panel.getAttribute('data-ads-theme', { timeout: 3000 }) === 'dark', 'the open list did not update data-ads-theme');
  }),

  'p-container-1': code(`  <div class="box" bind:this={box} style="position: relative; height: 120px; overflow: auto">\n    <ConfigProvider container={box}>\n      <Select open value="a" options={[{ label: 'A', value: 'a' }]} aria-label="Pick" />\n    </ConfigProvider>\n  </div>`, '  let box = $state<HTMLElement>();\n', 'ConfigProvider, Select', async ({ scope }) => {
    must(await scope.locator('.ads-popup:visible').last().evaluate((el) => Boolean(el.closest('.box'))), 'not in the box');
  }),
  'p-container-2': code(`  <div class="box" bind:this={box} style="position: relative; height: 120px; overflow: auto">\n    <ConfigProvider container={() => box ?? document.body}>\n      <Tooltip title="Tip" open>\n        <button type="button">Help</button>\n      </Tooltip>\n    </ConfigProvider>\n  </div>`, '  let box = $state<HTMLElement>();\n', 'ConfigProvider, Tooltip', async ({ scope }) => {
    must(await scope.locator('.ads-popup:visible').last().evaluate((el) => Boolean(el.closest('.box'))), 'not in the box');
    must(await shownWhole(scope.locator('.box'), '.ads-popup'), 'the box clips the tip');
  }),
  'p-container-3': code(`  <div class="box" bind:this={box} style="position: relative; height: 120px; overflow: auto">\n    <ConfigProvider container={box}>\n      <Select open container={() => document.body} value="a" options={[{ label: 'A', value: 'a' }]} aria-label="Pick" />\n    </ConfigProvider>\n  </div>`, '  let box = $state<HTMLElement>();\n', 'ConfigProvider, Select', async ({ scope }) => {
    must(!(await scope.locator('.ads-popup:visible').last().evaluate((el) => Boolean(el.closest('.box')))), 'the own container lost');
  }),

  'p-renderEmpty-1': code(`  {#snippet empty(name: string)}\n    <span class="mine">{name}</span>\n  {/snippet}\n  <ConfigProvider renderEmpty={empty}>\n    <Table columns={[{ title: 'A', dataIndex: 'a', key: 'a' }]} dataSource={[]} />\n  </ConfigProvider>`, '', 'ConfigProvider, Table', async ({ section }) => {
    must((await section.locator('.mine').textContent()) === 'Table', 'no snippet');
  }),
  'p-renderEmpty-2': code(`  {#snippet empty(name: string)}\n    <span class="mine">{name}</span>\n  {/snippet}\n  <ConfigProvider renderEmpty={empty}>\n    <Table columns={[{ title: 'A', dataIndex: 'a', key: 'a' }]} dataSource={[]} locale={{ emptyText: 'Own text' }} />\n  </ConfigProvider>`, '', 'ConfigProvider, Table', async ({ section }) => {
    must((await section.getByText('Own text').count()) === 1 && (await section.locator('.mine').count()) === 0, 'the own text lost');
  }),
  'p-renderEmpty-3': code(`  {#snippet empty(name: string)}\n    <span class="mine">{name}</span>\n  {/snippet}\n  <ConfigProvider renderEmpty={empty}>\n    <Select open options={[]} aria-label="Pick" />\n  </ConfigProvider>`, '', 'ConfigProvider, Select', async ({ scope }) => {
    must((await scope.locator('.mine').first().textContent()) === 'Select', 'no snippet in the list');
  }),

  'p-virtual-1': code(`  <ConfigProvider virtual={false}>\n    <Tree height={100} defaultExpandAll treeData={nodes} aria-label="Nodes" />\n  </ConfigProvider>`, "  const nodes = Array.from({ length: 200 }, (_, i) => ({ key: String(i), title: 'Node ' + i }));\n", 'ConfigProvider, Tree', async ({ section }) => {
    must((await section.getByRole('treeitem').count()) === 200, 'not every row');
  }),
  'p-virtual-2': code(`  <ConfigProvider virtual={false}>\n    <Tree height={100} virtual treeData={nodes} aria-label="Nodes" />\n  </ConfigProvider>`, "  const nodes = Array.from({ length: 200 }, (_, i) => ({ key: String(i), title: 'Node ' + i }));\n", 'ConfigProvider, Tree', async ({ section }) => {
    const count = await section.getByRole('treeitem').count();
    must(count > 0 && count < 200, 'the own virtual lost');
  }),
  'p-virtual-3': code(`  <ConfigProvider virtual={true}>\n    <Tree height={100} treeData={nodes} aria-label="Nodes" />\n  </ConfigProvider>`, "  const nodes = Array.from({ length: 200 }, (_, i) => ({ key: String(i), title: 'Node ' + i }));\n", 'ConfigProvider, Tree', async ({ section }) => {
    const count = await section.getByRole('treeitem').count();
    must(count > 0 && count < 200, 'true is not the default virtual list');
  }),

  'p-popupMatchSelectWidth-1': code(`  <ConfigProvider popupMatchSelectWidth={false}>\n    <Select open value="s" options={[{ label: 'S', value: 's' }, { label: 'Extra large, with a hood', value: 'x' }]} aria-label="Pick" style="width: 80px" />\n  </ConfigProvider>`, '', 'ConfigProvider, Select', async ({ scope }) => {
    const width = await scope.locator('.ads-popup:visible').last().evaluate((el) => el.getBoundingClientRect().width);
    must(width > 80, `${width}`);
  }),
  'p-popupMatchSelectWidth-2': code(`  <ConfigProvider popupMatchSelectWidth={0}>\n    <Select value="s" options={[{ label: 'S', value: 's' }]} aria-label="Zero" />\n  </ConfigProvider>\n  <ConfigProvider popupMatchSelectWidth={-40}>\n    <Select value="s" options={[{ label: 'S', value: 's' }]} aria-label="Negative" />\n  </ConfigProvider>`, '', 'ConfigProvider, Select', async ({ scope, section }) => {
    for (const name of ['Zero', 'Negative']) {
      const field = section.getByRole('combobox', { name });
      await field.click({ timeout: 3000 });
      const popup = scope.locator('.ads-popup:visible');
      await popup.waitFor({ timeout: 3000 });
      must(await popup.evaluate((el) => el.getBoundingClientRect().width > 0), `${name} collapsed the list`);
      await field.press('Escape');
      await popup.waitFor({ state: 'hidden', timeout: 3000 });
    }
    await inside(section);
  }),
  'p-popupMatchSelectWidth-3': code(`  <ConfigProvider popupMatchSelectWidth={1000000}>\n    <Select open value="s" options={[{ label: 'S', value: 's' }]} aria-label="Huge" />\n  </ConfigProvider>`, '', 'ConfigProvider, Select', async ({ scope }) => {
    const [left, right, view] = await scope.locator('.ads-popup:visible').last().evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return [rect.left, rect.right, window.innerWidth];
    });
    must(left >= -1 && right <= view + 1, `the list goes past the window: ${left}..${right} of ${view}`);
  }),

  'p-variant-1': code(`  <ConfigProvider variant="underlined">\n    <Input aria-label="Name" />\n  </ConfigProvider>`, '', 'ConfigProvider, Input', async ({ section }) => {
    must((await section.locator('.ads-input-underlined').count()) === 1, 'not underlined');
  }),
  'p-variant-2': code(`  <ConfigProvider variant="borderless">\n    <Input aria-label="Own" variant="outlined" />\n    <Select aria-label="Pick" options={[]} />\n  </ConfigProvider>`, '', 'ConfigProvider, Input, Select', async ({ section }) => {
    must((await section.locator('.ads-input-outlined').count()) === 1 && (await section.locator('.ads-select-borderless').count()) === 1, 'wrong looks');
  }),
  'p-variant-3': code(`  <ConfigProvider variant="filled" componentDisabled>\n    <Input aria-label="Name" />\n  </ConfigProvider>`, '', 'ConfigProvider, Input', async ({ section }) => {
    must((await section.locator('.ads-input-filled').count()) === 1, 'not filled');
    must(await section.getByRole('textbox', { name: 'Name' }).isDisabled(), 'not disabled');
  }),

  // ---- the function ----
  'm-getConfig-1': press('get-config', async ({ section }) => {
    must((await live(section).getByText('Size here: large; direction: ltr').count()) === 1, 'not large');
  }),
  'm-getConfig-2': press('get-config', async ({ section }) => {
    for (const size of ['small', 'medium', 'large', 'small']) await live(section).getByRole('radio', { name: size }).check({ force: true });
    must((await live(section).getByText('Size here: small; direction: ltr').count()) === 1, 'did not follow quick changes');
  }),
  'm-getConfig-3': press('get-config', async ({ page, section }) => {
    const group = live(section);
    const large = group.getByRole('radio', { name: 'large' });
    must(await large.isChecked(), 'expected large initially');
    await large.press('ArrowLeft');
    must(await group.getByRole('radio', { name: 'medium' }).isChecked(), 'the arrow did not select medium');
    must(await group.getByText('Size here: medium; direction: ltr').isVisible(), 'the note did not follow');
    await page.keyboard.press('ArrowRight');
    must(await large.isChecked() && await group.getByText('Size here: large; direction: ltr').isVisible(), 'did not return to large');
  })
};
