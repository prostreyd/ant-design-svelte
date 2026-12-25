// The record of the check by eye in three views (scripts/three-views.mjs): the blocks come from the page, every cell is
// filled, a fault names its test, and a record older than its files fails.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ATTACKS,
  casesTemplate,
  checkCases,
  checkScenarios,
  clearResults,
  checkFolder,
  checkList,
  checkRecord,
  examplesUsing,
  freshness,
  EVIDENCE,
  HEADER,
  holdsMoreThanText,
  KINDS,
  kindsOf,
  LEGACY,
  formatStamp,
  loadPage,
  pageApi,
  pageSections,
  parseCases,
  parseCovers,
  parseLevel,
  parseRecord,
  parseRuns,
  parseStamp,
  prepare,
  placeOf,
  prepareList,
  recordRuns,
  runKeys,
  sourceFolders,
  stamp,
  staleScenario,
  UNPLACED,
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

  it('an example called as a part of the stamp does not replace that part', () => {
    const rows = { date: 'r1', component: 'r2', sections: 'r3', basic: 'r4' };
    const line = formatStamp({ date: '2026-12-24', component: 'c1', sections: 's1', rows });
    expect(parseStamp(line)).toEqual({ date: '2026-12-24', component: 'c1', sections: 's1', rows });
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

  it('a `|` in a name would end the cell of the record, so it is written as a dot', () => {
    const { methods } = pageApi({ methodRows: [{ name: 'message.info | error(options)', type: '() => void' }] });
    expect(methods.map((item) => item.name)).toEqual(['message.info · error(options)']);
  });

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
      { table: 'api', name: 'size', type: 'string' },
      { table: 'api', name: 'disabled', type: 'string' },
      { table: 'textArea', name: 'autoSize', type: 'string' },
      { table: 'items', name: 'label', type: 'string' }
    ]);
    expect(methods).toEqual([
      { table: 'method', name: 'focus', type: '() => void' },
      { table: 'func', name: 'confirm', type: 'string' },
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
      { table: 'api', name: 'value', type: 'string | Snippet' },
      { table: 'api', name: 'onchange', type: '(value: string) => void' }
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
  const row = (id: string, level: string, covers: string, result = 'ok', place = 'A1 (H1 F1 R1 S2)') =>
    `| ${id} | ${level} | ${covers} | do something | see something | ${result} | ${place} |`;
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
    row('status-6', 'edge [disabled-mix, readonly]', '`status`'),
    row('p-value', 'edge [empty, only-spaces, long-text, rtl]', '`value` (api)'),
    row('p-focus', 'edge [rapid]', '`focus` (method)')
  ];
  const code = `{#each ['', '   ', 'a'.repeat(80), 'مرحبا'] as value}<Input {value} />{/each}`;
  const cases = (rows: string[]) => `${casesTemplate('Input')}${rows.join('\n')}\n`;
  const run = { block: 'basic', run: async () => {} };
  const allSteps: Record<string, unknown> = Object.fromEntries(
    complete.map((line) => {
      const id = line.split('|')[1].trim();
      if (id === 'p-value') return [id, { code, run: run.run }];
      return [id, { ...run, block: id === 'p-focus' ? 'basic' : id.split('-')[0] }];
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

  it('the four marks give one place each, and a silent fault goes one letter up', () => {
    const table = (notice: number) =>
      [1, 2, 3].map((harm) =>
        [1, 2, 3].map((frequency) =>
          [1, 2, 3].map((repeat) => placeOf(`(H${harm} F${frequency} R${repeat} S${notice})`)!.replace(/ \(.*/, '')).join(', ')
        )
      );
    expect(table(2)).toEqual([
      ['A1, A2, A3', 'A4, A5, A6', 'B7, B8, B9'],
      ['B1, B2, B3', 'B4, B5, B6', 'C4, C5, C6'],
      ['C1, C2, C3', 'D1, D2, D3', 'D4, D5, D6']
    ]);
    expect(table(1)).toEqual([
      ['A1, A2, A3', 'A4, A5, A6', 'B7 → A, B8 → A, B9 → A'],
      ['B1 → A, B2 → A, B3 → A', 'B4 → A, B5 → A, B6 → A', 'C4 → B, C5 → B, C6 → B'],
      ['C1 → B, C2 → B, C3 → B', 'D1 → C, D2 → C, D3 → C', 'D4 → C, D5 → C, D6 → C']
    ]);
  });

  it('a scenario has a place that agrees with its marks', () => {
    const placed = (place: string) => checkCases(cases([row('basic-1', 'typical', all, 'ok', place), ...complete.slice(1)]), context());
    for (const place of ['A4 (H1 F2 R1 S1)', 'A4 (H1 F2 R1 S2)', 'B7 → A (H1 F3 R1 S1)', 'D6 (H3 F3 R3 S2)']) expect(placed(place)).toEqual([]);
    for (const place of ['A1', 'A4 silent', 'B7 → A', 'A1 (H1 F1 R1)', 'A1 (H4 F1 R1 S2)', 'A1 (H1 F1 R1 S3)', 'A1 (F1 H1 R1 S2)', 'A1 (H1 F1 R1 S2) x']) {
      expect(placed(place)).toEqual([`scenario basic-1: the place "${place}" has no four marks, as \`A4 (H1 F2 R1 S2)\` (see PLACES)`]);
    }
    for (const [place, right] of [
      ['A1 (H3 F3 R3 S2)', 'D6 (H3 F3 R3 S2)'],
      ['B7 (H1 F3 R1 S1)', 'B7 → A (H1 F3 R1 S1)'],
      ['B7 → A (H1 F3 R1 S2)', 'B7 (H1 F3 R1 S2)'],
      ['(H1 F1 R1 S2)', 'A1 (H1 F1 R1 S2)']
    ] as const) {
      expect(placed(place)).toEqual([`scenario basic-1: the place "${place}" is not the one of its marks, \`${right}\` (see PLACES)`]);
    }
    expect(placed('')).toEqual([
      '1 scenarios without a "Place" (as `A4 (H1 F2 R1 S2)`: harm, how often, how easy to repeat, silent or loud): basic-1'
    ]);
  });

  it('a place without marks passes only where the check began before them', () => {
    const short = (component: string, place: string) =>
      checkCases(cases([row('basic-1', 'typical', all, 'ok', place), ...complete.slice(1)]), context({ component }));
    for (const place of ['A4', 'A4 silent', 'B7 → A', 'A4 (H1 F2 R1 S2)']) expect(short('select', place)).toEqual([]);
    for (const [component, place] of [['select', 'A7'], ['select', 'A1 (H3 F3 R3 S2)'], ['table', 'A4']] as const) {
      expect(short(component, place)).toHaveLength(1);
    }
  });

  it('a record from before the places passes, and takes no new scenario without one', () => {
    const allowed = UNPLACED.table;
    const old = (rows: number) => {
      const lines = Array.from({ length: rows }, (_, index) => row(`old-${index}`, 'typical', '`basic`').replace(' A1 (H1 F1 R1 S2) |', ''));
      return [...complete, ...lines];
    };
    const steps = { ...allSteps, ...Object.fromEntries(Array.from({ length: allowed + 1 }, (_, index) => [`old-${index}`, run])) };
    const check = (rows: number, markdown = cases(old(rows))) =>
      checkCases(markdown, context({ component: 'table', steps })).filter((error: string) => !error.startsWith('steps.mjs has steps'));
    expect(check(allowed)).toEqual([]);
    expect(check(allowed + 1)).toEqual([
      `${allowed + 1} scenarios without a "Place" (as \`A4 (H1 F2 R1 S2)\`: harm, how often, how easy to repeat, silent or loud): at most ${allowed} written before the places may be`
    ]);
    // The table without the last column, as every record had it.
    const before = cases(complete.map((line) => line.replace(' A1 (H1 F1 R1 S2) |', ''))).replace(' Result | Place |', ' Result |').replace(/( ---) \|\n/, '$1\n');
    expect(check(0, before)).toEqual([]);
  });

  it('a place is not a part of the run: rating a scenario asks for no new one', () => {
    const what = { hashes: { component: 'c1', sections: 's1', rows: {} }, steps: allSteps, source: '' };
    const keys = (place: string) => runKeys(parseCases(cases([row('basic-1', 'typical', all, 'ok', place)])).rows, what);
    expect(keys('A1 (H1 F1 R1 S2)')).toEqual(keys(''));
  });

  it('an example needs 2 typical, 1 middle and 3 edge scenarios with 3 attacks; a property or a method 1 and 2 with 2', () => {
    const fewer = [complete[0], ...complete.slice(5)].map((line) => line.replace('edge [keyboard-only]', 'edge [rapid]'));
    const steps = Object.fromEntries(Object.entries(allSteps).filter(([id]) => fewer.some((line) => line.includes(`| ${id} |`))));
    expect(checkCases(cases(fewer), context({ steps }))).toEqual([
      '`basic`: its scenarios need at least 2 typical (has 1), 1 middle (has 0), 3 edge (has 1), 3 different attacks (has 1)',
      '`value` (api): its scenarios need at least 2 edge (has 1)',
      '`focus` (method): its scenarios need at least 2 edge (has 1), 2 different attacks (has 1)'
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

  it('every scenario has steps, in an example or with a code of its own; steps of no scenario fail', () => {
    const without = Object.fromEntries(Object.entries(allSteps).filter(([id]) => id !== 'basic-2'));
    expect(checkCases(cases(complete), context({ steps: { ...without, 'gone-1': run } }))).toEqual([
      'scenario basic-2 has no steps in steps.mjs',
      'steps.mjs has steps for gone-1, which is not a scenario of cases.md'
    ]);
    const wrong = 'scenario basic-2: its steps name an example of the page (`block`), or have a `code` for the playground, and a `run` function';
    for (const step of [{ block: 'nope', run: run.run }, { block: 'basic' }, { code }, { code, block: 'basic', run: run.run }]) {
      expect(checkCases(cases(complete), context({ steps: { ...allSteps, 'basic-2': step } }))).toEqual([wrong]);
    }
    expect(checkCases(cases(complete), context({ steps: null }))).toEqual(['steps.mjs is missing: the steps of the scenarios']);
  });

  it('nothing is done by hand: a step that only says how is refused', () => {
    expect(checkCases(cases(complete), context({ steps: { ...allSteps, 'basic-2': { manual: 'in the playground' } } }))).toEqual([
      'scenario basic-2: nothing is done by hand: give its steps the `code` for the playground and a `run` that checks it'
    ]);
  });

  it('a property and a method have an edge scenario of their own, that covers no other', () => {
    const shared = complete.map((line) => (line.startsWith('| p-') ? line.replace(/`(value|focus)` \(\w+\)/, '`value` (api), `focus` (method)') : line));
    expect(checkCases(cases(shared), context())).toEqual([
      '`value` (api): needs an edge scenario of its own, that covers no other property or method',
      '`focus` (method): needs an edge scenario of its own, that covers no other property or method'
    ]);
  });

  it('the kind of a value comes from its type, or from the note', () => {
    const kinds = (name: string, type: string, note?: string) => kindsOf({ table: 'api', name, type }, note);
    expect(kinds('text', 'string | Snippet')).toEqual(['text']);
    expect(kinds('color', 'string')).toEqual(['color']);
    expect(kinds('count', 'number | string | Snippet')).toEqual(['text', 'number']);
    expect(kinds('size', "'medium' | 'small'")).toEqual(['other']);
    expect(kinds('offset', 'readonly [number | string, number | string]')).toEqual(['other']);
    expect(kinds('styles', "Partial<Record<'root' | 'x', string | number>>")).toEqual(['other']);
    expect(kinds('width', 'number | string', 'kind: number; a CSS length, not a text')).toEqual(['number']);
    for (const attack of Object.values(KINDS).flat()) expect(Object.values(ATTACKS).flat(), attack).toContain(attack);
  });

  it('a note names a kind that exists, with the reason', () => {
    const items = [{ table: 'api', name: 'width', type: 'string' }];
    const note = (text: string) =>
      checkList(['| Property | Table | Seen in | Note |', '| --- | --- | --- | --- |', `| \`width\` | api | \`basic\` | ${text} |`].join('\n'), items, ['basic'], 'api');
    expect(note('kind: other; a CSS length, not a text')).toEqual([]);
    for (const text of ['kind: other', 'kind: other; short', 'kind: length; a CSS length, not a text']) {
      expect(note(text), text).toEqual(['`width` (api): a kind is written `kind: other; <why>`, one of: text, color, number, other']);
    }
  });

  it('the attacks of the kind are in the own scenario; a shared one does not count for them', () => {
    const less = complete.map((line) => line.replace('edge [empty, only-spaces, long-text, rtl]', 'edge [empty, rtl]').replace('edge [long-text, paste]', 'edge [long-text, only-spaces]'));
    expect(checkCases(cases(less), context())).toEqual([
      '`value` (api): its own edge scenarios need the attacks of a text in their code: only-spaces, long-text'
    ]);
  });

  it('a named attack is in the code: a word in the table proves nothing', () => {
    const steps = { ...allSteps, 'p-value': { code: code.replace("'   '", "'one'"), run: run.run } };
    expect(checkCases(cases(complete), context({ steps }))).toEqual([
      'scenario p-value: says "only-spaces", but its code holds no such value',
      '`value` (api): its own edge scenarios need the attacks of a text in their code: only-spaces'
    ]);
    const other = { ...allSteps, 'p-value': { code: code.replaceAll('value', 'label'), run: run.run } };
    expect(checkCases(cases(complete), context({ steps: other }))[0]).toContain('need the attacks of a text in their code: empty, only-spaces');
  });

  it.each([
    ['empty', 'text=""', 'text="a"'],
    ['only-spaces', "['   ']", "['a', 'b']"],
    ['only-spaces', "'\\n\\t'", "'\\na'"],
    ['long-text', "'x'.repeat(80)", 'text="short"'],
    ['long-text', `text="${'word '.repeat(12)}"`, 'title="a" text="b"'],
    ['rtl', '<div dir="rtl">', '<div dir="ltr">'],
    ['rtl', "'جديد'", "'new'"],
    ['zero', 'count={0}', 'count={10} style="margin: 0.5px"'],
    ['negative', '[-5]', '[5]'],
    ['huge', '1e21', '100'],
    ['huge', '123456789', 'color="#123456"'],
    ['transparent', 'color="Transparent"', 'color="red"'],
    ['current-color', 'color="currentColor"', 'color="red"']
  ])('the evidence of %s: %s, and not %s', (attack, yes, no) => {
    expect(EVIDENCE[attack as keyof typeof EVIDENCE].test(yes)).toBe(true);
    expect(EVIDENCE[attack as keyof typeof EVIDENCE].test(no)).toBe(false);
  });

  describe('the runs', () => {
    const source = 'export default {}';
    const over = { hashes: { component: 'c1', sections: 's1', rows: { basic: 'b1', status: 't1' } }, steps: allSteps, source };
    const keys = (markdown: string, what: Partial<typeof over> = {}) => runKeys(parseCases(markdown).rows, { ...over, ...what });
    const empty = cases(complete.map((line) => line.replace('| ok |', '|  |')));
    const ranAll = () => recordRuns(empty, { passed: keys(empty), failed: [] });

    it('a run that passed writes ok and the code it passed on; the number of a fault stays', () => {
      const withFault = empty.replace('| basic-1 | typical | `basic`, `value` (api), `focus` (method) | do something | see something |  | A1 (H1 F1 R1 S2) |', row('basic-1', 'typical', all, 'B1'));
      const markdown = recordRuns(withFault, { passed: keys(withFault), failed: [] });
      const results = parseCases(markdown).rows.map((entry: { result: string }) => entry.result);
      expect(results[0]).toBe('B1');
      expect(new Set(results.slice(1))).toEqual(new Set(['ok']));
      expect(parseRuns(markdown)).toEqual(keys(withFault));
      expect(checkCases(markdown, context({ keys: keys(markdown) }))).toEqual([]);
    });

    it('a run that failed takes the ok and the code away, and the check names it', () => {
      const markdown = recordRuns(ranAll(), { passed: new Map(), failed: ['status-1'] });
      expect(checkCases(markdown, context({ keys: keys(markdown), component: 'input' }))).toEqual([
        'scenario status-1: not checked yet (the result is empty)',
        '1 of 14 scenarios not run on this code: `npm run three-views:cases -- input status-1`'
      ]);
    });

    it('an ok written by hand is not a run', () => {
      expect(checkCases(cases(complete), context({ keys: keys(cases(complete)), component: 'input' }))).toEqual([
        '14 of 14 scenarios not run on this code: `npm run three-views:cases -- input`'
      ]);
    });

    it('a change of the code makes old the runs that look at it', () => {
      const old = (what: Partial<typeof over>, markdown = ranAll()) => {
        const now = keys(markdown, what);
        return [...parseRuns(ranAll())].filter(([id, key]) => now.get(id) !== key).map(([id]) => id);
      };
      const every = parseCases(empty).rows.map((entry: { id: string }) => entry.id);
      expect(old({})).toEqual([]);
      expect(old({ hashes: { ...over.hashes, component: 'c2' } })).toEqual(every);
      expect(old({ source: 'export default { changed }' })).toEqual(every);
      expect(old({ hashes: { ...over.hashes, rows: { basic: 'b1', status: 't2' } } })).toEqual(every.filter((id: string) => id.startsWith('status')));
      expect(old({ hashes: { ...over.hashes, sections: 's2' } })).toEqual(['basic-1', 'basic-2', 'basic-3', 'basic-4', 'basic-5', 'p-value', 'p-focus']);
      // What a scenario promises is a part of it: it cannot be rewritten after the run.
      expect(old({}, ranAll().replace('| status-2 | typical | `status` | do something | see something |', '| status-2 | typical | `status` | do something | see more |'))).toEqual(['status-2']);
    });

    it('recheck forgets the runs it is asked for', () => {
      const { markdown } = clearResults(ranAll(), (entry: { id: string }) => entry.id === 'status-1');
      expect(parseRuns(markdown).has('status-1')).toBe(false);
      expect(parseRuns(markdown).size).toBe(complete.length - 1);
    });

    it('a scenario that is gone takes its run with it', () => {
      const gone = ranAll().split('\n').filter((line: string) => !line.startsWith('| status-1 |')).join('\n');
      expect(parseRuns(recordRuns(gone, { passed: new Map(), failed: [] })).has('status-1')).toBe(false);
    });
  });

  it('the folder: cases.md is needed for a page with examples', () => {
    const files = { blocks: null, api: apiList, methods: methodList, cases: null };
    expect(checkScenarios(files, scenarioPage, allSteps)).toEqual(['cases.md is missing: the scenarios of the check']);
    expect(checkScenarios(files, { ...scenarioPage, blocks: [scenarioPage.blocks[2]] }, allSteps)).toEqual([]);
  });

  it('the number of a fault stays when the results are emptied: it tells what was found', () => {
    const found = cases([row('basic-1', 'typical', all, 'B1'), ...complete.slice(1)]);
    const { markdown } = clearResults(found, () => true);
    expect(parseCases(markdown).rows.map((entry: { result: string }) => entry.result).filter(Boolean)).toEqual(['B1']);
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
    expect(pick({ ...none, dataChanged: true })).toEqual(['basic-1', 'basic-2', 'basic-3', 'basic-4', 'basic-5', 'p-value', 'p-focus']);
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
