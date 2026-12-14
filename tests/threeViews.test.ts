// The record of the check by eye in three views (scripts/three-views.mjs): the blocks come from the page, every cell is
// filled, a fault names its test, and a record older than its files fails.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  casesTemplate,
  checkCases,
  checkScenarios,
  clearResults,
  checkFolder,
  checkList,
  checkRecord,
  examplesUsing,
  freshness,
  HEADER,
  holdsMoreThanText,
  LEGACY,
  loadPage,
  pageApi,
  pageSections,
  parseCases,
  parseCovers,
  parseLevel,
  parseRecord,
  parseStamp,
  prepare,
  prepareList,
  sourceFolders,
  stamp,
  staleScenario,
  WIDTHS
} from '../scripts/three-views.mjs';

type Block = { key: string; title: string; kind: 'example' | 'section' };
type Hashes = { component: string; sections: string; rows: Record<string, string> };

const root = join(__dirname, '..');
const blocks: Block[] = [
  { key: 'basic', title: 'Basic', kind: 'example' },
  { key: 'disabled', title: 'Disabled', kind: 'example' },
  { key: '#api', title: 'API', kind: 'section' }
];
const hashes: Hashes = { component: 'c1', sections: 's1', rows: { basic: 'b1', disabled: 'd1' } };
const exists = (path: string) => path === 'e2e/alert.spec.ts';
const page = (over: { blocks?: Block[]; hashes?: Hashes } = {}) => ({
  name: 'Alert',
  component: 'alert',
  exists,
  date: '2026-12-20',
  blocks: over.blocks ?? blocks,
  hashes: over.hashes ?? hashes
});

/** Fills every empty cell with `ok` and every empty "Pressed" with a press. */
const fill = (markdown: string) =>
  markdown
    .split('\n')
    .map((line) => {
      if (!line.startsWith('| `')) return line;
      const cells = line.slice(2, -2).split(' | ');
      if (!cells[2]) cells[2] = cells[0].startsWith('`#') ? '—' : 'close; keys';
      for (let index = 3; index < cells.length; index++) if (!cells[index]) cells[index] = 'ok';
      return `| ${cells.join(' | ')} |`;
    })
    .join('\n');

/** A record made, filled in and stamped for `page()`. */
function stamped() {
  const result = stamp(fill(prepare(null, page()).markdown), page());
  expect(result.errors).toEqual([]);
  return result.markdown;
}

const setCell = (markdown: string, key: string, width: string, value: string) =>
  markdown
    .split('\n')
    .map((line) => {
      if (!line.startsWith(`| \`${key}\` |`)) return line;
      const cells = line.slice(2, -2).split(' | ');
      cells[3 + WIDTHS.indexOf(width)] = value;
      return `| ${cells.join(' | ')} |`;
    })
    .join('\n');

