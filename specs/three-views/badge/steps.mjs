// The steps of the scenarios of Badge (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The example at rest was looked at in all ten views
// (blocks.md), so most scenarios run in the two that differ most.
const TWO = ['320-dark', '1440-light'];
const ALL = undefined;

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}`);
const live = (section) => section.locator('.demo-pre');
/** What a screen reader gets from each badge, and its tooltip. */
const spoken = (section) => live(section).locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector('.ads-badge-spoken')?.textContent ?? null));
const tooltips = (section) => live(section).locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector('.ads-badge-indicator')?.getAttribute('title') ?? null));
const shown = (section) => live(section).locator('.ads-badge-indicator').allTextContents();

const look = (block, views = TWO) => ({ block, views, run: async () => {} });
const theme = (block) => ({
  block,
  views: TWO,
  run: ({ page, view }) => page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark')
});
const rtl = (block) => ({ block, views: TWO, run: ({ section }) => live(section).evaluate((element) => element.setAttribute('dir', 'rtl')) });
const forced = (block) => ({ block, views: TWO, run: ({ page }) => page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' }) });
const zoom = (block) => ({
  block,
  views: TWO,
  run: async ({ page, view }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  }
});

// ---- Scenarios with a code of their own, run in the playground ----

/** The phone in both themes and the desktop; `forced` adds the two light ones in forced colors. */
const VALUES = ['320-light', '320-dark', '1440-light'];
const svelte = (markup, script = '') => `<script lang="ts">
  import { Badge, BadgeRibbon, Button } from 'svelte-ant-design';
  import { StarOutlined } from 'svelte-ant-design/icons';
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px; max-width: 100%; }
  .box { display: block; width: 40px; height: 40px; background: #bbb; }
  .card { box-sizing: border-box; width: 220px; min-height: 64px; padding: 38px 12px 8px; border: 1px solid #999; }
  .picture { display: block; width: 220px; height: 110px; background: linear-gradient(45deg, #fa8c16, #722ed1); }
</style>`;
const BOX = '<span class="box"></span>';
const value = (markup, script, run) => ({ code: svelte(markup, script), views: VALUES, forced: true, run });

/** The text of each mark, `null` where there is none. */
const marks = (section) => section.locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector(':scope > .ads-badge-place .ads-badge-indicator, :scope > .ads-badge-indicator')?.textContent ?? null));
const heard = (section) => section.locator('.ads-badge').evaluateAll((all) => all.map((one) => one.querySelector('.ads-badge-spoken')?.textContent ?? null));
/** The ribbons: the text, and how far each is past its card and how wide the two are. */
const ribbons = (section) => section.locator('.ads-badge-ribbon').evaluateAll((all) => all.map((root) => {
  const strip = root.querySelector(':scope > .ads-badge-ribbon-strip');
  if (!strip) return null;
  const [a, b] = [strip.getBoundingClientRect(), root.getBoundingClientRect()];
  return { text: strip.textContent.trim(), left: Math.round(b.left - a.left), right: Math.round(a.right - b.right), top: Math.round(a.top - b.top), width: Math.round(a.width), card: Math.round(b.width), height: Math.round(a.height) };
}));
/** The contrast of the text on its fill, for each element found; forced colors are the colors of the system. */
const contrasts = (section, selector) => section.locator(selector).evaluateAll((all) => {
  const light = (color) => {
    const [r, g, b, alpha = 1] = color.match(/[\d.]+/g).map(Number);
    if (alpha < 1) return NaN;
    const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  return all.map((one) => {
    const style = getComputedStyle(one);
    const [a, b] = [light(style.color), light(style.backgroundColor)].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
  });
});
const readable = async (section, selector) => {
  const all = await contrasts(section, selector);
  must(all.length && all.every((one) => one >= 2.99), `the contrasts are ${all.map((one) => one.toFixed(2)).join(', ')}`);
};
const boxes = (section, selector) => section.locator(selector).evaluateAll((all) => all.map((one) => { const r = one.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); }));
/** Presses the button once and twenty times more, as fast as a script can: an even number is back at the start. */
const press = async (section, times = 1) => {
  await section.getByRole('button', { name: 'turn' }).evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await section.page().waitForTimeout(120);
};

export default {
  'basic-1': look('basic'),
  'basic-2': { block: 'basic', views: TWO, run: async ({ section }) => {
    same(await spoken(section), ['5', null, '0', null]);
    same(await tooltips(section), ['5', null, '0', null]);
  } },
  'standalone-1': look('standalone'),
  'standalone-2': { block: 'standalone', views: TWO, run: async ({ section }) => {
    await section.getByRole('switch').click();
    same(await shown(section), ['25', '4', '0']);
  } },
  'overflow-1': look('overflow'),
  'overflow-2': { block: 'overflow', views: TWO, run: async ({ section }) => {
    same(await spoken(section), ['99', '100', '99', '1000']);
    same(await tooltips(section), ['99', '100', '99', '1000']);
    same(await shown(section), ['99', '99+', '10+', '999+']);
  } },
  'dot-1': look('dot'),
  'dot-2': { block: 'dot', views: TWO, run: async ({ section }) => same(await spoken(section), ['New notifications', null, null]) },
  'dynamic-1': { block: 'dynamic', views: ALL, run: async ({ section }) => {
    await section.getByRole('button', { name: 'More' }).click();
    await section.getByRole('button', { name: 'More' }).click();
    same(await shown(section), ['7', '']);
  } },
  'dynamic-2': { block: 'dynamic', views: ALL, run: async ({ section }) => {
    for (let i = 0; i < 7; i++) await section.getByRole('button', { name: 'Less' }).click();
    same(await shown(section), ['']);
  } },
  'dynamic-3': { block: 'dynamic', views: TWO, run: async ({ section }) => {
    await section.getByRole('button', { name: 'Random' }).click();
    const before = await shown(section);
    must(Number(before[0]) < 100, `the number is ${before[0]}`);
    await section.getByRole('switch').click();
    must((await live(section).locator('.ads-badge-dot').count()) === 0, 'the dot stays');
    await section.getByRole('switch').click();
    must((await live(section).locator('.ads-badge-dot').count()) === 1, 'the dot does not come back');
    same(await shown(section), before);
  } },
  'dynamic-4': { block: 'dynamic', views: TWO, run: async ({ section }) => {
    await section.getByRole('button', { name: 'More' }).evaluate((button) => { for (let i = 0; i < 15; i++) button.click(); });
    await section.page().waitForTimeout(100);
    same(await shown(section), ['20', '']);
  } },
  'dynamic-5': { block: 'dynamic', views: TWO, run: async ({ page, section, focus }) => {
    await focus(section.getByRole('button', { name: 'More' }));
    await page.keyboard.press('Enter');
    await focus(section.getByRole('switch'));
    await page.keyboard.press('Space');
    same(await shown(section), ['6']);
  } },
  'dynamic-6': { block: 'dynamic', views: TWO, run: async ({ page, section }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const less = section.getByRole('button', { name: 'Less' });
    for (let i = 0; i < 5; i++) await less.evaluate((button) => button.click());
    await page.waitForTimeout(80);
    await section.getByRole('button', { name: 'More' }).evaluate((button) => button.click());
    await page.waitForTimeout(700);
    same(await shown(section), ['1', '']);
    const look = await live(section).locator('.ads-badge-number').evaluate((mark) => [getComputedStyle(mark).opacity, mark.getBoundingClientRect().width]);
    same(look, ['1', 20]);
  } },
  'dynamic-7': forced('dynamic'),
  'link-1': { block: 'link', views: TWO, run: async ({ section }) => {
    must(await section.getByRole('link', { name: 'Inbox 5 unread messages', exact: true }).isVisible(), 'the first name');
    must(await section.getByRole('link', { name: 'Archive 5', exact: true }).isVisible(), 'the second name');
    same(await tooltips(section), ['5 unread messages', null, '5']);
  } },
  'link-2': { block: 'link', views: ALL, run: async ({ section }) => {
    const button = section.getByRole('button', { name: 'Read all' });
    const before = await button.boundingBox();
    await button.click();
    same(await button.boundingBox(), before);
    same(await shown(section), ['5', '5']);
  } },
  'link-3': { block: 'link', views: TWO, run: async ({ page, section, focus }) => {
    await focus(section.getByRole('link', { name: /Inbox/ }));
    await page.keyboard.press('Tab');
    must(await section.getByRole('link', { name: /Archive/ }).evaluate((link) => link === document.activeElement), 'Tab skips the link');
  } },
  'link-4': { block: 'link', views: TWO, run: async ({ page, section, focus }) => {
    const button = section.getByRole('button', { name: 'Read all' });
    await focus(button);
    await page.keyboard.press('Space');
    same(await shown(section), ['5', '5']);
    must(await button.evaluate((element) => element === document.activeElement), 'the focus is lost');
  } },
  'link-5': forced('link'),
  'link-6': zoom('link'),
  'offset-1': look('offset'),
  'offset-2': { block: 'offset', views: TWO, run: async ({ section }) => {
    const away = await live(section).locator('.ads-badge').nth(1).evaluate((badge) => {
      const center = (element) => { const r = element.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
      const [a, b] = [center(badge), center(badge.querySelector('.ads-badge-indicator'))];
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    });
    must(away < 1, `the center is ${away} px away`);
  } },
  'size-1': look('size'),
  'size-2': { block: 'size', views: TWO, run: async ({ section }) => {
    const heights = (selector) => live(section).locator(selector).evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height)));
    same(await heights('.ads-badge-indicator'), [20, 20, 20, 14, 14, 14]);
    same(await heights('.ads-badge'), [40, 40, 40, 40, 40, 40]);
  } },
  'status-1': look('status'),
  'status-2': { block: 'status', views: TWO, run: async ({ section }) => {
    const names = ['success', 'processing', 'default', 'error', 'warning'];
    same(await spoken(section), [null, null, null, null, null, ...names, null, null, null, null, null]);
  } },
  'colorful-1': look('colorful'),
  'colorful-2': { block: 'colorful', views: TWO, run: async ({ section, view }) => {
    // The last two have a color of their own.
    const ratios = await live(section).locator('.ads-badge-number').evaluateAll((all) => {
      const light = (color) => {
        const [r, g, b] = color.match(/[\d.]+/g).map(Number).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return all.map((one) => {
        const style = getComputedStyle(one);
        const [a, b] = [light(style.color), light(style.backgroundColor)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      });
    });
    const least = Math.min(...ratios);
    must(least >= (view.theme === 'dark' ? 4.5 : 3), `the least contrast is ${least.toFixed(2)}`);
  } },
  'ribbon-1': look('ribbon'),
  'ribbon-2': { block: 'ribbon', views: TWO, run: async ({ section }) => {
    const wider = await live(section).locator('.ads-badge-ribbon').evaluateAll((all) =>
      all.filter((one) => one.querySelector('.ads-badge-ribbon-strip').getBoundingClientRect().width > one.getBoundingClientRect().width + 0.5).length);
    same(wider, 0);
  } },
  'semantic-1': look('semantic'),
  'semantic-2': { block: 'semantic', views: TWO, run: async ({ section }) => {
    must((await live(section).locator('.ads-badge-indicator.square').count()) === 1, 'the class of the indicator');
    const style = await live(section).locator('.ads-badge-ribbon-content').evaluate((one) => [getComputedStyle(one).color, getComputedStyle(one).fontWeight]);
    same(style, ['rgb(29, 57, 196)', '600']);
  } },
  'basic-3': theme('basic'),
  'standalone-3': theme('standalone'),
  'overflow-3': theme('overflow'),
  'dot-3': theme('dot'),
  'offset-3': theme('offset'),
  'size-3': theme('size'),
  'status-3': theme('status'),
  'colorful-3': theme('colorful'),
  'ribbon-3': theme('ribbon'),
  'semantic-3': theme('semantic'),
  'basic-4': rtl('basic'),
  'basic-5': forced('basic'),
  'basic-6': zoom('basic'),
  'standalone-4': rtl('standalone'),
  'standalone-5': forced('standalone'),
  'standalone-6': zoom('standalone'),
  'overflow-4': rtl('overflow'),
  'overflow-5': forced('overflow'),
  'overflow-6': zoom('overflow'),
  'dot-4': rtl('dot'),
  'dot-5': forced('dot'),
  'dot-6': zoom('dot'),
  'offset-4': rtl('offset'),
  'offset-5': forced('offset'),
  'offset-6': zoom('offset'),
  'size-4': rtl('size'),
  'size-5': forced('size'),
  'size-6': zoom('size'),
  'status-4': rtl('status'),
  'status-5': forced('status'),
  'status-6': zoom('status'),
  'colorful-4': rtl('colorful'),
  'colorful-5': forced('colorful'),
  'colorful-6': zoom('colorful'),
  'ribbon-4': rtl('ribbon'),
  'ribbon-5': forced('ribbon'),
  'ribbon-6': zoom('ribbon'),
  'semantic-4': rtl('semantic'),
  'semantic-5': forced('semantic'),
  'semantic-6': zoom('semantic'),

  // One property each.
  'p-count': value(
    `  {#each ['', '   ', 0, -5, 123456789, 1e21, 1.5, NaN, '007', 'New', 'جديد'] as count}<Badge {count}>${BOX}</Badge>{/each}
  <Badge count="A long text as the count, longer than any mark should be" />`,
    '',
    async ({ section }) => {
      same(await marks(section), [null, null, null, '-5', '99+', '99+', '1.5', 'NaN', '007', 'New', 'جديد', 'A long text as the count, longer than any mark should be']);
      must((await boxes(section, '.ads-badge-indicator')).every((box) => box[3] >= 20 && box[3] <= 22), 'a mark is higher than a line');
    }
  ),
  'p-overflow-count': value(
    `  {#each [[5, 0], [5, -1], [999999, 1000000], [1000001, 1000000], [99, 99]] as [count, overflowCount]}<Badge {count} {overflowCount}>${BOX}</Badge>{/each}`,
    '',
    async ({ section }) => same(await marks(section), ['0+', '-1+', '999999', '1000000+', '99'])
  ),
  'p-show-zero': value(
    `  <Badge count={0} showZero={on}>${BOX}</Badge>
  <Badge count="0" showZero={on}>${BOX}</Badge>
  <Badge count={0} />
  <Button onclick={() => (on = !on)}>turn</Button>`,
    '  let on = $state(true);\n',
    async ({ section }) => {
      same(await marks(section), ['0', '0', null]);
      const before = await boxes(section, '.box');
      await press(section);
      same(await marks(section), [null, null, null]);
      await press(section, 21);
      same(await marks(section), ['0', '0', null]);
      same(await boxes(section, '.box'), before);
    }
  ),
  'p-dot': value(
    `  <Badge dot={on} count={5}>${BOX}</Badge>
  <Badge dot={on}>${BOX}</Badge>
  <Badge dot count={0} />
  <Button onclick={() => (on = !on)}>turn</Button>`,
    '  let on = $state(true);\n',
    async ({ section }) => {
      same(await marks(section), ['', '', null]);
      await press(section);
      same(await marks(section), ['5', null, null]);
      await press(section, 21);
      same(await marks(section), ['', '', null]);
      same((await boxes(section, '.ads-badge-dot')).map((box) => box.slice(2)), [[6, 6], [6, 6]]);
    }
  ),
  'p-status': value(
    `  <Badge status={'nope' as never} text="A wrong status" />
  <Badge status={all[n % 5]} text={all[n % 5]} />
  <Badge status={all[n % 5]}>${BOX}</Badge>
  <Button onclick={() => (n += 1)}>turn</Button>`,
    "  const all = ['success', 'processing', 'default', 'error', 'warning'] as const;\n  let n = $state(0);\n",
    async ({ section }) => {
      same(await marks(section), ['', '', '']);
      await press(section, 23);
      must(await section.getByText('error', { exact: true }).isVisible(), 'the text of the last status');
      const fills = await section.locator('.ads-badge-dot').evaluateAll((dots) => dots.map((dot) => getComputedStyle(dot).backgroundColor));
      same(fills[1], fills[2]);
    }
  ),
  'p-text': value(
    `  <Badge status="success" text="" />
  <Badge status="success" text="   " />
  <Badge status="success" text="A long text of a status that goes on and on, so that it has to wrap in a narrow window at least once" />
  <Badge status="error" text={'x'.repeat(80)} />
  <div dir="rtl"><Badge status="warning" text="تنبيه مهم" /></div>`,
    '',
    async ({ section }) => {
      same(await marks(section), ['', '', '', '', '']);
      const width = await section.evaluate((element) => element.getBoundingClientRect().right);
      must((await boxes(section, '.ads-badge')).every((box) => box[0] + box[2] <= width), 'a text goes past the side');
    }
  ),
  'p-color': value(
    `  {#each ['nope', '', '   ', 'transparent', 'currentColor', 'var(--ads-color-primary)', 'gold', '#fff', '#000'] as color}<Badge count={25} {color}>${BOX}</Badge>{/each}`,
    '',
    async ({ section, view }) => {
      same(await marks(section), Array.from({ length: 9 }, () => '25'));
      if (view.forced) return;
      const fills = await section.locator('.ads-badge-indicator').evaluateAll((all) => all.map((one) => getComputedStyle(one).backgroundColor));
      same(new Set(fills.slice(0, 5)).size, 1);
      await readable(section, '.ads-badge-indicator');
    }
  ),
  'p-size': value(
    `  <Badge count={5} size={'huge' as never}>${BOX}</Badge>
  <Badge count={25} size={small ? 'small' : 'medium'}>${BOX}</Badge>
  <Button onclick={() => (small = !small)}>turn</Button>`,
    '  let small = $state(false);\n',
    async ({ section, view }) => {
      const heights = async () => (await boxes(section, '.ads-badge-indicator')).map((box) => box[3]);
      const line = view.forced ? 2 : 0;
      const before = await boxes(section, '.box');
      must((await heights()).every((height) => height >= 20 && height <= 20 + line), `the heights are ${await heights()}`);
      await press(section);
      must((await heights())[1] >= 14 && (await heights())[1] <= 14 + line, `the small one is ${(await heights())[1]}`);
      same(await boxes(section, '.box'), before);
    }
  ),
  'p-offset': value(
    `  {#each [undefined, [0, 0], [-10, 10], ['-50%', '50%'], ['x', 'y']] as offset}<Badge count={5} offset={offset as never}>${BOX}</Badge>{/each}`,
    '',
    async ({ section }) => {
      const [at, mark] = [await boxes(section, '.box'), await boxes(section, '.ads-badge-indicator')];
      const away = mark.map((one, i) => [one[0] + one[2] / 2 - (at[i][0] + at[i][2]), one[1] + one[3] / 2 - at[i][1]].map(Math.round));
      same(away, [[0, 0], [0, 0], [-10, 10], [-20, 20], [0, 0]]);
    }
  ),
  'p-title': value(
    `  {#each [undefined, '', '   ', null, false, 'Five unread messages from three people, and one more that waits', 'خمس رسائل'] as title}<Badge count={5} {title}>${BOX}</Badge>{/each}
  <Badge dot title="   ">${BOX}</Badge>`,
    '',
    async ({ section }) => {
      same(await heard(section), ['5', '5', '5', '5', '5', 'Five unread messages from three people, and one more that waits', 'خمس رسائل', null]);
      const tips = await section.locator('.ads-badge-indicator').evaluateAll((all) => all.map((one) => one.getAttribute('title')));
      same(tips, ['5', null, null, null, null, 'Five unread messages from three people, and one more that waits', 'خمس رسائل', null]);
    }
  ),
  'p-children': value(
    `  <Badge count={1}><Badge dot>${BOX}</Badge></Badge>
  <Badge count={3}><Button disabled>Off</Button></Badge>
  <p style="width: 220px; margin: 0">A text of two lines with <Badge count={5}>a word</Badge> that carries a mark.</p>
  {#each { length: 100 } as _, i}<Badge count={i + 1}>${BOX}</Badge>{/each}`,
    '  // The children: a badge, a disabled button, a word, and a hundred boxes.\n',
    async ({ section }) => {
      same((await marks(section)).length, 104);
      const far = await section.locator('.ads-badge-wrapper').evaluateAll((all) => all.filter((one) => {
        const [a, b] = [one.getBoundingClientRect(), one.querySelector(':scope > .ads-badge-place .ads-badge-indicator').getBoundingClientRect()];
        return Math.abs(b.x + b.width / 2 - a.right) > 1 || Math.abs(b.y + b.height / 2 - a.top) > 1;
      }).length);
      same(far, 0);
    }
  ),
  'p-class-names': value(
    `  <Badge count={5} classNames={on ? { root: 'mine-root', indicator: 'mine', nope: 'never' } as never : undefined}>${BOX}</Badge>
  <Badge dot classNames={{}}>${BOX}</Badge>
  <Button onclick={() => (on = !on)}>turn</Button>`,
    '  let on = $state(true);\n',
    async ({ section }) => {
      const count = async () => [await section.locator('.ads-badge.mine-root').count(), await section.locator('.ads-badge-indicator.mine').count(), await section.locator('.never').count()];
      same(await count(), [1, 1, 0]);
      await press(section);
      same(await count(), [0, 0, 0]);
      same(await marks(section), ['5', '']);
    }
  ),
  'p-styles': value(
    `  <Badge count={5} color="gold" styles={on ? { root: { padding: '4px' }, indicator: { 'background-color': '#003a8c', color: '#fff' } } : undefined}>${BOX}</Badge>
  <Badge count={5} styles={{ indicator: { color: 'nope', width: '' } }}>${BOX}</Badge>
  <Button onclick={() => (on = !on)}>turn</Button>`,
    '  let on = $state(true);\n',
    async ({ section, view }) => {
      const fill = () => section.locator('.ads-badge-indicator').first().evaluate((one) => getComputedStyle(one).backgroundColor);
      same(await section.locator('.ads-badge').first().evaluate((one) => getComputedStyle(one).padding), '4px');
      if (!view.forced) same(await fill(), 'rgb(0, 58, 140)');
      await press(section);
      same(await section.locator('.ads-badge').first().evaluate((one) => getComputedStyle(one).padding), '0px');
      if (view.forced) return;
      must((await fill()) !== 'rgb(0, 58, 140)', 'the fill of the styles stays');
      await readable(section, '.ads-badge-indicator');
    }
  ),
  'r-text': value(
    `  {#each ['', '   ', '\\n\\t', undefined] as text}<BadgeRibbon {text}><div class="card">Nothing</div></BadgeRibbon>{/each}
  <BadgeRibbon text="A long text that does not fit on a card of this width, so it is cut"><div class="card">Long</div></BadgeRibbon>
  <BadgeRibbon text={'x'.repeat(80)}><div class="card">One word</div></BadgeRibbon>
  <div dir="rtl"><BadgeRibbon text="جديد جدا"><div class="card">بطاقة</div></BadgeRibbon></div>
  <BadgeRibbon text="👩‍👩‍👧 New"><div class="card">Emoji</div></BadgeRibbon>`,
    '',
    async ({ section }) => {
      const all = await ribbons(section);
      same(all.slice(0, 4), [null, null, null, null]);
      must(all.slice(4).every((one) => one.width <= one.card && one.height <= 24), JSON.stringify(all.slice(4)));
      same(all.slice(4).map((one) => [one.left, one.right].indexOf(8)), [1, 1, 0, 1]);
    }
  ),
  'r-color': value(
    `  {#each ['nope', '', 'transparent', 'currentColor', 'var(--ads-color-primary)', 'gold', '#ffe58f', '#000'] as color}<BadgeRibbon text="Text" {color}><div class="card">{color}</div></BadgeRibbon>{/each}`,
    '',
    async ({ section, view }) => {
      same((await ribbons(section)).map((one) => one.text), Array.from({ length: 8 }, () => 'Text'));
      if (view.forced) return;
      const fills = await section.locator('.ads-badge-ribbon-strip').evaluateAll((all) => all.map((one) => getComputedStyle(one).backgroundColor));
      same(new Set(fills.slice(0, 4)).size, 1);
      await readable(section, '.ads-badge-ribbon-strip');
    }
  ),
  'r-placement': value(
    `  <BadgeRibbon text="Wrong" placement={'left' as never}><div class="card">A wrong side</div></BadgeRibbon>
  <BadgeRibbon text="End"><BadgeRibbon text="Start" placement="start"><div class="card">Both</div></BadgeRibbon></BadgeRibbon>
  <BadgeRibbon text="Turns" placement={start ? 'start' : 'end'}><div class="card">{start}</div></BadgeRibbon>
  <div dir="rtl"><BadgeRibbon text="Start" placement="start"><div class="card">RTL</div></BadgeRibbon></div>
  <Button onclick={() => (start = !start)}>turn</Button>`,
    '  let start = $state(false);\n',
    async ({ section }) => {
      const sides = async () => (await ribbons(section)).map((one) => (one.right === 8 ? 'right' : one.left === 8 ? 'left' : 'nowhere'));
      same(await sides(), ['right', 'right', 'left', 'right', 'right']);
      const before = await boxes(section, '.card');
      await press(section, 21);
      same(await sides(), ['right', 'right', 'left', 'left', 'right']);
      same(await boxes(section, '.card'), before);
    }
  ),
  'r-children': value(
    `  <BadgeRibbon text="A card of 60 px"><div class="card" style="width: 60px"></div></BadgeRibbon>
  <div style="width: 120px; height: 40px"><BadgeRibbon text="No card" /></div>
  <BadgeRibbon text="Off"><div class="card"><Button disabled>Inside</Button></div></BadgeRibbon>
  {#each { length: 30 } as _, i}<BadgeRibbon text={String(i)}><div class="card">{i}</div></BadgeRibbon>{/each}`,
    '  // The children: a narrow card, none, a disabled button, and thirty cards.\n',
    async ({ section }) => {
      const all = await ribbons(section);
      same(all.length, 33);
      must(all.every((one) => one.right === 8 && one.width <= one.card), JSON.stringify(all.slice(0, 3)));
    }
  ),
  'r-styles': value(
    `  <BadgeRibbon text="Own" color="gold" styles={on ? { root: { width: '200px' }, indicator: { top: '24px', 'background-color': '#003a8c' }, content: { color: '#fff' } } : undefined}><div class="card" style="width: auto">Own</div></BadgeRibbon>
  <BadgeRibbon text="Wrong" styles={{ indicator: { top: 'nope' }, content: { color: '' } }}><div class="card">Wrong</div></BadgeRibbon>
  <Button onclick={() => (on = !on)}>turn</Button>`,
    '  let on = $state(true);\n',
    async ({ section }) => {
      same((await ribbons(section)).map((one) => one.top), [24, 8]);
      same((await ribbons(section))[0].card, 200);
      await press(section);
      same((await ribbons(section)).map((one) => one.top), [8, 8]);
    }
  ),

  // Several properties together.
  'v-live': value(
    `  <Badge count={n * 7} size={n % 2 ? 'small' : 'medium'} color={colors[n % 5]} offset={[n % 3, n % 4]}>${BOX}</Badge>
  <Badge status={(['success', 'error', 'warning'] as const)[n % 3]} text={'status ' + n} />
  <BadgeRibbon text={'ribbon ' + n} color={colors[n % 5]} placement={n % 2 ? 'start' : 'end'}><div class="card">{n}</div></BadgeRibbon>`,
    "  const colors = ['red', '#003a8c', 'gold', 'nope', undefined];\n  let n = $state(0);\n  $effect(() => {\n    const timer = setInterval(() => { if (n < 30) n += 1; }, 60);\n    return () => clearInterval(timer);\n  });\n",
    async ({ section }) => {
      await section.locator('.card', { hasText: /^30$/ }).waitFor();
      await section.page().waitForTimeout(400);
      same(await marks(section), ['99+', '']);
      same((await ribbons(section))[0].text, 'ribbon 30');
    }
  ),
  'v-ribbon-start': value(
    `  <BadgeRibbon placement="start" text="A long ribbon on the side of the start, cut with an ellipsis"><div class="card">Start</div></BadgeRibbon>
  <div dir="rtl"><BadgeRibbon placement="start" text="A long ribbon in RTL on the side of the start, cut too"><div class="card">RTL</div></BadgeRibbon></div>`,
    '',
    async ({ section }) => {
      const [ltr, rtlOne] = await ribbons(section);
      same([ltr.left, ltr.width <= ltr.card, rtlOne.right, rtlOne.width <= rtlOne.card], [8, true, 8, true]);
    }
  ),
  'v-ribbon-color': value(
    `  <BadgeRibbon text="Gold, own text" color="gold" styles={{ content: { color: '#003a8c' } }}><div class="card">A preset</div></BadgeRibbon>
  <BadgeRibbon text="Own top" color="#003a8c" styles={{ indicator: { top: '24px' } }}><div class="card">A CSS color</div></BadgeRibbon>`,
    '',
    async ({ section, view }) => {
      if (!view.forced) same(await section.locator('.ads-badge-ribbon-content').first().evaluate((one) => getComputedStyle(one).color), 'rgb(0, 58, 140)');
      same((await ribbons(section)).map((one) => one.top), [8, 24]);
    }
  ),
  'v-ribbon-snippet': value(
    `  <BadgeRibbon>{#snippet text()}<StarOutlined /> Best <b>1</b>{/snippet}<div class="card">An icon</div></BadgeRibbon>
  <BadgeRibbon placement="start" color="volcano">{#snippet text()}<StarOutlined /> A long text beside an icon that has to be cut{/snippet}<div class="card">Long</div></BadgeRibbon>`,
    '',
    async ({ section }) => {
      same(await section.locator('.ads-badge-ribbon-strip svg').count(), 2);
      must((await ribbons(section)).every((one) => one.width <= one.card && one.height <= 24), 'a ribbon is too large');
    }
  ),
  'v-ribbon-children': value(
    `  <BadgeRibbon text="Photo" color="magenta"><span class="picture"></span></BadgeRibbon>
  <BadgeRibbon text="Link"><a href="#x" class="card" style="display: block">A card that is a link</a></BadgeRibbon>
  <BadgeRibbon text="Form"><div class="card"><Button>Inside</Button></div></BadgeRibbon>`,
    '',
    async ({ section }) => same((await ribbons(section)).map((one) => one.right), [8, 8, 8])
  )
};
