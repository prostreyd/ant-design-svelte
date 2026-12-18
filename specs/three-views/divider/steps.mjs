// The steps of the scenarios of Divider (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two views that differ most.
const TWO = ['320-dark', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const live = (section) => section.locator('.demo-pre');

/** Every divider stays inside its example: nothing past the frame at any width. */
const inside = async (section) => {
  const out = await section.locator('.ads-divider').evaluateAll((all) => {
    const host = all[0]?.closest('.demo-pre, .pl-frame, body')?.getBoundingClientRect();
    return all.filter((one) => {
      const r = one.getBoundingClientRect();
      return host && (r.left < host.left - 0.5 || r.right > host.right + 0.5);
    }).length;
  });
  must(out === 0, `${out} divider(s) past the frame`);
};
/** Widths of the two pieces of each titled line, and the margins of each line. */
const rails = (section) =>
  section.locator('.ads-divider-with-text').evaluateAll((all) =>
    all.map((one) => [...one.querySelectorAll('.ads-divider-rail')].map((rail) => Math.round(rail.getBoundingClientRect().width)))
  );
const styleOf = (locator, property) => locator.evaluateAll((all, prop) => all.map((one) => getComputedStyle(one).getPropertyValue(prop)), property);

const look = (block) => ({ block, views: TWO, run: ({ section }) => inside(section) });
const theme = (block) => ({
  block,
  views: TWO,
  run: async ({ page, section, view }) => {
    await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark');
    // A piece with an inline style (the semantic example) keeps the color it was given.
    const colors = await styleOf(section.locator('.ads-divider-rail:not([style]), .ads-divider:not(.ads-divider-with-text):not([style])'), 'border-top-color');
    const expected = view.theme === 'dark' ? 'rgba(5, 5, 5, 0.06)' : 'rgba(253, 253, 253, 0.12)';
    must(colors.length > 0 && colors.every((color) => color === expected), `line colors ${colors.join(', ')}`);
  }
});
/** In a right-to-left page a title at the start stands on the right: its near piece is the right one. */
const rtl = (block) => ({
  block,
  views: TWO,
  run: async ({ section }) => {
    await live(section).evaluate((element) => element.setAttribute('dir', 'rtl'));
    await inside(section);
    const starts = await section.locator('.ads-divider-with-text-start').evaluateAll((all) =>
      all.map((one) => {
        const text = one.querySelector('.ads-divider-content').getBoundingClientRect();
        const box = one.getBoundingClientRect();
        return box.right - text.right < text.left - box.left;
      })
    );
    must(starts.every(Boolean), 'a title at the start is not on the right');
  }
});
/** In forced colors every piece of line is drawn in the text color. */
const forcedCheck = async ({ page, section }) => {
  const text = await page.evaluate(() => {
    const probe = document.createElement('div');
    probe.style.forcedColorAdjust = 'none';
    probe.style.color = 'CanvasText';
    document.body.append(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  });
  const vertical = await styleOf(section.locator('.ads-divider-vertical'), 'border-left-color');
  const horizontal = await section.locator('.ads-divider-rail, .ads-divider-horizontal:not(.ads-divider-with-text)').evaluateAll((all) => all.map((one) => getComputedStyle(one).borderTopColor));
  must(horizontal.length + vertical.length > 0, 'no line');
  for (const color of [...horizontal, ...vertical]) must(color === text, `a line is ${color}, not ${text}`);
};
const forced = (block) => ({
  block,
  views: TWO,
  run: async (args) => {
    await args.page.emulateMedia({ forcedColors: 'active' });
    await forcedCheck(args);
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

// ---- Scenarios with a code of their own, run in the playground ----

const svelte = (markup, script = '') => `<script lang="ts">
  import { Divider } from 'svelte-ant-design';
${script}</script>

<div class="page">
${markup}
</div>

<style>
  .page { display: grid; gap: 8px; width: 100%; }
  p { margin: 0; }
  .actions { display: flex; line-height: 32px; }
</style>`;
const inRtl = (markup, more) => ({
  code: svelte(`  <div dir="rtl">\n${markup}\n  </div>`),
  views: VALUES,
  run: async ({ section }) => {
    await inside(section);
    if (more) await more({ section });
    const starts = await section.locator('.ads-divider-with-text-start').evaluateAll((all) =>
      all.map((one) => {
        const text = one.querySelector('.ads-divider-content').getBoundingClientRect();
        const box = one.getBoundingClientRect();
        return box.right - text.right < text.left - box.left;
      })
    );
    must(starts.every(Boolean), 'a title at the start is not on the right');
  }
});
/** A code with a control that changes the divider while it is shown. */
const live2 = (markup, script, run) => ({ code: svelte(markup, script), views: VALUES, run });
const inForced = (markup) => ({ code: svelte(markup), views: ['320-light', '1440-light'], forced: true, run: async (args) => {
  await args.page.emulateMedia({ forcedColors: 'active' });
  await forcedCheck(args);
} });

export default {
  'horizontal-1': look('horizontal'),
  'horizontal-2': {
    block: 'horizontal',
    views: TWO,
    run: async ({ section }) => {
      same(await styleOf(live(section).locator('.ads-divider'), 'border-top-style'), ['solid', 'dashed']);
      const widths = await live(section).locator('.sample').evaluateAll((all) => all.map((box) => box.querySelector('.ads-divider').getBoundingClientRect().width - (box.clientWidth - 24)));
      must(widths.every((gap) => Math.abs(gap) < 1), `a line is not as wide as its box: ${widths}`);
    }
  },
  'horizontal-3': theme('horizontal'),
  'horizontal-4': rtl('horizontal'),
  'horizontal-5': forced('horizontal'),
  'horizontal-6': zoom('horizontal'),

  'title-1': look('title'),
  'title-2': {
    block: 'title',
    views: TWO,
    run: async ({ section }) => {
      const [start, center, end] = await rails(section);
      must(start[0] < start[1] && start[0] >= 8, `start ${start}`);
      must(Math.abs(center[0] - center[1]) <= 1, `center ${center}`);
      must(end[1] < end[0] && end[1] >= 8, `end ${end}`);
    }
  },
  'title-3': theme('title'),
  'title-4': rtl('title'),
  'title-5': forced('title'),
  'title-6': zoom('title'),

  'plain-1': look('plain'),
  'plain-2': {
    block: 'plain',
    views: TWO,
    run: async ({ section }) => {
      // The tokens have a smaller text on a phone (13 and 15 px): a heading title is the large size, a plain one the body size.
      const sizes = await styleOf(live(section).locator('.ads-divider'), 'font-size');
      must(parseFloat(sizes[0]) === parseFloat(sizes[1]) + 2 && sizes[1] === sizes[2], `sizes ${sizes}`);
      same(await styleOf(live(section).locator('.ads-divider'), 'font-weight'), ['500', '400', '400']);
    }
  },
  'plain-3': theme('plain'),
  'plain-4': rtl('plain'),
  'plain-5': forced('plain'),
  'plain-6': zoom('plain'),

  'size-1': look('size'),
  'size-2': {
    block: 'size',
    views: TWO,
    run: async ({ section }) => same(await styleOf(live(section).locator('.ads-divider'), 'margin-top'), ['8px', '16px', '24px'])
  },
  'size-3': theme('size'),
  'size-4': rtl('size'),
  'size-5': forced('size'),
  'size-6': zoom('size'),

  'vertical-1': look('vertical'),
  'vertical-2': {
    block: 'vertical',
    views: TWO,
    run: async ({ section }) => {
      const lines = await live(section).locator('.ads-divider').evaluateAll((all) =>
        all.map((one) => [one.tagName, one.parentElement.tagName, one.getAttribute('aria-orientation'), one.getBoundingClientRect().height / parseFloat(getComputedStyle(one).fontSize)])
      );
      must(lines.length === 4, `${lines.length} lines`);
      for (const [tag, parent, orientation, height] of lines) {
        must(tag === 'SPAN' && parent === 'P' && orientation === 'vertical' && Math.abs(height - 0.9) < 0.05, `${tag} in ${parent}, ${orientation}, ${height} em`);
      }
    }
  },
  'vertical-3': theme('vertical'),
  'vertical-4': rtl('vertical'),
  'vertical-5': forced('vertical'),
  'vertical-6': zoom('vertical'),

  'variant-1': look('variant'),
  'variant-2': {
    block: 'variant',
    views: TWO,
    run: async ({ section }) => {
      same(await styleOf(live(section).locator('.ads-divider-rail-start'), 'border-top-style'), ['solid', 'dashed', 'dotted']);
      same(await styleOf(live(section).locator('.ads-divider-vertical'), 'border-left-style'), ['dotted']);
    }
  },
  'variant-3': theme('variant'),
  'variant-4': rtl('variant'),
  'variant-5': forced('variant'),
  'variant-6': zoom('variant'),

  'heading-1': look('heading'),
  'heading-2': {
    block: 'heading',
    views: TWO,
    run: async ({ section }) => {
      must((await live(section).getByRole('heading', { name: 'Returns (policy)' }).count()) === 1, 'no heading');
      must((await live(section).getByRole('link', { name: '(policy)' }).count()) === 1, 'no link');
      must((await live(section).locator('[role="separator"]').count()) === 0, 'a separator around the title');
    }
  },
  'heading-3': theme('heading'),
  'heading-4': rtl('heading'),
  'heading-5': forced('heading'),
  'heading-6': zoom('heading'),

  'semantic-1': look('semantic'),
  'semantic-2': {
    block: 'semantic',
    views: TWO,
    run: async ({ section }) => {
      const [chapter, notes] = await rails(section);
      must(Math.abs(chapter[0] - chapter[1]) <= 1, `chapter ${chapter}`);
      must(notes[0] === 8, `the near piece of Notes is ${notes[0]} px`);
      same(await styleOf(live(section).locator('.chapter'), 'text-transform'), ['uppercase']);
    }
  },
  'semantic-3': theme('semantic'),
  'semantic-4': rtl('semantic'),
  'semantic-5': forced('semantic'),
  'semantic-6': zoom('semantic'),

  // ---- One property each ----
  'p-orientation-rtl': inRtl('    <p>One <Divider orientation="vertical" /> two</p>\n    <Divider orientation="horizontal" />', async ({ section }) => {
    const vertical = await section.locator('p > .ads-divider-vertical').count();
    const across = await section.locator('.ads-divider-horizontal').evaluate((line) => line.getBoundingClientRect().width === line.parentElement.getBoundingClientRect().width);
    must(vertical === 1 && across, `vertical ${vertical}, across ${across}`);
  }),
  'p-orientation-live': live2(
    `  <button type="button" onclick={() => (vertical = !vertical)}>Turn</button>\n  <p>One <Divider orientation={vertical ? 'vertical' : 'horizontal'} /> two</p>`,
    '  let vertical = $state(false);\n',
    async ({ section }) => {
      const kind = () => section.locator('.ads-divider').evaluate((line) => `${line.tagName} ${line.getAttribute('aria-orientation')}`);
      must((await kind()) === 'DIV null', `at first ${await kind()}`);
      await section.getByRole('button', { name: 'Turn' }).click();
      must((await kind()) === 'SPAN vertical', `after one press ${await kind()}`);
      await section.getByRole('button', { name: 'Turn' }).click();
      must((await kind()) === 'DIV null', `after two presses ${await kind()}`);
      await inside(section);
    }
  ),
  'p-vertical-rtl': inRtl('    <p>Edit <Divider vertical /> Delete</p>\n    <div class="actions">\n      <a href="#a">Edit</a>\n      <Divider vertical />\n      <a href="#a">Delete</a>\n    </div>', async ({ section }) => {
    const off = await section.locator('.actions').evaluate((row) => {
      const line = row.querySelector('.ads-divider').getBoundingClientRect();
      const box = row.getBoundingClientRect();
      return Math.abs(line.top + line.height / 2 - (box.top + box.height / 2));
    });
    must(off <= 1.5, `the line of the row is ${off} px off its middle`);
  }),
  'p-vertical-forced': inForced('  <p>Edit <Divider vertical /> Delete</p>'),
  'p-titlePlacement-rtl': inRtl('    <Divider titlePlacement="start">بداية</Divider>\n    <Divider titlePlacement="end">نهاية</Divider>', async ({ section }) => {
    const sides = await section.locator('.ads-divider-with-text').evaluateAll((all) =>
      all.map((one) => {
        const [first, second] = [...one.querySelectorAll('.ads-divider-rail')].map((rail) => rail.getBoundingClientRect());
        return first.left > second.left ? 'start piece on the right' : 'start piece on the left';
      })
    );
    same(sides, ['start piece on the right', 'start piece on the right']);
  }),
  'p-titlePlacement-live': live2(
    `  <button type="button" onclick={() => (start = !start)}>Move</button>\n  <Divider titlePlacement={start ? 'start' : 'end'}>Title</Divider>`,
    '  let start = $state(true);\n',
    async ({ section }) => {
      const near = async () => (await rails(section))[0];
      const [a1, b1] = await near();
      must(a1 < b1, `start: ${a1}, ${b1}`);
      await section.getByRole('button', { name: 'Move' }).click();
      const [a2, b2] = await near();
      must(a2 > b2, `end: ${a2}, ${b2}`);
    }
  ),
  'p-plain-rtl': inRtl('    <Divider plain titlePlacement="start">أو</Divider>', async ({ section }) => {
    same(await styleOf(section.locator('.ads-divider'), 'font-weight'), ['400']);
  }),
  'p-plain-long': {
    code: svelte(`  <Divider plain>${'Comments from earlier versions of this document, kept for reference '.repeat(2)}</Divider>`),
    views: VALUES,
    run: async ({ section }) => {
      await inside(section);
      for (const pieces of await rails(section)) must(pieces.every((width) => width >= 8), `pieces ${pieces}`);
      same(await styleOf(section.locator('.ads-divider'), 'font-weight'), ['400']);
    }
  },
  'p-dashed-rtl': inRtl('    <Divider dashed titlePlacement="start">Dashed</Divider>', async ({ section }) => {
    same(await styleOf(section.locator('.ads-divider-rail'), 'border-top-style'), ['dashed', 'dashed']);
  }),
  'p-dashed-forced': inForced('  <Divider dashed />\n  <Divider dashed>Dashed</Divider>'),
  'p-variant-rtl': inRtl('    <Divider variant="dotted" titlePlacement="start">Dotted</Divider>', async ({ section }) => {
    same(await styleOf(section.locator('.ads-divider-rail'), 'border-top-style'), ['dotted', 'dotted']);
  }),
  'p-variant-forced': inForced('  <Divider variant="dotted" />\n  <p>One <Divider vertical variant="dotted" /> two</p>'),
  'p-size-rtl': inRtl('    <Divider size="small" titlePlacement="start">Small</Divider>', async ({ section }) => {
    same(await styleOf(section.locator('.ads-divider'), 'margin-top'), ['8px']);
  }),
  'p-size-live': live2(
    `  <button type="button" onclick={() => (step = (step + 1) % 3)}>Next</button>\n  <p>Above</p>\n  <Divider size={sizes[step]} />\n  <p class="under">Under</p>`,
    "  const sizes = ['small', 'medium', 'large'] as const;\n  let step = $state(0);\n",
    async ({ section }) => {
      const read = () => section.locator('.page').evaluate((page) => {
        const line = page.querySelector('.ads-divider');
        return [getComputedStyle(line).marginTop, Math.round(page.querySelector('.under').getBoundingClientRect().top - line.getBoundingClientRect().bottom)];
      });
      const seen = [];
      for (let i = 0; i < 3; i++) {
        seen.push(await read());
        await section.getByRole('button', { name: 'Next' }).click();
      }
      // `.page` has an 8 px gap between its rows; the space under the line is its margin plus that gap.
      same(seen, [['8px', 16], ['16px', 24], ['24px', 32]]);
    }
  ),
  'p-classNames-rtl': inRtl(`    <Divider titlePlacement="start" classNames={{ content: 'mark' }}>Title</Divider>`, async ({ section }) => {
    must((await section.locator('.ads-divider-content.mark').count()) === 1, 'no class on the title');
  }),
  'p-classNames-forced': inForced(`  <Divider classNames={{ rail: 'x' }}>Title</Divider>`),
  'p-styles-rtl': inRtl(`    <Divider titlePlacement="start" styles={{ content: { 'padding-inline': '4px' } }}>Title</Divider>`, async ({ section }) => {
    same(await styleOf(section.locator('.ads-divider-content'), 'padding-left'), ['4px']);
  }),
  'p-styles-forced': inForced(`  <Divider styles={{ rail: { 'border-top-width': '2px' } }}>Title</Divider>`),
  'p-children-long': {
    code: svelte(`  <Divider titlePlacement="start">${'Delivery, payment and returns outside the country '.repeat(2)}</Divider>\n  <Divider>${'Supercalifragilistic'.repeat(4)}</Divider>`),
    views: VALUES,
    run: async ({ section }) => {
      await inside(section);
      for (const pieces of await rails(section)) must(pieces.every((width) => width >= 8), `pieces ${pieces}`);
    }
  },
  'p-children-rtl': inRtl('    <Divider titlePlacement="start">שלום עולם</Divider>'),
  'p-children-empty': {
    code: svelte(`  <Divider>{''}</Divider>`),
    views: VALUES,
    run: async ({ section }) => {
      const meet = await section.locator('.ads-divider').evaluate((line) => {
        const [first, second] = [...line.querySelectorAll('.ads-divider-rail')].map((rail) => rail.getBoundingClientRect());
        const title = line.querySelector('.ads-divider-content');
        return { hidden: getComputedStyle(title).display === 'none', gap: Math.round(second.left - first.right), width: Math.round(first.width + second.width - line.getBoundingClientRect().width) };
      });
      same(meet, { hidden: true, gap: 0, width: 0 });
    }
  }
};

function same(actual, expected) {
  must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}
