// The steps of the scenarios of Alert (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or three views that differ most.
const TWO = ['320-dark', '1440-light'];
const VALUES = ['320-light', '320-dark', '1440-light'];
const EXAMPLES = ['types', 'description', 'icon', 'closable', 'close-button', 'action', 'banner', 'variant', 'speech', 'global', 'error-boundary', 'semantic'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (got, expected) => must(JSON.stringify(got) === JSON.stringify(expected), `${JSON.stringify(got)}, not ${JSON.stringify(expected)}`);
const press = (locator, view) => (view.touch ? locator.tap() : locator.click());
const alerts = (section) => section.locator('.ads-alert');
const styleOf = (locator, property) => locator.evaluateAll((all, prop) => all.map((one) => getComputedStyle(one).getPropertyValue(prop)), property);

/** Every alert is inside its host, every part inside its alert, no part over the next one, and a line of text high at least. */
const inside = async (section) => {
  const faults = await alerts(section).evaluateAll((all) =>
    all.flatMap((alert, index) => {
      const box = alert.getBoundingClientRect();
      const host = alert.parentElement.getBoundingClientRect();
      const found = [];
      if (box.left < host.left - 0.5 || box.right > host.right + 0.5) found.push(`alert ${index} past its host`);
      if (box.height < 34) found.push(`alert ${index} is ${box.height} px high`);
      const parts = [...alert.children].map((part) => part.getBoundingClientRect());
      for (const part of parts) if (part.left < box.left - 0.5 || part.right > box.right + 0.5 || part.bottom > box.bottom + 0.5) found.push(`a part past alert ${index}`);
      for (const one of parts) for (const two of parts) if (one !== two && one.left < two.left && one.right > two.left + 0.5) found.push(`parts overlap in alert ${index}`);
      for (const part of alert.querySelectorAll('.ads-alert-icon, .ads-alert-actions, .ads-alert-close')) {
        const range = document.createRange();
        range.selectNodeContents(part);
        if (range.getBoundingClientRect().width > part.getBoundingClientRect().width + 1) found.push(`text past ${part.classList[0]} of alert ${index}`);
      }
      const section = alert.querySelector('.ads-alert-section');
      if (section.scrollWidth > section.clientWidth + 1) found.push(`text past the section of alert ${index}`);
      return found;
    })
  );
  must(faults.length === 0, faults.join('; '));
};
/** Icon, text, actions and close from one side to the other, in the direction of the page. */
const order = async (section, rtl) => {
  const wrong = await alerts(section).evaluateAll(
    (all, right) =>
      all.filter((alert) => {
        const starts = [...alert.children].map((part) => part.getBoundingClientRect()).map((part) => (right ? -part.right : part.left));
        return starts.some((start, i) => i > 0 && start < starts[i - 1]);
      }).length,
    rtl
  );
  must(wrong === 0, `${wrong} alert(s) in the wrong order`);
};
const forcedCheck = async ({ section }) => {
  const borders = await alerts(section).evaluateAll((all) => all.map((one) => [getComputedStyle(one).borderTopWidth, getComputedStyle(one).borderTopColor]));
  must(borders.every(([width, color]) => parseFloat(width) >= 0.5 && color !== 'rgba(0, 0, 0, 0)'), `borders ${JSON.stringify(borders)}`);
};

const look = (block) => ({
  block,
  views: TWO,
  run: async ({ section }) => {
    await inside(section);
    await order(section, false);
  }
});
const theme = (block) => ({
  block,
  views: TWO,
  run: async ({ page, section, view }) => {
    // The boundary shows an alert only after a failure.
    if (block === 'error-boundary') await press(section.getByRole('button', { name: 'Break the report' }), view);
    const before = await styleOf(alerts(section), 'background-color');
    await page.evaluate((next) => (document.documentElement.dataset.theme = next), view.theme === 'dark' ? 'light' : 'dark');
    const after = await styleOf(alerts(section), 'background-color');
    must(before.length > 0 && before.every((color, i) => color !== after[i]), `backgrounds ${after}`);
  }
});
const rtl = (block) => ({
  block,
  views: TWO,
  run: async ({ section, view }) => {
    await section.locator('.demo-pre').evaluate((element) => element.setAttribute('dir', 'rtl'));
    if (block === 'error-boundary') await press(section.getByRole('button', { name: 'Break the report' }), view);
    await inside(section);
    await order(section, true);
  }
});
const forced = (block) => ({
  block,
  views: TWO,
  run: async (args) => {
    await args.page.emulateMedia({ forcedColors: 'active' });
    if (block === 'error-boundary') await press(args.section.getByRole('button', { name: 'Lose the list' }), args.view);
    await forcedCheck(args);
  }
});
const zoom = (block) => ({
  block,
  views: TWO,
  run: async ({ page, section, view }) => {
    await page.setViewportSize({ width: Math.max(320, view.width / 2), height: 900 });
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    if (block === 'error-boundary') await press(section.getByRole('button', { name: 'Break the report' }), view);
    await inside(section);
  }
});

/** What each example is for. */
const use = {
  types: async ({ section }) => {
    same(await alerts(section).evaluateAll((all) => all.map((one) => one.getAttribute('role'))), ['status', 'status', 'alert', 'alert']);
    must(new Set(await styleOf(alerts(section), 'background-color')).size === 4, 'two types share a color');
    must((await section.locator('.ads-alert-icon svg').count()) === 4, 'an icon is missing');
  },
  description: async ({ section, focus }) => {
    const icon = await section.locator('.ads-alert-icon svg').boundingBox();
    must(icon.width === 24, `icon ${icon.width}`);
    await focus(section.getByRole('link', { name: 'your profile' }));
  },
  icon: async ({ section }) => {
    must((await section.locator('.ads-alert-icon svg').count()) === 2, 'an icon is missing');
    must((await section.locator('.ads-alert-icon').last().textContent()).trim() === '§', 'no text icon');
  },
  closable: async ({ section, view }) => {
    const closes = section.getByRole('button', { name: 'Close' });
    await press(closes.last(), view);
    await section.getByText('Tick the box first').waitFor();
    await press(section.getByRole('checkbox'), view);
    await press(closes.last(), view);
    await section.getByText('Prices go up on Monday').waitFor({ state: 'detached' });
    await press(closes.first(), view);
    const again = section.getByRole('button', { name: 'Show the notice again' });
    await again.waitFor();
    must(await again.evaluate((button) => button === document.activeElement), 'the focus is not on the button');
  },
  'close-button': async ({ section, view }) => {
    await press(section.getByRole('button', { name: 'Got it' }), view);
    await section.getByText('We use cookies').waitFor({ state: 'detached' });
    must((await section.getByRole('button', { name: 'Mark as read' }).count()) === 1, 'no name');
    must(await section.getByRole('button', { name: 'Close' }).isDisabled(), 'not disabled');
  },
  action: async ({ section, view }) => {
    await press(section.getByRole('button', { name: 'Undo' }), view);
    await section.getByText('The letter is back in the inbox').waitFor();
    await inside(section);
  },
  banner: async ({ section, view }) => {
    same(await styleOf(alerts(section), 'border-top-width'), ['0px', '0px']);
    await press(section.getByRole('button', { name: 'Close' }), view);
    await section.getByText('Maintenance').waitFor({ state: 'detached' });
  },
  variant: async ({ section }) => {
    const heights = await alerts(section).evaluateAll((all) => all.map((one) => one.offsetHeight));
    must(heights[0] === heights[1], `heights ${heights}`);
    must((await styleOf(alerts(section), 'border-top-color'))[1] === 'rgba(0, 0, 0, 0)', 'a border');
  },
  speech: async ({ section }) => {
    must((await section.getByRole('alert').textContent()).includes('Upload failed: '), 'no own word');
    must((await section.getByRole('note').count()) === 1, 'no note');
  },
  global: async ({ section, view }) => {
    must((await section.getByRole('button', { name: 'Close' }).count()) === 2, 'close buttons');
    await press(section.getByRole('button', { name: 'Close' }).first(), view);
    must((await alerts(section).count()) === 2, 'not closed');
  },
  'error-boundary': async ({ section, view }) => {
    await press(section.getByRole('button', { name: 'Break the report' }), view);
    await press(section.getByRole('button', { name: 'Lose the list' }), view);
    must((await alerts(section).count()) === 2, 'no alerts');
    await section.getByText('The guest list is empty').waitFor();
    await press(section.getByRole('button', { name: 'Load again' }), view);
    await section.getByText('Orders today: 48').waitFor();
    await inside(section);
  },
  semantic: async ({ section }) => {
    same(await styleOf(section.locator('.loud'), 'font-weight'), ['600']);
    must((await styleOf(alerts(section), 'border-top-left-radius'))[1] === '0px', 'rounded');
  }
};

// ---- Scenarios with a code of their own, run in the playground ----

const svelte = (markup, script = '') => `<script lang="ts">
  import { Alert, AlertErrorBoundary, Button } from 'svelte-ant-design';
${script}</script>

<div class="page">
${markup}
</div>

<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; width: 100%; }
  p { margin: 0; }
  .row { display: flex; gap: 8px; }
</style>`;
const values = (markup, more, script) => ({
  code: svelte(markup, script),
  views: VALUES,
  run: async (args) => {
    if (more) await more(args);
    await inside(args.section);
  }
});
const inForced = (markup) => ({
  code: svelte(markup),
  views: ['320-light', '1440-light'],
  forced: true,
  run: async (args) => {
    await args.page.emulateMedia({ forcedColors: 'active' });
    await forcedCheck(args);
  }
});
const LONG = 'The invoice for the third quarter could not be sent because the address of the customer has changed. ';
const WORD = 'Donaudampfschifffahrtselektrizitaetenhauptbetriebswerkbauunterbeamtengesellschaft';

/** The three scenarios of a text that may also be a number; `tag` draws an alert with that value in the property. */
const textual = (id, tag, count = (section) => alerts(section).count()) => ({
  [`${id}-empty`]: values(`${tag('""')}\n${tag('"   "')}`, async ({ section }) => must((await count(section)) === 2, 'an alert is missing')),
  [`${id}-long`]: values(`${tag(`"${LONG}"`)}\n${tag(`"${WORD}"`)}\n<div dir="rtl">${tag('"تعذر إرسال الفاتورة"')}</div>`),
  [`${id}-number`]: values(`${tag('{0}')}\n${tag('{-5}')}\n${tag('{123456789012345}')}`, async ({ section }) => {
    const text = await section.textContent();
    for (const number of ['0', '-5', '123456789012345']) must(text.includes(number), `${number} is not drawn`);
  })
});
const broken = '{JSON.parse("<html>")}';

const examples = Object.fromEntries(
  EXAMPLES.flatMap((block) => [
    [`${block}-1`, look(block)],
    [`${block}-2`, { block, views: ['320-light', '768-light', '1440-dark'], run: use[block] }],
    [`${block}-3`, theme(block)],
    [`${block}-4`, rtl(block)],
    [`${block}-5`, forced(block)],
    [`${block}-6`, zoom(block)]
  ])
);

export default {
  ...examples,

  'p-type-live': values(
    `<Alert {type} showIcon title="Backup" />\n<Button onclick={() => (type = 'error')}>Fail</Button>`,
    async ({ section, view }) => {
      await press(section.getByRole('button', { name: 'Fail' }), view);
      must((await section.getByRole('alert').count()) === 1, 'the role did not change');
    },
    `  let type = $state<'success' | 'error'>('success');\n`
  ),
  'p-type-forced': inForced('<Alert type="success" showIcon title="Saved" />\n<Alert type="error" showIcon title="Not saved" />'),
  ...textual('p-title', (value) => `<Alert showIcon closable title=${value} />`),
  ...textual('p-description', (value) => `<Alert showIcon closable title="Invoice" description=${value} />`),
  ...textual('p-icon', (value) => `<Alert showIcon title="Invoice" icon=${value} />`),
  ...textual('p-action', (value) => `<Alert showIcon closable title="Invoice" action=${value} />`),
  'p-showIcon-live': values(
    `<Alert {showIcon} title="${LONG}" closable />\n<Button onclick={() => (showIcon = !showIcon)}>Icon</Button>`,
    async ({ section, view }) => {
      await press(section.getByRole('button', { name: 'Icon' }), view);
      must((await section.locator('.ads-alert-icon').count()) === 1, 'no icon');
    },
    '  let showIcon = $state(false);\n'
  ),
  'p-showIcon-rtl': values(`<div dir="rtl"><Alert showIcon title="تم الحفظ" /></div>`, ({ section }) => order(section, true)),
  'p-banner-rtl': values(`<div dir="rtl"><Alert banner closable title="صيانة الليلة" /></div>`, ({ section }) => order(section, true)),
  'p-banner-long': values(`<Alert banner closable title="${LONG}${LONG}" />`),
  'p-variant-forced': inForced('<Alert variant="filled" title="Saved" />\n<Alert banner title="Tonight" />'),
  'p-variant-live': values(
    `<Alert {variant} title="Saved" />\n<Button onclick={() => (variant = 'filled')}>Fill</Button>`,
    async ({ section, view }) => {
      const before = await alerts(section).evaluate((one) => one.offsetHeight);
      await press(section.getByRole('button', { name: 'Fill' }), view);
      must((await alerts(section).evaluate((one) => one.offsetHeight)) === before, 'the size changed');
    },
    `  let variant = $state<'outlined' | 'filled'>('outlined');\n`
  ),
  'p-closable-keyboard': values('<Alert title="First" closable />\n<Alert title="Second" closable />', async ({ page, section, focus }) => {
    await focus(section.getByRole('button', { name: 'Close' }).first());
    await page.keyboard.press('Enter');
    await section.getByText('First').waitFor({ state: 'detached' });
    await section.getByRole('button', { name: 'Close' }).focus();
    must((await alerts(section).count()) === 1, 'one press closed both');
  }),
  'p-closable-row': values(
    `<div class="row"><Alert title="${LONG}" closable /><Button>Next</Button></div>\n<div class="row"><Alert title="Short" closable /></div>\n<p>In a text <Alert title="${WORD}" closable /></p>`
  ),
  'p-onclose-double': values(
    '<Alert title="Saved" closable onclose={(event) => { event.preventDefault(); count += 1; }} />\n<p>Pressed {count}</p>',
    async ({ section }) => {
      await section.getByRole('button', { name: 'Close' }).dblclick();
      await section.getByText('Pressed 2').waitFor();
    },
    '  let count = $state(0);\n'
  ),
  'p-onclose-keyboard': values(
    '<Alert title="Saved" closable onclose={() => (count += 1)} />\n<p>Pressed {count}</p>',
    async ({ page, section, focus }) => {
      await focus(section.getByRole('button', { name: 'Close' }));
      await page.keyboard.press('Space');
      await section.getByText('Pressed 1').waitFor();
    },
    '  let count = $state(0);\n'
  ),
  'p-onafterclose-mid': values(
    '<Alert title="Saved" closable onafterclose={() => (gone += 1)} />\n<p>Gone {gone}</p>',
    async ({ page, section }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      // The second press lands on an alert that is folding up.
      await section.getByRole('button', { name: 'Close' }).evaluate((button) => {
        button.click();
        setTimeout(() => button.click(), 80);
      });
      await section.getByText('Gone 1').waitFor();
      await page.waitForTimeout(300);
      must((await section.getByText('Gone 1').count()) === 1, 'called twice');
    },
    '  let gone = $state(0);\n'
  ),
  'p-onafterclose-rapid': values(
    '{#each ["One", "Two", "Three"] as title (title)}<Alert {title} closable onafterclose={() => (gone += 1)} />{/each}\n<p>Gone {gone}</p>',
    async ({ page, section }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await section.locator('.ads-alert-close').evaluateAll((all) => all.forEach((button) => button.click()));
      await section.getByText('Gone 3').waitFor();
    },
    '  let gone = $state(0);\n'
  ),
  'p-labels-empty': values(`<Alert type="error" title="Not saved" labels={{ error: '' }} />`, async ({ section }) =>
    must((await section.getByRole('alert').textContent()).trim() === 'Not saved', 'a word is left')
  ),
  'p-labels-long': values(`<Alert type="error" title="Not saved" labels={{ error: '${LONG}' }} />`),
  'p-classNames-rtl': values(`<div dir="rtl"><Alert showIcon closable title="تم الحفظ" classNames={{ title: 'one', close: 'two' }} /></div>`, ({ section }) => order(section, true)),
  'p-classNames-forced': inForced(`<Alert showIcon closable title="Saved" classNames={{ root: 'one', icon: 'two' }} />`),
  'p-styles-huge': values(`<Alert showIcon closable title="Saved" styles={{ title: { 'font-size': '40px' }, root: { padding: 0 } }} />`),
  'p-styles-long': values(`<Alert showIcon closable title="${LONG}" styles={{ section: { 'max-width': '120px' } }} />`),
  ...textual('p-closeIcon', (value) => `<Alert title="Invoice" closable={{ closeIcon: ${value.replace(/^\{|\}$/g, '')} }} />`),
  'p-disabled-press': values('<Alert title="Busy" closable={{ disabled: true }} />', async ({ section }) => {
    await section.locator('.ads-alert-close').evaluate((button) => button.click());
    must((await alerts(section).count()) === 1, 'a disabled button closed it');
  }),
  'p-disabled-forced': inForced('<Alert title="Busy" closable={{ disabled: true }} />\n<Alert title="Ready" closable />'),
  ...textual('p-boundary-title', (value) => `<AlertErrorBoundary title=${value} description="Try later">${broken}</AlertErrorBoundary>`),
  ...textual('p-boundary-description', (value) => `<AlertErrorBoundary title="No report" description=${value}>${broken}</AlertErrorBoundary>`),
  'p-onerror-rapid': values(
    `<AlertErrorBoundary title="No report" onerror={(_, reset) => { count += 1; again = reset; }}>${broken}</AlertErrorBoundary>\n<Button onclick={() => again?.()}>Again</Button>\n<p>Failed {count}</p>`,
    async ({ section, view }) => {
      const again = section.getByRole('button', { name: 'Again' });
      for (let i = 0; i < 3; i++) await press(again, view);
      await section.getByText('Failed 4').waitFor();
      must((await alerts(section).count()) === 1, 'more than one alert');
    },
    '  let count = $state(0);\n  let again = $state<() => void>();\n'
  ),
  'p-onerror-throw': values(
    `<AlertErrorBoundary onerror={() => (told = true)}>{#if bad}{(() => { throw null; })()}{:else}Fine{/if}</AlertErrorBoundary>\n<Button onclick={() => (bad = true)}>Break</Button>\n<p>{told ? 'Told' : 'Quiet'}</p>`,
    async ({ section, view }) => {
      await press(section.getByRole('button', { name: 'Break' }), view);
      await section.getByText('Told').waitFor();
      must((await alerts(section).count()) === 1, 'no alert');
    },
    '  let bad = $state(false);\n  let told = $state(false);\n'
  ),
  'p-children-empty': values('<p>Before</p>\n<AlertErrorBoundary></AlertErrorBoundary>\n<AlertErrorBoundary>{""}</AlertErrorBoundary>\n<p>After</p>', async ({ section }) =>
    must((await alerts(section).count()) === 0, 'an alert with no failure')
  ),
  'p-children-nested': values(
    `<AlertErrorBoundary title="Outer"><p>Stays</p><AlertErrorBoundary title="Inner" description="Only this part">{#if bad}${broken}{:else}Fine{/if}</AlertErrorBoundary></AlertErrorBoundary>\n<Button onclick={() => (bad = true)}>Break</Button>`,
    async ({ section, view }) => {
      await press(section.getByRole('button', { name: 'Break' }), view);
      must((await section.getByText('Stays').count()) === 1 && (await section.getByText('Inner').count()) === 1, 'the outer part went too');
    },
    '  let bad = $state(false);\n'
  )
};
