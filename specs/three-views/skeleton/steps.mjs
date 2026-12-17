// The steps of the scenarios of Skeleton (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two that differ most.
const TWO = ['320-dark', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}`);
const live = (section) => section.locator('.demo-pre');

const look = (block, run = async () => {}) => ({ block, views: TWO, run });
const theme = (block) => look(block, ({ page, view }) => page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark'));
const rtl = (block) => look(block, async ({ section }) => {
  await live(section).evaluate((element) => element.setAttribute('dir', 'rtl'));
  // Beside an avatar the text stands on its left now.
  const wrong = await live(section).locator('.ads-skeleton-header + .ads-skeleton-section').evaluateAll((all) => all.filter((one) => one.getBoundingClientRect().left > one.previousElementSibling.getBoundingClientRect().left).length);
  same(wrong, 0);
});
const forced = (block) => look(block, async ({ page, section }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const outlines = await live(section).locator('.ads-skeleton-shape').evaluateAll((all) => all.map((one) => getComputedStyle(one).outlineStyle));
  must(outlines.every((one) => one === 'solid'), 'a shape has no outline');
});
const zoom = (block) => look(block, async ({ page, view }) => {
  await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
});

// ---- Scenarios with a code of their own, run in the playground ----
// The playground runs a production build: a wrong value gives the default there. The error is held by the unit tests.

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, Skeleton, SkeletonAvatar, SkeletonButton, SkeletonImage, SkeletonInput, SkeletonNode } from 'svelte-ant-design';
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 16px; box-sizing: border-box; width: 100%; max-width: 480px; padding: 8px; }
</style>`;
const value = (markup, script, run) => ({ code: svelte(markup, script), views: VALUES, forced: true, run });
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <Button onclick={() => (on = !on)}>turn</Button>';
const press = async (section, times = 1) => {
  await section.getByRole('button', { name: 'turn' }).evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await section.page().waitForTimeout(120);
};
const sizes = (section, selector = '.ads-skeleton-shape') => section.locator(selector).evaluateAll((all) => all.map((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));
const widths = async (section, selector = '.ads-skeleton-shape') => (await sizes(section, selector)).map(([w]) => w);
const count = (section, selector) => section.locator(selector).count();
/** The heights of the controls: a screen under 400 px has smaller ones. */
const height = (view) => (view.width < 400 ? { large: 36, medium: 28, small: 24 } : { large: 40, medium: 32, small: 24 });
const inside = async (section) => {
  const past = await section.locator('.ads-skeleton, .ads-skeleton-shape').evaluateAll((all) => {
    const box = document.querySelector('.list').getBoundingClientRect();
    return all.filter((one) => one.getBoundingClientRect().right > box.right + 0.5 || one.getBoundingClientRect().left < box.left - 0.5).length;
  });
  same(past, 0);
};

/** `active` of one component: turned quickly, and in RTL; the size never changes. */
const activeLive = (tag) => value(`  <${tag} active={on} />${BUTTON}`, TURN, async ({ section }) => {
  const before = await sizes(section);
  must((await count(section, '.ads-skeleton-active')) > 0, 'not active');
  await press(section, 21);
  same(await count(section, '.ads-skeleton-active'), 0);
  same(await sizes(section), before);
});
const activeOdd = (tag) => value(`  <div dir="rtl" style="width: 100%"><${tag} active={'yes' as never} /></div>\n  <${tag} active={undefined} />\n  <${tag} active={null as never} />`, '', async ({ page, section, view }) => {
  if (!view.forced) await page.emulateMedia({ reducedMotion: 'no-preference' });
  const names = await section.locator('.ads-skeleton-shape').evaluateAll((all) => all.map((one) => [getComputedStyle(one).animationName !== 'none', !!one.closest('[dir=rtl]'), getComputedStyle(one).animationDirection]));
  for (const [runs, mirrored, way] of names) {
    same(runs, mirrored && !view.forced);
    same(way, mirrored ? 'reverse' : 'normal');
  }
});
/** The three sizes one after another, with the aliases. */
const sizeLive = (tag, ratio) => value(`  <${tag} size={all[n % 5]} />\n  <Button onclick={() => (n += 1)}>turn</Button>`, "  const all = ['large', 'medium', 'small', 'middle', 'default'] as const;\n  let n = $state(0);\n", async ({ section, view }) => {
  const h = height(view);
  for (const one of ['large', 'medium', 'small', 'medium', 'medium', 'large']) {
    same(await sizes(section), [[h[one] * ratio, h[one]]]);
    await press(section);
  }
});
const sizeWrong = (tag) => value(`  <${tag} size={'huge' as never} />\n  <${tag} size={undefined} />`, '', async ({ section, view }) => {
  same((await sizes(section)).map(([, h]) => h), [height(view).medium, height(view).medium]);
});
const blockLive = (tag) => value(`  <${tag} block={on} />${BUTTON}`, TURN, async ({ section }) => {
  const full = await section.locator('.list').evaluate((list) => list.clientWidth - 16);
  same(await widths(section), [full]);
  await press(section);
  must((await widths(section))[0] < full, 'still as wide as the container');
});
const blockRtl = (tag, extra = '') => value(`  <div dir="rtl" style="width: 120px"><${tag} block size="large" />${extra}</div>`, '', async ({ section }) => {
  same((await widths(section))[0], 120);
  await inside(section);
});

const LONG = 'A long text that takes all the room there is in the row and pushes its neighbours to the side as far as it can go';
/** Where the words of a line start, under the top of the line. */
const words = (section) => section.locator('.words').evaluateAll((all) => all.map((one) => {
  const range = document.createRange();
  range.selectNodeContents([...one.childNodes].find((node) => node.nodeType === 3 && node.textContent.trim()));
  return range.getBoundingClientRect().top - one.getBoundingClientRect().top;
}));

const typicalShapes = async ({ section, view }) => {
  const demo = live(section);
  const h = height(view);
  await demo.getByRole('switch', { name: 'Block' }).click();
  await demo.getByRole('switch', { name: 'Active' }).click();
  await demo.getByText('large', { exact: true }).click();
  same(await count(demo, '.ads-skeleton-active'), 3);
  const [button, avatar, input] = await sizes(demo);
  same([button[1], avatar[0], avatar[1], input[1]], [h.large, h.large, h.large, h.large]);
  same(button[0], input[0]);
};

export default {
  'basic-1': look('basic', async ({ section }) => same(await count(live(section), '.ads-skeleton-line'), 3)),
  'basic-2': look('basic', async ({ section }) => {
    const [title, first, , last] = await widths(live(section));
    must(Math.abs(title / first - 0.38) < 0.01 && Math.abs(last / first - 0.61) < 0.01, `${title}, ${first}, ${last}`);
  }),
  'basic-3': theme('basic'),
  'basic-4': rtl('basic'),
  'basic-5': forced('basic'),
  'basic-6': zoom('basic'),
  'avatar-1': look('avatar'),
  'avatar-2': look('avatar', async ({ section, view }) => {
    const large = height(view).large;
    same(await sizes(live(section), '.ads-skeleton-avatar'), [[large, large], [64, 64], [large, large]]);
    same(await count(live(section), '.ads-skeleton-avatar.ads-skeleton-square'), 2);
  }),
  'avatar-3': theme('avatar'),
  'avatar-4': rtl('avatar'),
  'avatar-5': forced('avatar'),
  'avatar-6': zoom('avatar'),
  'active-1': look('active', async ({ page, section }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await live(section).locator('.ads-skeleton-active').evaluateAll((all) => all.forEach((one) => { const [light] = one.getAnimations(); light.pause(); light.currentTime = 700; }));
  }),
  'active-2': look('active', async ({ section }) => {
    same(await live(section).locator('.ads-skeleton-active').evaluateAll((all) => all.map((one) => getComputedStyle(one).backgroundImage)), ['none', 'none', 'none', 'none']);
  }),
  'active-3': theme('active'),
  'active-4': rtl('active'),
  'active-5': forced('active'),
  'active-6': zoom('active'),
  'lines-1': look('lines'),
  'lines-2': look('lines', async ({ section }) => {
    const all = await widths(live(section));
    same([all[0], all[7]], [120, 160]);
    same(await count(live(section), '.ads-skeleton-round'), 3);
  }),
  'lines-3': theme('lines'),
  'lines-4': rtl('lines'),
  'lines-5': forced('lines'),
  'lines-6': zoom('lines'),
  'shapes-1': look('shapes', typicalShapes),
  'shapes-2': look('shapes', async ({ section, view }) => {
    const demo = live(section);
    const h = height(view).medium;
    await demo.getByRole('radiogroup', { name: 'Shape of the avatar' }).getByText('square').click();
    for (const [name, width] of [['square', h], ['round', h * 2], ['circle', h], ['default', h * 2]]) {
      await demo.getByRole('radiogroup', { name: 'Shape of the button' }).getByText(name, { exact: true }).click();
      same(await sizes(demo, '.ads-skeleton-button'), [[width, h]]);
    }
    same(await count(demo, '.ads-skeleton-avatar.ads-skeleton-square'), 1);
  }),
  'shapes-3': theme('shapes'),
  'shapes-4': rtl('shapes'),
  'shapes-5': look('shapes', async ({ page, section, focus }) => {
    const demo = live(section);
    await focus(demo.getByRole('switch', { name: 'Block' }));
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowRight');
    same(await count(demo, '.ads-skeleton-block'), 2);
    same(await count(demo, '.ads-skeleton-button.ads-skeleton-small'), 1);
  }),
  'shapes-6': forced('shapes'),
  'shapes-7': zoom('shapes'),
  'node-1': look('node'),
  'node-2': look('node', async ({ section }) => same(await sizes(live(section)), [[96, 96], [160, 64], [96, 96]])),
  'node-3': theme('node'),
  'node-4': rtl('node'),
  'node-5': forced('node'),
  'node-6': zoom('node'),
  'loading-1': look('loading', async ({ section }) => {
    const demo = live(section);
    const button = demo.getByRole('button');
    const before = await button.evaluate((one) => one.getBoundingClientRect().top);
    await button.click();
    await demo.locator('.ads-skeleton').waitFor();
    must(Math.abs((await button.evaluate((one) => one.getBoundingClientRect().top)) - before) < 1, 'the button moved');
  }),
  'loading-2': look('loading', async ({ section }) => {
    const demo = live(section);
    await demo.getByRole('button').click();
    await demo.locator('.ads-skeleton').waitFor();
    same(await demo.locator('section').getAttribute('aria-busy'), 'true');
    await demo.getByRole('heading').waitFor();
    same([await demo.locator('section').getAttribute('aria-busy'), await count(demo, '.ads-skeleton')], ['false', 0]);
  }),
  'loading-3': theme('loading'),
  'loading-4': look('loading', async ({ section }) => {
    const demo = live(section);
    await demo.getByRole('button').evaluate((button) => { for (let i = 0; i < 15; i++) button.click(); });
    await demo.locator('.ads-skeleton').waitFor();
    same(await count(demo, '.ads-skeleton'), 1);
    await demo.getByRole('heading').waitFor();
  }),
  'loading-5': look('loading', async ({ page, section, focus }) => {
    await focus(live(section).getByRole('button'));
    await page.keyboard.press('Enter');
    await live(section).locator('.ads-skeleton').waitFor();
  }),
  'loading-6': zoom('loading'),
  'list-1': look('list', async ({ section }) => same(await count(live(section), '.ads-skeleton'), 3)),
  'list-2': look('list', async ({ section }) => {
    const heights = () => live(section).locator('li').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height)));
    const before = await heights();
    await live(section).getByRole('switch').click();
    same(await count(live(section), '.ads-skeleton'), 0);
    same(await heights(), before);
  }),
  'list-3': theme('list'),
  'list-4': rtl('list'),
  'list-5': look('list', async ({ section }) => {
    await live(section).getByRole('switch').evaluate((one) => { for (let i = 0; i < 21; i++) one.click(); });
    await section.page().waitForTimeout(400);
    same([await count(live(section), '.ads-skeleton'), await count(live(section), '.person')], [0, 3]);
  }),
  'list-6': forced('list'),
  'list-7': zoom('list'),
  'semantic-1': look('semantic'),
  'semantic-2': look('semantic', async ({ section }) => {
    same(await count(live(section), '.ads-skeleton.card'), 1);
    same(await live(section).locator('.ads-skeleton-title').nth(1).evaluate((one) => [getComputedStyle(one).backgroundColor, getComputedStyle(one).height]), ['rgb(145, 202, 255)', '20px']);
  }),
  'semantic-3': theme('semantic'),
  'semantic-4': rtl('semantic'),
  'semantic-5': forced('semantic'),
  'semantic-6': zoom('semantic'),

  'p-loading-live': value(`  <Skeleton loading={on}>\n    <p class="text">Loaded</p>\n  </Skeleton>${BUTTON}`, TURN, async ({ section }) => {
    same([await count(section, '.ads-skeleton'), await count(section, '.text')], [1, 0]);
    await press(section, 21);
    same([await count(section, '.ads-skeleton'), await count(section, '.text')], [0, 1]);
  }),
  'p-loading-odd': value("  <Skeleton loading={undefined}><p>one</p></Skeleton>\n  <Skeleton loading={null as never}><p>two</p></Skeleton>\n  <Skeleton loading={false} />", '', async ({ section }) => {
    same([await count(section, '.ads-skeleton'), await section.locator('p').allTextContents()], [1, ['two']]);
  }),
  'p-active-live': activeLive('Skeleton'),
  'p-active-odd': activeOdd('Skeleton'),
  'p-avatar-live': value(`  <Skeleton avatar={on ? { size: 0 } : { size: 120, shape: 'square' }} />${BUTTON}`, TURN, async ({ section }) => {
    same(await sizes(section, '.ads-skeleton-avatar'), [[0, 0]]);
    await press(section);
    same(await sizes(section, '.ads-skeleton-avatar'), [[120, 120]]);
    await inside(section);
  }),
  'p-avatar-wrong': value(`  <Skeleton avatar={{ size: -40 }} />\n  <Skeleton avatar={{ shape: 'star' as never }} />\n  <Skeleton avatar={{}} />\n  <Skeleton avatar={null as never} />`, '', async ({ section }) => {
    same([await count(section, '.ads-skeleton'), await count(section, '.ads-skeleton-avatar.ads-skeleton-large.ads-skeleton-circle')], [4, 3]);
  }),
  'p-title-width': value('  <Skeleton title={{ width: 1000000 }} paragraph={false} />\n  <Skeleton title={{ width: 0 }} paragraph={false} />\n  <Skeleton avatar title={{ width: 1000000 }} />', '', async ({ section }) => {
    const all = await widths(section, '.ads-skeleton-title');
    same(all[1], 0);
    await inside(section);
  }),
  'p-title-live': value(`  <div dir="rtl" style="width: 100%"><Skeleton title={on ? { width: '50%' } : false} /></div>${BUTTON}`, TURN, async ({ section }) => {
    same([await count(section, '.ads-skeleton-title'), await count(section, '.ads-skeleton-line')], [1, 3]);
    await press(section);
    same([await count(section, '.ads-skeleton-title'), await count(section, '.ads-skeleton-line')], [0, 2]);
  }),
  'p-paragraph-many': value("  <Skeleton paragraph={{ rows: 30, width: [1000000, '50%', 'nonsense', -20] }} />", '', async ({ section }) => {
    same(await count(section, '.ads-skeleton-line'), 30);
    await inside(section);
  }),
  'p-paragraph-wrong': value(`  <Skeleton paragraph={{ rows: -1 }} />\n  <Skeleton paragraph={{ rows: 2.5 }} />\n  <Skeleton paragraph={{ rows: 0 }} />\n  <Skeleton paragraph={{ width: [] }} />`, '', async ({ section }) => {
    same([await count(section, '.ads-skeleton-title'), await count(section, '.ads-skeleton-line')], [4, 9]);
  }),
  'p-round-live': value(`  <Skeleton round={on} avatar={{ shape: 'square' }} />${BUTTON}`, TURN, async ({ section }) => {
    same(await count(section, '.ads-skeleton-round'), 3);
    const before = await sizes(section);
    await press(section);
    same(await count(section, '.ads-skeleton-round'), 0);
    same(await sizes(section), before);
  }),
  'p-round-rtl': value('  <div dir="rtl" style="width: 60px"><Skeleton round active paragraph={{ width: 4 }} /></div>', '', async ({ section }) => {
    same((await widths(section)).at(-1), 4);
    await inside(section);
  }),
  'p-children-empty': value("  <Skeleton loading={false}>{''}</Skeleton>\n  <Skeleton loading={false} class=\"never\" />\n  <span class=\"after\">children are empty above</span>", '', async ({ section }) => same([await count(section, '.ads-skeleton'), await count(section, '.after')], [0, 1])),
  'p-children-long': value(`  <Skeleton loading={on}>\n    <!-- children --><p class="text" style="overflow-wrap: anywhere; min-width: 0; margin: 0">{'a word without spaces'.replaceAll(' ', '').repeat(20)}</p>\n  </Skeleton>${BUTTON}`, TURN, async ({ section }) => {
    await press(section);
    same(await count(section, '.text'), 1);
  }),
  'p-class-live': value(`  <Skeleton avatar classNames={on ? { root: 'a', avatar: 'b', title: '' } : undefined} />${BUTTON}`, TURN, async ({ section }) => {
    same([await count(section, '.a'), await count(section, '.b')], [1, 1]);
    await press(section);
    same([await count(section, '.a'), await count(section, '.b')], [0, 0]);
  }),
  'p-class-wrong': value("  <Skeleton classNames={{ nothing: 'x', header: 'y' } as never} />", '', async ({ section }) => same([await count(section, '.x'), await count(section, '.y'), await count(section, '.ads-skeleton')], [0, 0, 1])),
  'p-styles-colors': value("  <Skeleton avatar styles={{ avatar: { 'background-color': 'transparent', border: '1px solid currentColor' }, title: { 'background-color': 'currentColor' } }} />", '', async ({ section, view }) => {
    if (!view.forced) same(await section.locator('.ads-skeleton-avatar').evaluate((one) => getComputedStyle(one).backgroundColor), 'rgba(0, 0, 0, 0)');
    const h = height(view).large;
    same(await sizes(section, '.ads-skeleton-avatar'), [[h, h]]);
  }),
  'p-styles-live': value(`  <Skeleton styles={on ? { title: { width: '40px', height: '' } } : { title: { width: 'nope' } }} />${BUTTON}`, TURN, async ({ section }) => {
    same(await sizes(section, '.ads-skeleton-title'), [[40, 16]]);
    await press(section);
    await inside(section);
  }),

  'b-active-live': activeLive('SkeletonButton'),
  'b-active-odd': activeOdd('SkeletonButton'),
  'b-size-live': sizeLive('SkeletonButton', 2),
  'b-size-wrong': sizeWrong('SkeletonButton'),
  'b-shape-live': value("  <SkeletonButton shape={all[n % 4]} size=\"large\" />\n  <Button onclick={() => (n += 1)}>turn</Button>", "  const all = ['default', 'circle', 'round', 'square'] as const;\n  let n = $state(0);\n", async ({ section, view }) => {
    const h = height(view).large;
    for (const width of [h * 2, h, h * 2, h]) {
      same(await sizes(section), [[width, h]]);
      await press(section);
    }
  }),
  'b-shape-wrong': value(`  <SkeletonButton shape={'star' as never} />\n  <SkeletonButton shape={undefined} />\n  <div dir="rtl"><SkeletonButton shape="round" active /></div>`, '', async ({ section }) => same([await count(section, '.ads-skeleton-default'), await count(section, '.ads-skeleton-round')], [2, 1])),
  'b-block-live': blockLive('SkeletonButton'),
  'b-block-rtl': blockRtl('SkeletonButton'),

  'a-active-live': activeLive('SkeletonAvatar'),
  'a-active-odd': activeOdd('SkeletonAvatar'),
  'a-size-numbers': value(`  <SkeletonAvatar size={0} />\n  <SkeletonAvatar size={-8} />\n  <div style="height: 80px; width: 100%; overflow: hidden"><SkeletonAvatar size={1000000} /></div>\n  <SkeletonAvatar size={12.5} />`, '', async ({ section, view }) => {
    const all = await sizes(section);
    const h = height(view).medium;
    same(all.slice(0, 2), [[0, 0], [h, h]]);
    await inside(section);
  }),
  'a-size-live': sizeLive('SkeletonAvatar', 1),
  'a-shape-live': value(`  <SkeletonAvatar shape={on ? 'circle' : 'square'} size={64} />${BUTTON}`, TURN, async ({ section }) => {
    const radius = () => section.locator('.ads-skeleton-avatar').evaluate((one) => getComputedStyle(one).borderTopLeftRadius);
    same(await radius(), '50%');
    await press(section);
    same([await radius(), await sizes(section)], ['6px', [[64, 64]]]);
  }),
  'a-shape-wrong': value(`  <SkeletonAvatar shape={'round' as never} />\n  <SkeletonAvatar shape={undefined} />`, '', async ({ section }) => same(await count(section, '.ads-skeleton-circle'), 2)),

  'i-active-live': activeLive('SkeletonInput'),
  'i-active-odd': activeOdd('SkeletonInput'),
  'i-size-live': sizeLive('SkeletonInput', 5),
  'i-size-wrong': sizeWrong('SkeletonInput'),
  'i-block-live': blockLive('SkeletonInput'),
  'i-block-rtl': blockRtl('SkeletonInput'),

  'm-active-live': activeLive('SkeletonImage'),
  'm-active-odd': activeOdd('SkeletonImage'),

  // The shapes in a layout of the page: a crowded row, a low column, a line of text.
  'p-avatar-crowded': value(`  <div class="row" style="display: flex; gap: 12px; width: 100%"><Skeleton avatar={{ size: 64 }} /><span style="flex: none; width: 120px">${LONG}</span></div>\n  <Skeleton avatar={{ size: 900 }} />`, '', async ({ section }) => {
    same((await sizes(section, '.ads-skeleton-avatar'))[0], [64, 64]);
    const right = await section.locator('.list').evaluate((list) => [...list.querySelectorAll('*')].filter((one) => one.getBoundingClientRect().right > list.getBoundingClientRect().right + 0.5).length);
    same(right, 0);
  }),
  'b-block-crowded': value('  <div style="display: flex; gap: 8px; width: 100%"><SkeletonAvatar /><SkeletonButton block /><SkeletonButton /></div>\n  <div style="display: flex; flex-direction: column; width: 100%; height: 20px; margin-bottom: 60px"><SkeletonButton block /><SkeletonButton /></div>', '', async ({ section, view }) => {
    const h = height(view).medium;
    const all = await sizes(section);
    same(all.map(([, one]) => one), [h, h, h, h, h]);
    same([all[0][0], all[2][0]], [h, h * 2]);
    await inside(section);
  }),
  'b-size-words': value(`  {#each ['large', 'medium', 'small'] as const as size (size)}
    <div class="words">Text <SkeletonButton {size} /> goes on</div>
    <div class="words">Text <Button {size}>OK</Button> goes on</div>
  {/each}
  <div class="words" style="font-size: 24px">Text <SkeletonButton size="large" /></div>
  <div class="words" style="font-size: 24px">Text <Button size="large">OK</Button></div>`, '', async ({ section }) => {
    const tops = await words(section);
    for (let i = 0; i < tops.length; i += 2) must(Math.abs(tops[i] - tops[i + 1]) < 1, `the words stand at ${tops[i]} and ${tops[i + 1]}`);
  }),
  'a-size-crowded': value(`  <div style="display: flex; gap: 12px; width: 100%"><SkeletonAvatar size={40} /><span>${LONG}</span></div>\n  <div style="display: flex; gap: 12px; width: 100%"><SkeletonAvatar size="large" /><Skeleton /></div>\n  <div style="display: flex; flex-direction: column; height: 10px; margin-bottom: 60px"><SkeletonAvatar size={60} /></div>`, '', async ({ section, view }) => {
    const h = height(view).large;
    same(await sizes(section, '.ads-skeleton-avatar'), [[40, 40], [h, h], [60, 60]]);
  }),
  'i-size-crowded': value(`  <div style="display: flex; gap: 12px; width: 100%"><SkeletonInput size="small" /><span>${LONG}</span></div>`, '', async ({ section }) => same(await sizes(section), [[120, 24]])),
  'n-children-large': value(`  <SkeletonNode>${LONG}</SkeletonNode>\n  <SkeletonNode><span class="big" style="flex: none; width: 300px; height: 300px; background: #f80"></span></SkeletonNode>\n  <p class="after">children stay inside their boxes</p>`, '', async ({ section }) => {
    same(await sizes(section), [[96, 96], [96, 96]]);
    // What lies under the pointer beside the second box is not its content.
    const over = await section.locator('.ads-skeleton-node').nth(1).evaluate((box) => {
      const r = box.getBoundingClientRect();
      return document.elementFromPoint(r.right + 20, r.top + 40)?.className === 'big';
    });
    same(over, false);
  }),

  'n-active-live': activeLive('SkeletonNode'),
  'n-active-odd': activeOdd('SkeletonNode'),
  'n-children-empty': value("  <SkeletonNode>{''}</SkeletonNode>\n  <SkeletonNode />\n  <SkeletonNode><!-- children -->{'   '}</SkeletonNode>", '', async ({ section }) => same(await sizes(section), [[96, 96], [96, 96], [96, 96]])),
  'n-children-live': value(`  <SkeletonNode>\n    <!-- children -->\n    {#if on}<b>12</b>{:else}<i>a longer text</i>{/if}\n  </SkeletonNode>\n  <div dir="rtl"><SkeletonNode><b>نص</b></SkeletonNode></div>${BUTTON}`, TURN, async ({ section }) => {
    const before = await sizes(section);
    await press(section);
    same(await sizes(section), before);
  })
};