describe('three views: the blocks of a page', () => {
  it('a section is an <h2> with an id; the heading of the examples is not a block', () => {
    const source = [
      '<h2 id="when"><T k="b.h.when" /></h2>',
      '<h2 id="examples"><T k="b.h.ex" /></h2>',
      '<h2 id="api">API</h2>',
      '<h3 id="api-group">Group</h3>',
      '<TableWrap labelledby="api-group"><table class="api"></table></TableWrap>'
    ].join('\n');
    const { sections, problems } = pageSections(source, { 'b.h.when': { en: 'When to use' } });
    expect(problems).toEqual([]);
    expect(sections).toEqual([
      { key: '#when', title: 'When to use', kind: 'section', text: true },
      { key: '#api', title: 'API', kind: 'section', text: false }
    ]);
  });

  it('an <h2> with a computed id belongs to the section before it, as the API tables of Input', () => {
    const source = [
      '<h2 id="api">API</h2><p>Props.</p>',
      '{#each tables as table}<h2 id={table.id}>x</h2><TableWrap labelledby={table.id}></TableWrap>{/each}',
      '<h2 id="tokens">Tokens</h2><TableWrap labelledby="tokens"></TableWrap>'
    ].join('\n');
    expect(pageSections(source)).toEqual({
      sections: [
        { key: '#api', title: 'API', kind: 'section', text: false },
        { key: '#tokens', title: 'Tokens', kind: 'section', text: false }
      ],
      problems: []
    });
  });

  it('an <h2> with a computed id with no section before it is a problem: no block would hold it', () => {
    expect(pageSections('<h2 id={table.id}>x</h2>').problems[0]).toContain('computed id');
    expect(pageSections('<h2 id="examples">E</h2><h2 id={table.id}>x</h2>').problems[0]).toContain('computed id');
  });

  it('a section of paragraphs and lists only is text; a table, a block of code or a gallery is more', () => {
    expect(holdsMoreThanText('<ul><li><T k="a" /> <code>x</code></li></ul><p><Html html={x} /></p>')).toBe(false);
    expect(holdsMoreThanText('<p>Props.</p><TableWrap labelledby="api"></TableWrap>')).toBe(true);
    expect(holdsMoreThanText('<CodeBlock code={x} />')).toBe(true);
    expect(holdsMoreThanText('<IconGallery />')).toBe(true);
    // DatePicker, Form, Grid, Radio, Space and TimePicker draw their API tables with a snippet.
    expect(holdsMoreThanText("<h3>Range</h3>{@render props('api-range', rows)}")).toBe(true);
  });

  it('the style and the script of the page do not count for the last section', () => {
    const source = '<script>const a = 1;</script><h2 id="a11y-b">A11y</h2><ul><li>x</li></ul>\n<style>.x { color: red; }</style>';
    expect(pageSections(source).sections).toEqual([{ key: '#a11y-b', title: 'A11y', kind: 'section', text: true }]);
  });

  it('the source folders are the links of the page to src/lib', () => {
    const source = '<a href="{REPO}/tree/main/src/lib/Tag">src/lib/Tag</a> <a href="{REPO}/tree/main/src/lib/Tag/">x</a>';
    expect(sourceFolders(source)).toEqual(['src/lib/Tag']);
  });

  it('a real page: the examples of its data in order, then its sections', async () => {
    const tag = await loadPage(root, 'tag');
    expect(tag.problems).toEqual([]);
    expect(tag.name).toBe('Tag');
    expect(tag.blocks.filter((block: Block) => block.kind === 'example').map((block: Block) => block.key)).toEqual([
      'basic', 'colorful', 'status', 'add-remove', 'checkable', 'group', 'icon', 'disabled', 'long', 'semantic'
    ]);
    expect(tag.blocks.filter((block: Block) => block.kind === 'section').map((block: Block) => block.key)).toEqual([
      '#api', '#parts', '#tokens'
    ]);
    expect(tag.textSections.map((block: Block) => block.key)).toEqual(['#when', '#a11y-b']);
    expect(Object.keys(tag.hashes.rows)).toHaveLength(10);
  });
});

describe('three views: prepare', () => {
  it('a new record has a row per block, empty, and is not stamped as checked', () => {
    const { markdown, added } = prepare(null, page());
    expect(added).toEqual(['basic', 'disabled', '#api']);
    const record = parseRecord(markdown);
    expect(record.problems).toEqual([]);
    expect(record.rows.map((row: { key: string }) => row.key)).toEqual(['basic', 'disabled', '#api']);
    expect(markdown).toContain(`| ${HEADER.join(' | ')} |`);
    expect(record.stamp?.rows).toEqual({ basic: '?', disabled: '?', '#api': '?' });
  });

  it('run again while filling in, it keeps what is filled', () => {
    const half = setCell(prepare(null, page()).markdown, 'basic', '320', 'ok');
    const again = prepare(half, page());
    expect(again.emptied).toEqual([]);
    expect(parseRecord(again.markdown).rows[0].cells['320']).toBe('ok');
  });

  it('a changed example empties only its row', () => {
    const changed = prepare(stamped(), page({ hashes: { ...hashes, rows: { ...hashes.rows, basic: 'b2' } } }));
    expect(changed.emptied).toEqual(['basic']);
    const rows = parseRecord(changed.markdown).rows;
    expect(rows[0].cells['320']).toBe('');
    expect(rows[1].cells['320']).toBe('ok');
  });

  it('changed page data outside the examples empties the sections only', () => {
    expect(prepare(stamped(), page({ hashes: { ...hashes, sections: 's2' } })).emptied).toEqual(['#api']);
  });

  it('a changed component empties every row', () => {
    expect(prepare(stamped(), page({ hashes: { ...hashes, component: 'c2' } })).emptied).toEqual([
      'basic', 'disabled', '#api'
    ]);
  });

  it('a new block gets a row and a gone block loses its row; the text around the table stays', () => {
    const withNotes = stamped().replace(
      'Nothing yet.',
      '- **B1** (390): kept text. Test: `e2e/alert.spec.ts`. Also tried: the other sizes of the field.'
    );
    const next = page({
      blocks: [blocks[0], { key: 'banner', title: 'Banner', kind: 'example' }, blocks[2]],
      hashes: { ...hashes, rows: { basic: 'b1', banner: 'n1' } }
    });
    const result = prepare(withNotes, next);
    expect(result.added).toEqual(['banner']);
    expect(result.removed).toEqual(['disabled']);
    expect(result.markdown).toContain('kept text');
    expect(result.markdown).toContain('# Three views: Alert');
    expect(parseRecord(result.markdown).rows.map((row: { key: string }) => row.key)).toEqual(['basic', 'banner', '#api']);
  });
});

describe('three views: stamp and check', () => {
  it('a complete record, stamped, passes', () => {
    expect(checkRecord(stamped(), page())).toEqual([]);
  });

  it('stamp writes the date and the hashes of the files', () => {
    expect(parseStamp(stamped())).toEqual({
      date: '2026-12-20',
      component: 'c1',
      sections: 's1',
      rows: { basic: 'b1', disabled: 'd1', '#api': 's1' }
    });
  });

  it('stamp refuses an empty cell and names it', () => {
    const half = setCell(fill(prepare(null, page()).markdown), 'disabled', '768', '');
    expect(stamp(half, page()).errors).toEqual(['`disabled`: empty: 768']);
    expect(stamp(prepare(null, page()).markdown, page()).errors).toEqual([
      '`basic`: empty: Pressed, 320, 390, 768, 1024, 1100, 1440',
      '`disabled`: empty: Pressed, 320, 390, 768, 1024, 1100, 1440',
      '`#api`: empty: 320, 390, 768, 1024, 1100, 1440'
    ]);
  });

  it('stamp refuses a record whose blocks changed after the last stamp, until prepare empties them', () => {
    const changed = page({ hashes: { ...hashes, rows: { ...hashes.rows, disabled: 'd2' } } });
    expect(stamp(stamped(), changed).errors[0]).toContain('changed since the last check: disabled');
  });

  it('a record never stamped fails', () => {
    expect(checkRecord(fill(prepare(null, page()).markdown), page())).toEqual([
      'not checked yet: basic, disabled, #api; check them, fill them in, then stamp'
    ]);
  });

  it('a record without the stamp line fails', () => {
    const bare = stamped().replace(/<!--[\s\S]*-->/, '');
    expect(checkRecord(bare, page())[0]).toContain('not stamped');
  });

  it('a record older than its example fails and names the row', () => {
    const errors = checkRecord(stamped(), page({ hashes: { ...hashes, rows: { ...hashes.rows, basic: 'b2' } } }));
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('changed since the check: basic;');
  });

  it('a record older than the component fails on every row', () => {
    const errors = checkRecord(stamped(), page({ hashes: { ...hashes, component: 'c2' } }));
    expect(errors[0]).toContain('changed since the check: basic, disabled, #api;');
  });

  it('a new block of the page without a row fails, and so does the row of a removed block', () => {
    const next = page({
      blocks: [blocks[0], { key: 'banner', title: 'Banner', kind: 'example' }, blocks[2]],
      hashes: { ...hashes, rows: { basic: 'b1', banner: 'n1' } }
    });
    const errors = checkRecord(stamped(), next);
    expect(errors).toContain('no row for the example `banner` (Banner) of the page');
    expect(errors).toContain('the row `disabled` is not a block of the page (removed or renamed?)');
  });

  it('a cell is ok or the number of a fault', () => {
    const errors = checkRecord(setCell(stamped(), 'basic', '390', 'fine'), page());
    expect(errors).toEqual(['`basic`: the cell 390 is "fine"; it is `ok` or the number of a fault, as B1']);
  });

  it('an example says what was pressed; a section may not', () => {
    const markdown = stamped().replace('| close; keys |', '| — |');
    expect(checkRecord(markdown, page())).toEqual([
      '`basic`: "Pressed" says what was pressed and opened (or "nothing to press")'
    ]);
  });

  it('a fault in a cell is described with a test that exists', () => {
    const base = setCell(stamped(), 'basic', '390', 'B1');
    expect(checkRecord(base, page())[0]).toContain('B1 is in the table but not described');
    const missing = base.replace('Nothing yet.', '- **B1** (390): the card went past the screen. Test: `e2e/nope.spec.ts`. Also tried: the other placements.');
    expect(checkRecord(missing, page())).toEqual(['B1: the test `e2e/nope.spec.ts` does not exist']);
    const good = base.replace(
      'Nothing yet.',
      '- **B1** (390): the card went past the screen.\n  Test: `e2e/alert.spec.ts`. Also tried: the other placements and Popover.'
    );
    expect(checkRecord(good, page())).toEqual([]);
    const alone = base.replace('Nothing yet.', '- **B1** (390): the card went past the screen. Test: `e2e/alert.spec.ts`.');
    expect(checkRecord(alone, page())).toEqual([
      'B1: write "Also tried: <where>": the same attack on the items like it (other variants, sizes, statuses, other components)'
    ]);
  });

  it('a fault without a test passes only with the reason', () => {
    const base = setCell(stamped(), 'basic', '390', 'B1');
    const short = base.replace('Nothing yet.', '- **B1** (390): a shade. Also tried: the dark theme and the outlined look. No test: hard.');
    expect(checkRecord(short, page())[0]).toContain('No test: <why>');
    const reasoned = base.replace(
      'Nothing yet.',
      '- **B1** (390): a shade. Also tried: the dark theme and the outlined look. No test: a colour judged by eye only.'
    );
    expect(checkRecord(reasoned, page())).toEqual([]);
  });

  it('freshness: rows never stamped are pending, not stale', () => {
    expect(freshness(null, blocks, hashes)).toEqual({ pending: ['basic', 'disabled', '#api'], stale: [] });
  });
});

describe('three views: the properties and the methods', () => {
  const row = (name: string, type = 'string') => ({ name, type, default: '—', description: {} });

  it('a table of properties is an array of rows with a name and a type, named after its export', () => {
    const { properties, methods } = pageApi({
      demos: [{ slug: 'basic' }],
      apiRows: [row('size'), row('disabled')],
      textAreaApiRows: [row('autoSize')],
      itemTables: [{ id: 'items', title: 'Item', rows: [row('label')] }],
      methodRows: [{ name: 'focus', type: '() => void' }],
      funcRows: [row('confirm')],
      fnRows: [{ name: 'createFromIconfontCN', signature: '(options) => Component' }],
      tokenRows: [{ name: '--ads-x', value: '1px' }],
      partRows: [{ name: 'root' }],
      keyRows: [{ keys: 'Enter' }],
      constantRows: [{ name: 'xs', value: '0' }]
    });
    expect(properties).toEqual([
      { table: 'api', name: 'size' },
      { table: 'api', name: 'disabled' },
      { table: 'textArea', name: 'autoSize' },
      { table: 'items', name: 'label' }
    ]);
    expect(methods).toEqual([
      { table: 'method', name: 'focus' },
      { table: 'func', name: 'confirm' },
      { table: 'fn', name: 'createFromIconfontCN' }
    ]);
  });

  it('a real page: Input has its five tables of properties and two methods; Modal has its functions', async () => {
    const input = await loadPage(root, 'input');
    expect(new Set(input.properties.map((item: { table: string }) => item.table))).toEqual(
      new Set(['api', 'textArea', 'password', 'search', 'otp'])
    );
    expect(input.methods.map((item: { name: string }) => item.name)).toEqual(['focus', 'blur']);
    const modal = await loadPage(root, 'modal');
    expect(modal.methods.some((item: { table: string }) => item.table === 'func')).toBe(true);
  });

  it('the suggestion finds a property set in the code of an example, not a word in its text', () => {
    const sources = new Map([
      ['sizes', '<Input size="large" />'],
      ['bound', '<Input bind:value />'],
      ['short', '<Input {size} />'],
      ['option', 'const columns = [{ title: "A", sorter: true }];'],
      ['bare', '<Input\n  disabled\n/>'],
      ['method', 'onclick={() => input.focus()}'],
      ['prose', '<p>The size of the field and its value.</p>']
    ]);
    expect(examplesUsing('size', sources)).toEqual(['sizes', 'short']);
    expect(examplesUsing('value', sources)).toEqual(['bound']);
    expect(examplesUsing('sorter', sources)).toEqual(['option']);
    expect(examplesUsing('disabled', sources)).toEqual(['bare']);
    expect(examplesUsing('focus', sources)).toEqual(['method']);
    expect(examplesUsing('native attributes', sources)).toEqual([]);
  });

  const items = [
    { table: 'api', name: 'size' },
    { table: 'api', name: 'onChange' }
  ];
  const list = (rows: string[]) =>
    ['# x', '', '| Property | Table | Seen in | Note |', '| --- | --- | --- | --- |', ...rows, ''].join('\n');
  const good = ['| `size` | api | `sizes` |  |', '| `onChange` | api | not visual | a callback, nothing to see |'];

  it('a complete list passes', () => {
    expect(checkList(list(good), items, ['sizes', 'basic'], 'api')).toEqual([]);
  });

  it('a property of the page without a row fails, and so does the row of a property the page no longer has', () => {
    const errors = checkList(list([good[0], '| `gone` | api | `basic` |  |']), items, ['sizes', 'basic'], 'api');
    expect(errors).toEqual([
      'no row for the property `onChange` (api)',
      'the row `gone` (api) is not a property of the page (removed or renamed?)'
    ]);
  });

  it('a suggestion with "?" is not a check: it fails until a person confirms it', () => {
    const errors = checkList(list(['| `size` | api | `sizes`? |  |', good[1]]), items, ['sizes'], 'api');
    expect(errors).toEqual(['`size` (api): confirm the suggestion: look at the example, then remove the "?"']);
  });

  it('"Seen in" names examples that exist, or says "not visual" with the reason', () => {
    expect(checkList(list(['| `size` | api |  |  |', good[1]]), items, ['sizes'], 'api')[0]).toContain('"Seen in" is empty');
    expect(checkList(list(['| `size` | api | `nope` |  |', good[1]]), items, ['sizes'], 'api')).toEqual([
      '`size` (api): the page has no example `nope`'
    ]);
    expect(checkList(list([good[0], '| `onChange` | api | not visual | none |']), items, ['sizes'], 'api')).toEqual([
      '`onChange` (api): "not visual" needs the reason in "Note"'
    ]);
  });

  it('prepare lists every item with the suggested examples, keeps what is filled and drops what is gone', () => {
    const sources = new Map([['sizes', '<Input size="small" />']]);
    const first = prepareList(null, { name: 'Input', items, sources }, 'api');
    expect(first.markdown).toContain('| `size` | api | `sizes`? |  |');
    expect(first.markdown).toContain('| `onChange` | api |  |  |');
    const filled = first.markdown.replace('`sizes`? |', '`sizes` |');
    const next = prepareList(filled, { name: 'Input', items: [items[0], { table: 'api', name: 'status' }], sources }, 'api');
    expect(next.added).toEqual(['status (api)']);
    expect(next.removed).toEqual(['onChange (api)']);
    expect(next.markdown).toContain('| `size` | api | `sizes` |  |');
  });

  it('the folder: each file is checked; a file for methods the page does not have fails', () => {
    const base = { ...page(), properties: items, methods: [], slugs: ['basic', 'disabled', 'sizes'] };
    // The scenarios of this page are left out here (an empty page of blocks); they have tests of their own below.
    const lists = { ...base, blocks: base.blocks.filter((block: Block) => block.kind === 'section') };
    const listsOnly = { ...lists, hashes };
    expect(checkFolder({ blocks: stamped(), api: list(good), methods: null }, base)).toEqual([
      'cases.md is missing: the scenarios of the check'
    ]);
    expect(checkFolder({ blocks: null, api: null, methods: null }, listsOnly)).toEqual(['blocks.md is missing', 'api.md is missing']);
    expect(checkFolder({ blocks: null, api: list(good), methods: list([]) }, listsOnly)).toEqual([
      'blocks.md is missing',
      'methods.md: the page documents none; remove the file'
    ]);
  });
});

describe('three views: the scenarios', () => {
  const scenarioPage = {
    blocks: [
      { key: 'basic', title: 'Basic', kind: 'example' as const },
      { key: 'status', title: 'Status', kind: 'example' as const },
      { key: '#api', title: 'API', kind: 'section' as const }
    ],
    properties: [
      { table: 'api', name: 'value' },
      { table: 'api', name: 'onchange' }
    ],
    methods: [{ table: 'method', name: 'focus' }]
  };
  const apiList = [
    '| Property | Table | Seen in | Note |',
    '| --- | --- | --- | --- |',
    '| `value` | api | `basic` |  |',
    '| `onchange` | api | not visual | a callback, nothing to see |'
  ].join('\n');
  const methodList = ['| Method | Table | Seen in | Note |', '| --- | --- | --- | --- |', '| `focus` | method | `basic` |  |'].join('\n');
  const row = (id: string, level: string, covers: string, result = 'ok') =>
    `| ${id} | ${level} | ${covers} | do something | see something | ${result} |`;
  const all = '`basic`, `value` (api), `focus` (method)';
  const complete = [
    row('basic-1', 'typical', all),
    row('basic-2', 'typical', all),
    row('basic-3', 'middle', all),
    row('basic-4', 'edge [long-text, paste]', all),
    row('basic-5', 'edge [rapid]', all),
    row('basic-6', 'edge [keyboard-only]', '`basic`'),
    row('status-1', 'typical', '`status`'),
    row('status-2', 'typical', '`status`'),
    row('status-3', 'middle', '`status`'),
    row('status-4', 'edge [empty]', '`status`'),
    row('status-5', 'edge [zoom-200]', '`status`'),
    row('status-6', 'edge [disabled-mix, readonly]', '`status`')
  ];
  const cases = (rows: string[]) => `${casesTemplate('Input')}${rows.join('\n')}\n`;
  const run = { block: 'basic', run: async () => {} };
  const allSteps: Record<string, unknown> = Object.fromEntries(
    complete.map((line) => {
      const id = line.split('|')[1].trim();
      return [id, id === 'status-6' ? { manual: 'in the playground' } : { ...run, block: id.split('-')[0] }];
    })
  );
  const context = (over: Record<string, unknown> = {}) => ({
    page: scenarioPage,
    lists: { api: apiList, methods: methodList },
    faults: new Set(['B1']),
    steps: allSteps,
    ...over
  });

  it('"Covers" names blocks, properties and methods', () => {
    expect(parseCovers('`basic`, `value` (api), `focus` (method)')).toEqual([
      { name: 'basic', table: null },
      { name: 'value', table: 'api' },
      { name: 'focus', table: 'method' }
    ]);
  });

  it('a new cases.md has the table and no scenario', () => {
    const { rows, problems } = parseCases(casesTemplate('Input'));
    expect(problems).toEqual([]);
    expect(rows).toEqual([]);
  });

  it('complete scenarios with their steps pass', () => {
    expect(checkCases(cases(complete), context())).toEqual([]);
  });

  it('an example needs 2 typical, 1 middle and 3 edge scenarios with 3 attacks; a property or a method 1 and 2 with 2', () => {
    const fewer = [complete[0], complete[3], ...complete.slice(6)];
    const steps = Object.fromEntries(Object.entries(allSteps).filter(([id]) => fewer.some((line) => line.includes(`| ${id} |`))));
    expect(checkCases(cases(fewer), context({ steps }))).toEqual([
      '`basic`: its scenarios need at least 2 typical (has 1), 1 middle (has 0), 3 edge (has 1), 3 different attacks (has 2)',
      '`value` (api): its scenarios need at least 2 edge (has 1)',
      '`focus` (method): its scenarios need at least 2 edge (has 1)'
    ]);
  });

  it('the attacks count once each: the same attack twice is still one', () => {
    const same = complete.map((line) => line.replace('edge [rapid]', 'edge [paste]').replace('edge [keyboard-only]', 'edge [long-text]'));
    expect(checkCases(cases(same), context())).toEqual([
      '`basic`: its scenarios need at least 3 different attacks (has 2)'
    ]);
  });

  it('an edge scenario names attacks from the list; other levels name none', () => {
    expect(parseLevel('edge [long-text, paste]')).toEqual({ level: 'edge', attacks: ['long-text', 'paste'] });
    expect(parseLevel('typical')).toEqual({ level: 'typical', attacks: [] });
    const bare = complete.map((line) => line.replace('edge [rapid]', 'edge'));
    expect(checkCases(cases(bare), context())).toContain(
      'scenario basic-5: an edge scenario names its attacks, as `edge [long-text, paste]` (see ATTACKS)'
    );
    const unknown = complete.map((line) => line.replace('edge [rapid]', 'edge [hammer]'));
    expect(checkCases(cases(unknown), context())[0]).toContain('scenario basic-5: no attack "hammer"');
    const typed = complete.map((line) => line.replace('| typical |', '| typical [paste] |'));
    expect(checkCases(cases(typed), context())).toContain('scenario basic-1: only an edge scenario names attacks');
  });

  it('a property that is not visual needs no scenario', () => {
    expect(checkCases(cases(complete), context()).some((error: string) => error.includes('onchange'))).toBe(false);
  });

  it('a scenario without a result is not checked yet; a result is ok or a fault described in blocks.md', () => {
    const errors = checkCases(cases([row('basic-1', 'typical', '`basic`', ''), ...complete.slice(1)]), context());
    expect(errors).toContain('scenario basic-1: not checked yet (the result is empty)');
    expect(checkCases(cases([row('basic-1', 'typical', '`basic`', 'fine'), ...complete.slice(1)]), context())).toContain(
      'scenario basic-1: the result is `ok` or the number of a fault, as B1'
    );
    expect(checkCases(cases([row('basic-1', 'typical', '`basic`', 'B2'), ...complete.slice(1)]), context())).toContain(
      'scenario basic-1: B2 is not described under "## Found" of blocks.md'
    );
    expect(checkCases(cases([row('basic-1', 'typical', all, 'B1'), ...complete.slice(1)]), context())).toEqual([]);
  });

  it('a scenario covers only what the page has, at a level that exists, with an id written once', () => {
    const errors = checkCases(
      cases([...complete, row('x-1', 'hard', '`nope`, `size` (api)'), row('basic-1', 'typical', '`basic`')]),
      context({ steps: { ...allSteps, 'x-1': run } })
    );
    expect(errors).toContain('scenario x-1: the level "hard" is none of: typical, middle, edge');
    expect(errors).toContain('scenario x-1: covers `nope`, which is not a block of the page');
    expect(errors).toContain('scenario x-1: covers `size` (api), which is not a property or a method of the page');
    expect(errors).toContain('scenario basic-1 occurs twice');
  });

  it('every scenario has steps, or says how it was done by hand; steps of no scenario fail', () => {
    const fewer = Object.fromEntries(Object.entries(allSteps).filter(([id]) => id !== 'basic-2'));
    expect(checkCases(cases(complete), context({ steps: { ...fewer, 'gone-1': run } }))).toEqual([
      'scenario basic-2 has no steps in steps.mjs (or `manual` and how it was done by hand)',
      'steps.mjs has steps for gone-1, which is not a scenario of cases.md'
    ]);
    expect(checkCases(cases(complete), context({ steps: { ...allSteps, 'basic-2': { block: 'nope', run: async () => {} } } }))).toEqual([
      'scenario basic-2: its steps name an example of the page (`block`) and a `run` function, or say `manual`'
    ]);
    expect(checkCases(cases(complete), context({ steps: null }))).toEqual(['steps.mjs is missing: the steps of the scenarios']);
  });

  it('the folder: cases.md is needed for a page with examples', () => {
    const files = { blocks: null, api: apiList, methods: methodList, cases: null };
    expect(checkScenarios(files, scenarioPage, allSteps)).toEqual(['cases.md is missing: the scenarios of the check']);
    expect(checkScenarios(files, { ...scenarioPage, blocks: [scenarioPage.blocks[2]] }, allSteps)).toEqual([]);
  });

  it('recheck empties the results it is asked for, and only those', () => {
    const { markdown, emptied } = clearResults(cases(complete), (entry: { id: string }) => entry.id === 'status-1');
    expect(emptied).toEqual(['status-1']);
    expect(parseCases(markdown).rows.filter((entry: { result: string }) => entry.result === '').map((entry: { id: string }) => entry.id)).toEqual([
      'status-1'
    ]);
  });

  it('a change empties the results of the scenarios that look at it', () => {
    const rows = parseCases(cases(complete)).rows;
    const pick = (what: Parameters<typeof staleScenario>[0]) =>
      rows.filter(staleScenario(what)).map((entry: { id: string }) => entry.id);
    const none = { stale: [] as string[], componentChanged: false, dataChanged: false, steps: allSteps };
    expect(pick(none)).toEqual([]);
    const ids = (prefix: string) => rows.map((entry: { id: string }) => entry.id).filter((id: string) => id.startsWith(prefix));
    expect(pick({ ...none, stale: ['status'] })).toEqual(ids('status'));
    expect(pick({ ...none, dataChanged: true })).toEqual(['basic-1', 'basic-2', 'basic-3', 'basic-4', 'basic-5']);
    expect(pick({ ...none, componentChanged: true })).toEqual(ids(''));
  });
});

describe('three views: the repository', () => {
  it('LEGACY names pages that exist, in order, with no repeats', () => {
    expect(LEGACY).toEqual([...new Set(LEGACY)].sort());
  });

  it('`node scripts/three-views.mjs check` passes on the repository', () => {
    const run = spawnSync(process.execPath, ['scripts/three-views.mjs', 'check'], { cwd: root, encoding: 'utf8' });
    expect(run.stderr.replace(/^.*ExperimentalWarning.*\n?|^.*--trace-warnings.*\n?/gm, '')).toBe('');
    expect(run.status).toBe(0);
    expect(run.stdout).toContain('Three views:');
  });
});
