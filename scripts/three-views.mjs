// The record of the check by eye in three views, a folder per component page, `specs/three-views/<component>/`:
//   blocks.md   every block of the page (each example, each section that holds more than text) looked at and used in
//               a browser at six widths: a phone (320 and 390 px), a tablet (768 and 1024 px) and a desktop (1100 and
//               1440 px); a row per block, a cell per width, and a stamp of the files the check was made for
//   api.md      every property of the API tables of the page: the example in which it was seen, or "not visual" and why
//   methods.md  the same for the methods and functions (only for a page that documents some)
//   cases.md    the scenarios of the check: each example, and each property and method that shows something, is
//               covered by a typical scenario and an edge one (an attempt to break it), with the result; at the end
//               the runs, written by scripts/three-views-cases.mjs: the code each scenario last passed on
//   steps.mjs   the steps of the scenarios, run by scripts/three-views-cases.mjs in the ten views: in an example of the
//               page, or in the playground with a code of its own (a value that no example has)
// `npm run check:docs` runs `check`, so a record that misses a block or a property, has an empty cell or is older than
// its files fails CI.
//
//   node scripts/three-views.mjs prepare <component>  make the record, or bring it up to date with the page: a new
//                                                      block or property gets a row, a gone one loses its row, a
//                                                      changed block is emptied; a property gets a suggestion of the
//                                                      examples that use it, ending with "?", to confirm by eye
//   node scripts/three-views.mjs recheck <component> [id...]  forget the runs of the scenarios (all, or the ones
//                                                      named), to run and look at them again
//   node scripts/three-views.mjs stamp <component>    after the check: stamp the record with the files it was made for
//   node scripts/three-views.mjs check                every record is complete and newer than its files
//
// The blocks and the properties come from the page, not from the record: the examples are `demos` of the page data
// (`docs/src/docs/data/<component>.ts`, by slug), the sections are the `<h2 id="...">` of the page, the properties and
// the methods are the tables of the page data. What counts as a change: the sources of the component (the folders the
// page links to under "Source"), the page itself, the example registry and the shared parts of the examples empty the
// whole table of blocks; an example file or its entry in `demos` empties its row; the rest of the page data (API,
// parts, tokens) empties the rows of the sections. Shared code of the library does not count: the browser tests of the
// site watch it.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const WIDTHS = ['320', '390', '768', '1024', '1100', '1440'];
export const HEADER = ['Block', 'Title', 'Pressed', ...WIDTHS];
export const PAGES = 'docs/src/routes/[[lang=lang]]/components';
export const RECORDS = 'specs/three-views';
export const FOUND = '## Found';
export const FILES = { blocks: 'blocks.md', api: 'api.md', methods: 'methods.md', cases: 'cases.md', steps: 'steps.mjs' };
export const CASES_HEADER = ['Id', 'Level', 'Covers', 'Case', 'Expected', 'Result', 'Place'];
/** A record from before the places has no last column, and a row without a place may leave its last cell out. */
const isCaseRow = (cells) => cells.length === CASES_HEADER.length || cells.length === CASES_HEADER.length - 1;
/**
 * The place of a scenario in the queue and the four marks it comes from, `A4 (H1 F2 R1 S2)`: what happens if the scenario breaks.
 * In every mark 1 matters most.
 *
 *   H harm: 1 high, 2 medium, 3 low            F frequency: 1 often, 2 sometimes, 3 rarely
 *   R to repeat: 1 easy, 2 middling, 3 hard    S notice: 1 silent (nobody would see the fault), 2 loud
 *
 *         F1             F2             F3            (each: R1, R2, R3)
 *   H1    A1 A2 A3       A4 A5 A6       B7 B8 B9
 *   H2    B1 B2 B3       B4 B5 B6       C4 C5 C6
 *   H3    C1 C2 C3       D1 D2 D3       D4 D5 D6
 *
 * A silent fault goes one letter up: `B7 → A (H1 F3 R1 S1)`. In A, which has none above, S1 alone tells it.
 */
const PLACES = [['A1', 'A4', 'B7'], ['B1', 'B4', 'C4'], ['C1', 'D1', 'D4']];
const MARKS = /\(H([1-3]) F([1-3]) R([1-3]) S([12])\)$/;
/** The components whose places may still be short, as `B7 → A` or `A4 silent`: their check began before the marks. Nobody joins them. */
const SHORT = { components: ['select'], place: /^(?:A[1-6](?: silent)?|B[1-9](?: → A)?|C[1-6](?: → B)?|D[1-6](?: → C)?)$/ };
/** The place that the marks at the end of a cell give, written in full; `null` when the four marks are not there. */
export function placeOf(cell) {
  const marks = MARKS.exec(cell);
  if (!marks) return null;
  const [harm, frequency, repeat, notice] = marks.slice(1).map(Number);
  const [letter, first] = PLACES[harm - 1][frequency - 1];
  const up = notice === 1 && letter !== 'A' ? ` → ${'ABC'['BCD'.indexOf(letter)]}` : '';
  return `${letter}${Number(first) + repeat - 1}${up} ${marks[0]}`;
}
/**
 * How many scenarios of a component may be without a place: the ones written before the places came. A number only goes
 * down, as the scenarios are rated; a component that is not here rates every one.
 */
export const UNPLACED = {
  alert: 119, badge: 96, button: 142, card: 150, checkbox: 99, 'config-provider': 106, 'date-picker': 268,
  divider: 69, drawer: 226, dropdown: 152, empty: 73, form: 309, grid: 171, icon: 86, input: 229, menu: 195,
  message: 189, modal: 269, notification: 237, pagination: 143, popconfirm: 123, popover: 115, radio: 163,
  select: 220, skeleton: 106, space: 128, spin: 86, switch: 80, table: 474, tabs: 191, tag: 121, 'time-picker': 244,
  tooltip: 118, tree: 168, typography: 178
};
/** The levels of a scenario: the usual use, a use in between, and an attempt to break it. */
export const LEVELS = ['typical', 'middle', 'edge'];

/**
 * The ways to break an element. An edge scenario names the ones it uses: `edge [long-text, paste]`. A narrow phone and
 * the dark theme are not in the list: every scenario runs in them anyway.
 */
export const ATTACKS = {
  text: ['long-text', 'no-spaces', 'empty', 'only-spaces', 'emoji', 'rtl', 'paste', 'zero-width'],
  values: ['zero', 'negative', 'huge', 'wrong-value', 'transparent', 'current-color', 'live-change'],
  lists: ['no-items', 'one-item', 'many-items', 'long-item'],
  timing: ['double-click', 'rapid', 'mid-animation'],
  input: ['keyboard-only', 'touch-only', 'tab-back', 'escape-midway'],
  screen: ['zoom-200', 'large-font', 'forced-colors'],
  states: ['disabled-mix', 'readonly', 'change-while-open']
};
const ATTACK_NAMES = Object.values(ATTACKS).flat();

/**
 * The attacks a property needs by the kind of its value, in edge scenarios of its own (that cover no other property): a
 * fault found in one property is then looked for in every one like it. The kind is read from the type of the API
 * table; a `Note` of api.md that starts with `kind: other; <why>` (or another kind) wins, as for a CSS length.
 */
export const KINDS = {
  text: ['empty', 'only-spaces', 'long-text', 'rtl'],
  color: ['wrong-value', 'transparent', 'current-color'],
  number: ['zero', 'negative', 'huge'],
  other: []
};

/** What the code of a scenario must hold when it names an attack: a name alone proves nothing. */
export const EVIDENCE = {
  empty: /(["'`])\1/,
  'only-spaces': /(["'`])(?:\s|\\[nt])+\1/,
  'long-text': /\.repeat\(|(["'`])[^"'`\n]{50,}\1|>[^<>{}\n]{50,}</,
  rtl: /rtl|[\u0590-\u06ff]/i,
  zero: /(?<![\w.#-])0(?![\w.%])/,
  negative: /-\s?\d/,
  huge: /(?<![#\w])\d{6,}|\de\+?\d{2}|Infinity|MAX_/,
  transparent: /transparent/i,
  'current-color': /currentcolor/i
};

/**
 * The least each item needs: scenarios of each level, and different attacks over its edge scenarios. An example is
 * used most and has the most to break; a property or a method is often covered by the scenarios of its examples too.
 */
export const MINIMUM = {
  example: { typical: 2, middle: 1, edge: 3, attacks: 3 },
  property: { typical: 1, middle: 0, edge: 2, attacks: 2 },
  method: { typical: 1, middle: 0, edge: 2, attacks: 2 }
};

/** The level cell of a scenario: `typical`, `middle`, or `edge [attack, attack]`. */
export function parseLevel(cell) {
  const match = /^(\w+)\s*(?:\[([^\]]*)\])?$/.exec(cell.trim());
  if (!match) return { level: cell.trim(), attacks: [] };
  const attacks = (match[2] ?? '').split(',').map((name) => name.trim()).filter(Boolean);
  return { level: match[1], attacks };
}
export const LIST_HEADER = { api: ['Property', 'Table', 'Seen in', 'Note'], methods: ['Method', 'Table', 'Seen in', 'Note'] };
const NOT_VISUAL = 'not visual';

/**
 * Pages made before the record was required (2026-12-14) that still have none. Every page has one since 2026-12-24.
 * @type {string[]}
 */
export const LEGACY = [];

const MIN_REASON = 15;
const STAMP = /<!--\s*three-views stamp:([^>]*?)-->/;
const PENDING = '?';

/**
 * @typedef {{ key: string, title: string, kind: 'example' | 'section' }} Block
 * @typedef {{ component: string, sections: string, rows: Record<string, string> }} Hashes
 * @typedef {{ key: string, title: string, pressed: string, cells: Record<string, string> }} Row
 * @typedef {{ date?: string, component?: string, sections?: string, rows: Record<string, string> }} Stamp
 * @typedef {{ table: string, name: string, type?: string }} Item
 * @typedef {{ blocks: string | null, api: string | null, methods: string | null, cases?: string | null }} Files
 * @typedef {{ id: string, level: string, covers: { name: string, table: string | null }[], coversText: string,
 *   what: string, expected: string, result: string, place: string }} CaseRow
 * @typedef {{ blocks: Block[], hashes: Hashes, exists: (path: string) => boolean, component: string,
 *   properties: Item[], methods: Item[], slugs: string[] }} PageFacts
 */

/**
 * The tags of plain text. A section made of them only (as "When to use" and "Accessibility": paragraphs and lists)
 * gets no row in the record: text wraps at any width, and the layout of text is the same on every page, which the
 * tests of the site watch. Anything else (a table, a block of code, an example, a gallery) makes the section a row.
 */
export const TEXT_TAGS = [
  'T', 'Html', 'HtmlLang', 'p', 'ul', 'ol', 'li', 'a', 'code', 'strong', 'em', 'b', 'i', 'br', 'span', 'div', 'small',
  'kbd', 'h3', 'h4', 'dl', 'dt', 'dd', 'blockquote'
];

/** Whether a piece of page markup holds anything but text. A rendered snippet may hold anything: it counts as more. */
export function holdsMoreThanText(markup) {
  if (/\{@render\b/.test(markup)) return true;
  return [...markup.matchAll(/<([A-Za-z][\w.-]*)/g)].some((match) => !TEXT_TAGS.includes(match[1]));
}

/**
 * The sections of a page: every `<h2>` with a literal id, except the heading of the examples. A section runs to the
 * next such heading: an `<h2>` whose id is computed (drawn in a loop, as the API tables of Input) belongs to the section
 * before it, as an `<h3>` does. `text` marks a section of plain text only (see TEXT_TAGS): it is photographed, but
 * the record has no row for it.
 * @param {string} source the `+page.svelte` of the page
 * @param {Record<string, { en: string }>} strings the texts of the site, for headings written as `<T k="..." />`
 * @returns {{ sections: (Block & { text: boolean })[], problems: string[] }}
 */
export function pageSections(source, strings = {}) {
  const markup = source.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '');
  const sections = [];
  const problems = [];
  let current = null;
  let open = null;
  const close = (at) => {
    if (open) open.section.text = !holdsMoreThanText(markup.slice(open.from, at));
    open = null;
  };
  for (const match of markup.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g)) {
    const id = /\bid=(?:"([^"]*)"|\{([^}]*)\})/.exec(match[1]);
    if (!id) continue;
    if (id[2] !== undefined) {
      if (current === null || current === 'examples') {
        problems.push(
          `a heading with a computed id ({${id[2]}}) comes before any section after the examples: give the <h2> ` +
            'before it a literal id, or write this one literally'
        );
      }
      continue;
    }
    close(match.index);
    current = id[1];
    if (id[1] === 'examples') continue;
    const key = /<T\s+k="([^"]+)"/.exec(match[2]);
    const title = key ? (strings[key[1]]?.en ?? key[1]) : match[2].replace(/<[^>]*>/g, '').trim();
    const section = { key: `#${id[1]}`, title: title || id[1], kind: 'section', text: false };
    sections.push(section);
    open = { section, from: match.index + match[0].length };
  }
  close(markup.length);
  return { sections, problems };
}

/** The folders of the library the page names as the source of the component. */
export function sourceFolders(source) {
  return [...new Set([...source.matchAll(/tree\/main\/(src\/lib\/[\w./-]+)/g)].map((match) => match[1].replace(/\/$/, '')))];
}

/** Exports of the page data that are not tables of properties or methods. */
const NOT_API = ['demos', 'tokenRows', 'partRows', 'keyRows', 'constantRows'];

/** A table of methods or functions: `methodRows`, `funcRows` (Modal.confirm and the rest), `fnRows` (Icon). */
export const isMethodTable = (name) => /^(method|func|fn)[A-Z]?/.test(name);

/**
 * The properties and the methods the page documents, from its data. A table of properties is an array of rows with a
 * `name` and a `type`, or an array of tables with `rows` (the item tables of Dropdown and Menu); a table of methods is
 * named as `isMethodTable` says. The table is named after its export: `apiRows` is `api`, `textAreaApiRows` is
 * `textArea`.
 * @param {Record<string, unknown>} data the exports of `docs/src/docs/data/<component>.ts`
 * @returns {{ properties: Item[], methods: Item[] }}
 */
export function pageApi(data) {
  const properties = [];
  const methods = [];
  const label = (name) => name.replace(/(Api)?(Rows|Tables)$/, '') || name;
  const add = (table, rows, into) => {
    for (const row of rows) {
      // A `|` would end the cell of the table of the record.
      const name = typeof row?.name === 'string' ? row.name.replaceAll('|', '·') : null;
      if (name !== null && !into.some((item) => item.table === table && item.name === name)) {
        into.push({ table, name, ...(typeof row.type === 'string' ? { type: row.type } : {}) });
      }
    }
  };
  for (const [name, value] of Object.entries(data)) {
    if (NOT_API.includes(name) || !Array.isArray(value) || !value.length) continue;
    if (isMethodTable(name)) add(label(name), value, methods);
    else if (value.every((row) => row && Array.isArray(row.rows))) {
      for (const table of value) add(String(table.id ?? table.title ?? label(name)), table.rows, properties);
    } else if (value.every((row) => row && typeof row.name === 'string' && 'type' in row)) {
      add(label(name), value, properties);
    }
  }
  return { properties, methods };
}

/** The members of a union type, at its first level: `string | [a | b]` has two. */
function unionOf(type) {
  const members = [];
  let depth = 0;
  let quote = '';
  let current = '';
  for (const character of type) {
    if (quote) quote = character === quote ? '' : quote;
    else if (/["'`]/.test(character)) quote = character;
    else if (/[([{<]/.test(character)) depth++;
    else if (/[)\]}>]/.test(character)) depth--;
    if (character === '|' && !depth && !quote) {
      members.push(current.trim());
      current = '';
    } else current += character;
  }
  return [...members, current.trim()].filter(Boolean);
}

const KIND_NOTE = /^kind:\s*([a-z+ ]+?)\s*;\s*(.*)$/;

/**
 * The kinds of the value of a property (see KINDS): those of its note, or of its type. A `string` is a text, or a color
 * when the property is named so.
 * @param {Item} item
 * @param {string} [note] the cell `Note` of api.md
 * @returns {string[]}
 */
export function kindsOf(item, note = '') {
  const named = KIND_NOTE.exec(note);
  if (named) return named[1].split('+').map((kind) => kind.trim());
  const members = unionOf(item.type ?? '');
  const kinds = [];
  if (members.includes('string')) kinds.push(/colou?r$/i.test(item.name) ? 'color' : 'text');
  if (members.includes('number')) kinds.push('number');
  return kinds.length ? kinds : ['other'];
}

/** The exports of the page data that are tables of properties or of methods. */
export function apiTableNames(data) {
  return Object.entries(data)
    .filter(([name, value]) => !NOT_API.includes(name) && Array.isArray(value) && value.length)
    .filter(
      ([name, value]) =>
        isMethodTable(name) ||
        value.every((row) => row && Array.isArray(row.rows)) ||
        value.every((row) => row && typeof row.name === 'string' && 'type' in row)
    )
    .map(([name]) => name);
}

/**
 * The examples whose code uses a property or a method: `size=`, `bind:size`, `{size}`, `size:` (an option in an
 * object), a bare `disabled` in a tag, or `.focus(`. A suggestion only: a person looks at the example and confirms it.
 * @param {string} name
 * @param {Map<string, string>} sources the code of each example, by slug
 * @returns {string[]} at most three slugs
 */
export function examplesUsing(name, sources) {
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return [];
  const pattern = new RegExp(
    `(^|[^\\w$.-])(${name}=|bind:${name}\\b|\\{${name}\\}|${name}\\??:)|\\.${name}\\(|<[A-Z][^>]*\\s${name}(?=[\\s/>])`,
    'm'
  );
  return [...sources].filter(([, code]) => pattern.test(code)).map(([slug]) => slug).slice(0, 3);
}

/**
 * Reads `api.md` or `methods.md`.
 * @param {string} markdown
 * @param {'api' | 'methods'} kind
 * @returns {{ rows: { name: string, table: string, seenIn: string, note: string }[], problems: string[] }}
 */
export function parseList(markdown, kind) {
  const rows = [];
  const problems = [];
  let header = null;
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (!line.startsWith('|')) {
      if (header && line) break;
      continue;
    }
    const cells = cellsOf(line);
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (!header) {
      header = cells;
      if (cells.join('|') !== LIST_HEADER[kind].join('|')) {
        problems.push(`the header of the table must be: ${LIST_HEADER[kind].join(' | ')}`);
      }
      continue;
    }
    const name = /^`([^`]+)`$/.exec(cells[0] ?? '');
    if (cells.length !== 4 || !name) {
      problems.push(`the row "${cells[0]}": four cells are needed, the name in backticks`);
      continue;
    }
    rows.push({ name: name[1], table: cells[1], seenIn: cells[2], note: cells[3] });
  }
  if (!header) problems.push('the table is missing');
  return { rows, problems };
}

/**
 * Checks `api.md` or `methods.md` against the page.
 * @param {string} markdown
 * @param {Item[]} items the properties or the methods of the page
 * @param {string[]} slugs the examples of the page
 * @param {'api' | 'methods'} kind
 * @returns {string[]}
 */
export function checkList(markdown, items, slugs, kind) {
  const word = kind === 'api' ? 'property' : 'method';
  const { rows, problems } = parseList(markdown, kind);
  const errors = [...problems];
  const id = (entry) => `\`${entry.name}\` (${entry.table})`;
  const known = new Set(items.map((item) => `${item.table}.${item.name}`));
  const count = new Map();
  for (const row of rows) count.set(`${row.table}.${row.name}`, (count.get(`${row.table}.${row.name}`) ?? 0) + 1);
  for (const item of items) if (!count.has(`${item.table}.${item.name}`)) errors.push(`no row for the ${word} ${id(item)}`);
  for (const row of rows) {
    const key = `${row.table}.${row.name}`;
    if (!known.has(key)) {
      errors.push(`the row ${id(row)} is not a ${word} of the page (removed or renamed?)`);
      continue;
    }
    if (count.get(key) > 1) {
      errors.push(`the row ${id(row)} occurs ${count.get(key)} times`);
      count.set(key, 1);
    }
    const seen = row.seenIn;
    if (!seen) errors.push(`${id(row)}: "Seen in" is empty: the example where it was seen, or "${NOT_VISUAL}" and why`);
    else if (seen.includes('?')) errors.push(`${id(row)}: confirm the suggestion: look at the example, then remove the "?"`);
    else if (seen.toLowerCase() === NOT_VISUAL) {
      if (row.note.length < MIN_REASON) errors.push(`${id(row)}: "${NOT_VISUAL}" needs the reason in "Note"`);
    } else {
      const named = [...seen.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
      if (!named.length) errors.push(`${id(row)}: "Seen in" names examples in backticks, as \`basic\`, or says "${NOT_VISUAL}"`);
      for (const slug of named) if (!slugs.includes(slug)) errors.push(`${id(row)}: the page has no example \`${slug}\``);
      if (/^kind:/.test(row.note)) {
        const kind = KIND_NOTE.exec(row.note);
        const unknown = kind ? kindsOf({ table: row.table, name: row.name }, row.note).filter((name) => !(name in KINDS)) : [];
        if (!kind || unknown.length || kind[2].length < MIN_REASON) {
          errors.push(`${id(row)}: a kind is written \`kind: other; <why>\`, one of: ${Object.keys(KINDS).join(', ')}`);
        }
      }
    }
  }
  return errors;
}

/**
 * The items a cell of "Covers" names: `basic` is a block of the page, `value` (api) a property of the table `api`,
 * `focus` (method) a method.
 * @param {string} cell
 * @returns {{ name: string, table: string | null }[]}
 */
export function parseCovers(cell) {
  return [...cell.matchAll(/`([^`]+)`(?:\s*\(([^)]+)\))?/g)].map((match) => ({ name: match[1], table: match[2]?.trim() ?? null }));
}

/**
 * Reads `cases.md`: one table of scenarios.
 * @param {string} markdown
 * @returns {{ rows: CaseRow[], problems: string[] }}
 */
export function parseCases(markdown) {
  const rows = [];
  const problems = [];
  let header = null;
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (!line.startsWith('|')) {
      if (header && line && !line.startsWith('<!--')) break;
      continue;
    }
    const cells = cellsOf(line);
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (!header) {
      header = cells;
      if (!isCaseRow(cells) || cells.some((cell, index) => cell !== CASES_HEADER[index])) problems.push(`the header of the table must be: ${CASES_HEADER.join(' | ')}`);
      continue;
    }
    if (!isCaseRow(cells) || cells.length > header.length) {
      problems.push(`the scenario "${cells[0]}" has ${cells.length} cells, ${header.length} are needed`);
      continue;
    }
    const [id, level, covers, what, expected, result, place = ''] = cells;
    rows.push({ id: id.replace(/`/g, ''), level, covers: parseCovers(covers), coversText: covers, what, expected, result, place });
  }
  if (!header) problems.push('the table of scenarios is missing');
  return { rows, problems };
}

/** The key of an item, the same for the page and for a cell of "Covers". */
const itemKey = (kind, table, name) => (kind === 'block' ? `block:${name}` : `${kind}:${table}.${name}`);

/**
 * What the scenarios must cover, each at least by a typical and an edge scenario: every example of the page, and
 * every property and method that shows something (its row in api.md or methods.md is not "not visual").
 * @param {Pick<PageFacts, 'blocks' | 'properties' | 'methods'>} page
 * @param {{ api: string | null, methods: string | null }} lists the files, to leave out what is not visual
 * @returns {{ key: string, label: string, kind: 'example' | 'property' | 'method', values?: string[] }[]}
 */
export function coverageTargets(page, lists) {
  const hidden = new Set();
  const notes = new Map();
  for (const kind of ['api', 'methods']) {
    if (lists[kind] === null) continue;
    for (const row of parseList(lists[kind], kind).rows) {
      const key = itemKey(kind === 'api' ? 'api' : 'method', row.table, row.name);
      notes.set(key, row.note);
      if (row.seenIn.toLowerCase() === NOT_VISUAL) hidden.add(key);
    }
  }
  return [
    ...page.blocks
      .filter((block) => block.kind === 'example')
      .map((block) => ({ key: itemKey('block', null, block.key), label: `\`${block.key}\``, kind: 'example' })),
    ...page.properties.map((item) => {
      const key = itemKey('api', item.table, item.name);
      return { key, label: `\`${item.name}\` (${item.table})`, kind: 'property', values: kindsOf(item, notes.get(key)) };
    }),
    ...page.methods.map((item) => ({ key: itemKey('method', item.table, item.name), label: `\`${item.name}\` (${item.table})`, kind: 'method' }))
  ].filter((target) => !hidden.has(target.key));
}

/**
 * Checks `cases.md` against the page and the steps.
 * @param {string} markdown
 * @param {{ page: Pick<PageFacts, 'blocks' | 'properties' | 'methods'>, lists: { api: string | null, methods: string | null },
 *   faults: Set<string>, steps: Record<string, unknown> | null, keys?: Map<string, string> | null, component?: string }} context
 *   `faults`: the numbers described in blocks.md; `steps`: the export of steps.mjs, or null when it is missing; `keys`:
 *   the code each scenario has to be run on (runKeys), or null when that is not asked
 * @returns {string[]}
 */
export function checkCases(markdown, { page, lists, faults, steps, keys = null, component = '' }) {
  const { rows, problems } = parseCases(markdown);
  const errors = [...problems];
  const blocks = new Set(page.blocks.map((block) => block.key));
  const known = new Set([
    ...page.blocks.map((block) => itemKey('block', null, block.key)),
    ...page.properties.map((item) => itemKey('api', item.table, item.name)),
    ...page.methods.map((item) => itemKey('method', item.table, item.name))
  ]);
  const methodTables = new Set(page.methods.map((item) => item.table));
  const keyOf = ({ name, table }) => {
    if (table === null) return itemKey('block', null, name);
    return itemKey(methodTables.has(table) || table === 'method' ? 'method' : 'api', table, name);
  };
  const seen = new Set();
  const covered = new Map();
  /** The attacks of the edge scenarios that cover one property or method and no other. */
  const own = new Map();
  for (const row of rows) {
    const at = `scenario ${row.id}`;
    if (!/^[\w-]+$/.test(row.id)) errors.push(`${at}: the id is letters, digits and dashes, as basic-1`);
    if (seen.has(row.id)) errors.push(`${at} occurs twice`);
    seen.add(row.id);
    const { level, attacks } = parseLevel(row.level);
    if (!LEVELS.includes(level)) errors.push(`${at}: the level "${level}" is none of: ${LEVELS.join(', ')}`);
    if (level === 'edge' && !attacks.length) {
      errors.push(`${at}: an edge scenario names its attacks, as \`edge [long-text, paste]\` (see ATTACKS)`);
    }
    if (level !== 'edge' && attacks.length) errors.push(`${at}: only an edge scenario names attacks`);
    for (const attack of attacks) if (!ATTACK_NAMES.includes(attack)) errors.push(`${at}: no attack "${attack}"; the attacks are: ${ATTACK_NAMES.join(', ')}`);
    if (!row.covers.length) errors.push(`${at}: "Covers" names what it checks, as \`basic\`, \`value\` (api)`);
    for (const item of row.covers) {
      const key = keyOf(item);
      if (!known.has(key)) {
        errors.push(`${at}: covers \`${item.name}\`${item.table ? ` (${item.table})` : ''}, which is not ${item.table ? 'a property or a method' : 'a block'} of the page`);
        continue;
      }
      if (!covered.has(key)) covered.set(key, { typical: 0, middle: 0, edge: 0, attacks: new Set() });
      const tally = covered.get(key);
      if (level in tally) tally[level]++;
      if (level === 'edge') for (const attack of attacks) tally.attacks.add(attack);
    }
    if (!row.what) errors.push(`${at}: "Case" says what is done`);
    if (!row.expected) errors.push(`${at}: "Expected" says what should be seen`);
    if (!row.result) errors.push(`${at}: not checked yet (the result is empty)`);
    else if (row.result !== 'ok') {
      if (!/^B\d+(\s*,\s*B\d+)*$/.test(row.result)) errors.push(`${at}: the result is \`ok\` or the number of a fault, as B1`);
      else for (const id of row.result.split(',').map((part) => part.trim())) {
        if (!faults.has(id)) errors.push(`${at}: ${id} is not described under "${FOUND}" of blocks.md`);
      }
    }
    if (row.place && !(SHORT.components.includes(component) && SHORT.place.test(row.place))) {
      const place = placeOf(row.place);
      if (!place) errors.push(`${at}: the place "${row.place}" has no four marks, as \`A4 (H1 F2 R1 S2)\` (see PLACES)`);
      else if (place !== row.place) errors.push(`${at}: the place "${row.place}" is not the one of its marks, \`${place}\` (see PLACES)`);
    }
    if (steps === null) continue;
    const step = steps[row.id];
    const code = typeof step?.code === 'string' ? step.code : null;
    if (!(row.id in steps)) errors.push(`${at} has no steps in steps.mjs`);
    else if (step && 'manual' in step) {
      errors.push(`${at}: nothing is done by hand: give its steps the \`code\` for the playground and a \`run\` that checks it`);
    } else if (!(step && typeof step.run === 'function' && (code === null ? blocks.has(step.block) : step.block === undefined))) {
      errors.push(`${at}: its steps name an example of the page (\`block\`), or have a \`code\` for the playground, and a \`run\` function`);
    }
    const proven = attacks.filter((attack) => {
      if (code === null || !(attack in EVIDENCE) || EVIDENCE[attack].test(code)) return true;
      errors.push(`${at}: says "${attack}", but its code holds no such value`);
      return false;
    });
    const items = row.covers.filter((item) => item.table !== null);
    if (level === 'edge' && items.length === 1) {
      const key = keyOf(items[0]);
      const tally = own.get(key) ?? { scenarios: 0, attacks: new Set() };
      tally.scenarios++;
      const named = code !== null && new RegExp(`(^|[^\\w$])${items[0].name.replace(/[^\w]/g, '\\$&')}(?![\\w$])`).test(code);
      // Only a code that sets the property shows that the value was tried on it.
      if (named) for (const attack of proven) tally.attacks.add(attack);
      own.set(key, tally);
    }
  }
  const unplaced = rows.filter((row) => !row.place).map((row) => row.id);
  const allowed = Object.hasOwn(UNPLACED, component) ? UNPLACED[component] : 0;
  if (unplaced.length > allowed) {
    const which = allowed ? `at most ${allowed} written before the places may be` : unplaced.join(', ');
    errors.push(`${unplaced.length} scenarios without a "Place" (as \`A4 (H1 F2 R1 S2)\`: harm, how often, how easy to repeat, silent or loud): ${which}`);
  }
  if (steps === null) errors.push(`${FILES.steps} is missing: the steps of the scenarios`);
  else for (const id of Object.keys(steps)) if (!seen.has(id)) errors.push(`${FILES.steps} has steps for ${id}, which is not a scenario of cases.md`);
  for (const target of coverageTargets(page, lists)) {
    const tally = covered.get(target.key) ?? { typical: 0, middle: 0, edge: 0, attacks: new Set() };
    const least = MINIMUM[target.kind];
    const short = LEVELS.filter((level) => tally[level] < least[level]).map((level) => `${least[level]} ${level} (has ${tally[level]})`);
    if (tally.attacks.size < least.attacks) short.push(`${least.attacks} different attacks (has ${tally.attacks.size})`);
    if (short.length) errors.push(`${target.label}: its scenarios need at least ${short.join(', ')}`);
    if (target.kind === 'example' || steps === null) continue;
    const mine = own.get(target.key);
    if (!mine) {
      errors.push(`${target.label}: needs an edge scenario of its own, that covers no other property or method`);
      continue;
    }
    for (const kind of target.values ?? []) {
      const missing = (KINDS[kind] ?? []).filter((attack) => !mine.attacks.has(attack));
      if (missing.length) {
        errors.push(`${target.label}: its own edge scenarios need the attacks of a ${kind} in their code: ${missing.join(', ')}`);
      }
    }
  }
  if (keys !== null) {
    const runs = parseRuns(markdown);
    const old = rows.filter((row) => keys.has(row.id) && runs.get(row.id) !== keys.get(row.id)).map((row) => row.id);
    if (old.length) {
      const some = old.length <= 8 && old.length < rows.length;
      errors.push(
        `${old.length} of ${rows.length} scenarios not run on this code: ` +
          `\`npm run three-views:cases -- ${component}${some ? ` ${old.join(' ')}` : ''}\``
      );
    }
  }
  return errors;
}

const RUNS = /<!--\s*three-views runs:([^>]*?)-->/;

/**
 * The runs of `cases.md`: for each scenario, the code it last passed on. Written by scripts/three-views-cases.mjs.
 * @param {string} markdown
 * @returns {Map<string, string>}
 */
export function parseRuns(markdown) {
  const pairs = (RUNS.exec(markdown)?.[1] ?? '').trim().split(/\s+/).filter(Boolean);
  return new Map(pairs.map((pair) => /** @type {[string, string]} */ (pair.split('=').slice(0, 2))));
}

/** @param {string} markdown @param {Map<string, string>} runs */
export function writeRuns(markdown, runs) {
  const rest = markdown.replace(RUNS, '').replace(/\n+$/, '\n');
  if (!runs.size) return rest;
  return `${rest}\n<!-- three-views runs: ${[...runs].map(([id, key]) => `${id}=${key}`).join(' ')} -->\n`;
}

/**
 * The code each scenario has to be run on: the component and its page, the examples it uses, the tables when it covers a
 * property, its own row, and the whole of steps.mjs (the helpers of a scenario are there too).
 * @param {CaseRow[]} rows
 * @param {{ hashes: Hashes, steps: Record<string, any> | null, source: string }} what
 * @returns {Map<string, string>}
 */
export function runKeys(rows, { hashes, steps, source }) {
  return new Map(
    rows.map((row) => {
      const examples = [...row.covers.filter((item) => item.table === null).map((item) => item.name), steps?.[row.id]?.block]
        .filter((name, index, all) => name && all.indexOf(name) === index)
        .map((name) => `${name}=${hashes.rows[name] ?? ''}`);
      const tables = row.covers.some((item) => item.table !== null) ? hashes.sections : '';
      return [row.id, digest([hashes.component, ...examples, tables, row.level, row.coversText, row.what, row.expected, source])];
    })
  );
}

/**
 * Writes what a run found: a scenario that passed gets `ok` (the number of a fault stays: it tells what was found) and the
 * code it passed on; one that failed loses both.
 * @param {string} markdown
 * @param {{ passed: Map<string, string>, failed: string[] }} what
 */
export function recordRuns(markdown, { passed, failed }) {
  const runs = parseRuns(markdown);
  for (const [id, key] of passed) runs.set(id, key);
  for (const id of failed) runs.delete(id);
  const ids = parseCases(markdown).rows.map((row) => row.id);
  const lines = markdown.split('\n').map((line) => {
    if (!line.trim().startsWith('|')) return line;
    const cells = cellsOf(line);
    const id = (cells[0] ?? '').replace(/`/g, '');
    if (!isCaseRow(cells)) return line;
    if (passed.has(id) && !cells[5]) cells[5] = 'ok';
    else if (failed.includes(id) && cells[5] === 'ok') cells[5] = '';
    else return line;
    return `| ${cells.join(' | ')} |`;
  });
  return writeRuns(lines.join('\n'), new Map(ids.filter((id) => runs.has(id)).map((id) => [id, runs.get(id)])));
}

/**
 * Empties the result of the scenarios that `which` picks, and forgets their runs: they have to be run and looked at again.
 * The number of a fault stays: it tells what was found there.
 * @param {string} markdown
 * @param {(row: CaseRow) => boolean} which
 * @returns {{ markdown: string, emptied: string[] }}
 */
export function clearResults(markdown, which) {
  const emptied = [];
  const { rows } = parseCases(markdown);
  const picked = new Set(rows.filter(which).map((row) => row.id));
  const lines = markdown.split('\n').map((line) => {
    if (!line.trim().startsWith('|')) return line;
    const cells = cellsOf(line);
    const id = (cells[0] ?? '').replace(/`/g, '');
    if (!isCaseRow(cells) || !picked.has(id) || !cells[5]) return line;
    emptied.push(id);
    if (cells[5] !== 'ok') return line;
    cells[5] = '';
    return `| ${cells.join(' | ')} |`;
  });
  const text = lines.join('\n');
  if (!RUNS.test(text)) return { markdown: text, emptied };
  return { markdown: writeRuns(text, new Map([...parseRuns(text)].filter(([id]) => !picked.has(id)))), emptied };
}

/**
 * Which scenarios look at something that changed since the stamp, so that their results are emptied: every one when
 * the component changed; one whose example (`block` of its steps, or a block it covers) changed; one that covers a
 * property or a method when the data of the page changed.
 * @param {{ stale: string[], componentChanged: boolean, dataChanged: boolean, steps: Record<string, any> | null }} what
 * @returns {(row: CaseRow) => boolean}
 */
export function staleScenario({ stale, componentChanged, dataChanged, steps }) {
  return (row) =>
    componentChanged ||
    stale.includes(steps?.[row.id]?.block) ||
    row.covers.some((item) => (item.table === null ? stale.includes(item.name) : dataChanged));
}

/** The text of a new `cases.md`. */
export function casesTemplate(name) {
  return [
    `# Three views: ${name}, scenarios`,
    '',
    'The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to',
    'break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as',
    '`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has',
    '2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has',
    '1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a',
    'text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an',
    'example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in',
    '`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be',
    'looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under',
    '"Found" of `blocks.md`; no fault found is a fine result. `Place` says how much it matters when the scenario breaks, A1',
    '(first) to D6 (last), and why, 1 being what matters most: `H` harm, `F` how often users come to it, `R` how easy the fault',
    'is to repeat, `S1` silent or `S2` loud. A silent one goes one letter up: `A4 (H1 F2 R1 S2)`, `B7 → A (H1 F3 R1 S1)`',
    '(PLACES in the script).',
    '',
    `| ${CASES_HEADER.join(' | ')} |`,
    `| ${CASES_HEADER.map(() => '---').join(' | ')} |`,
    ''
  ].join('\n');
}

/** The text of a new `steps.mjs`. */
export function stepsTemplate(name) {
  return `// The steps of the scenarios of ${name} (cases.md), run by \`npm run three-views:cases\` in the ten views.
// Each scenario has \`run\`, what to do and to check (a throw is a failure), and \`block\`, the example to use and
// photograph (its slug), or \`code\`, a Svelte file run in the playground of the site (a value no example has). \`views\`
// limits the views, as ['320-light', '1440-light']; \`forced: true\` adds each light view in forced colors. \`run\` gets
// { page, section, view, focus, paste }: \`section\` is the example, or what the code draws, \`view\` is { width, theme,
// touch, name }, \`focus(locator)\` focuses as the keyboard does, \`paste(text)\` pastes into the focused element.
export default {
  // 'basic-1': {
  //   block: 'basic',
  //   run: async ({ page, section, focus }) => {
  //     await focus(section.locator('input').first());
  //     await page.keyboard.type('Ann');
  //   }
  // },
  // 'p-prefix': {
  //   code: \`<script>import { Input } from 'svelte-ant-design';</script><Input prefix="   " />\`,
  //   run: async ({ section }) => {
  //     if (await section.locator('.ads-input-prefix').count()) throw new Error('an empty prefix is drawn');
  //   }
  // }
};
`;
}

/** The text of a new `api.md` or `methods.md`. */
function listTemplate(name, kind) {
  const what = kind === 'api' ? 'property of the API tables' : 'method and function';
  return [
    `# Three views: ${name}, ${kind === 'api' ? 'properties' : 'methods'}`,
    '',
    `Every ${what} of the page: the example in which it was seen and used in the check by eye (\`Seen in\`, the`,
    `slugs of the examples), or \`${NOT_VISUAL}\` with the reason in \`Note\`. A suggestion of the script ends with \`?\`:`,
    'look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to',
    'add one to the page. The rows are kept by `scripts/three-views.mjs`.',
    '',
    '%TABLE%',
    ''
  ].join('\n');
}

/**
 * Makes `api.md` or `methods.md`, or brings it up to date: a new item gets a row with the suggested examples, a gone
 * item loses its row, the rest keep what they have.
 * @param {string | null} markdown
 * @param {{ name: string, items: Item[], sources: Map<string, string> }} page
 * @param {'api' | 'methods'} kind
 */
export function prepareList(markdown, page, kind) {
  const old = markdown === null ? [] : parseList(markdown, kind).rows;
  const added = [];
  const rows = page.items.map((item) => {
    const before = old.find((row) => row.table === item.table && row.name === item.name);
    if (before) return before;
    added.push(`${item.name} (${item.table})`);
    const using = examplesUsing(item.name, page.sources);
    return { ...item, seenIn: using.length ? `${using.map((slug) => `\`${slug}\``).join(', ')}?` : '', note: '' };
  });
  const removed = old
    .filter((row) => !page.items.some((item) => item.table === row.table && item.name === row.name))
    .map((row) => `${row.name} (${row.table})`);
  const line = (cells) => `| ${cells.join(' | ')} |`;
  const table = [
    line(LIST_HEADER[kind]),
    line(LIST_HEADER[kind].map(() => '---')),
    ...rows.map((row) => line([`\`${row.name}\``, row.table, row.seenIn, row.note]))
  ].join('\n');
  let text = markdown ?? listTemplate(page.name, kind);
  if (text.includes('%TABLE%')) text = text.replace('%TABLE%', table);
  else text = text.replace(/^\|.*\|[ \t]*(\n\|.*\|[ \t]*)*/m, table);
  return { markdown: text, added, removed };
}

const cellsOf = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());

/**
 * Reads a record.
 * @param {string} markdown
 * @returns {{ rows: Row[], notes: Map<string, string>, stamp: Stamp | null, problems: string[] }}
 */
export function parseRecord(markdown) {
  const rows = [];
  const notes = new Map();
  const problems = [];
  let header = null;
  let tableEnded = false;
  let note = null;
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('|') && !tableEnded) {
      const cells = cellsOf(line);
      if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
      if (!header) {
        header = cells;
        if (cells.join('|') !== HEADER.join('|')) problems.push(`the header of the table must be: ${HEADER.join(' | ')}`);
        continue;
      }
      if (cells.length !== HEADER.length) {
        problems.push(`the row "${cells[0]}" has ${cells.length} cells, ${HEADER.length} are needed`);
        continue;
      }
      const key = /^`([^`]+)`$/.exec(cells[0]);
      if (!key) {
        problems.push(`the row "${cells[0]}": the block is written in backticks, as \`basic\` or \`#api\``);
        continue;
      }
      rows.push({
        key: key[1],
        title: cells[1],
        pressed: cells[2],
        cells: Object.fromEntries(WIDTHS.map((width, index) => [width, cells[3 + index]]))
      });
      continue;
    }
    if (header && line) tableEnded = true;
    const item = /^-\s+\*\*(B\d+)\*\*(.*)$/.exec(line);
    if (item) {
      note = item[1];
      notes.set(note, item[2].trim());
    } else if (note && /^\s{2,}\S/.test(raw)) {
      notes.set(note, `${notes.get(note)} ${line}`);
    } else {
      note = null;
    }
  }
  if (!header) problems.push('the table of the blocks is missing');
  return { rows, notes, stamp: parseStamp(markdown), problems };
}

/** @returns {Stamp | null} */
export function parseStamp(markdown) {
  const match = STAMP.exec(markdown);
  if (!match) return null;
  const stamp = { rows: {} };
  for (const pair of match[1].trim().split(/\s+/)) {
    const at = pair.indexOf('=');
    if (at < 1) continue;
    const [name, value] = [pair.slice(0, at), pair.slice(at + 1)];
    if (name === 'date' || name === 'component' || name === 'sections') stamp[name] = value;
    else stamp.rows[name.replace(/^row:/, '')] = value;
  }
  return stamp;
}

/** @param {Stamp} stamp */
export function formatStamp(stamp) {
  // An example may be called as a part of the stamp itself (`component` of Icon): `row:` keeps the two apart.
  const rows = Object.entries(stamp.rows).map(([key, value]) => `${['date', 'component', 'sections'].includes(key) ? 'row:' : ''}${key}=${value}`);
  const head = [stamp.date && `date=${stamp.date}`, `component=${stamp.component}`, `sections=${stamp.sections}`];
  return `<!-- three-views stamp: ${[...head.filter(Boolean), ...rows].join(' ')} -->`;
}

/**
 * The table and its notes, without the stamp: what a person fills in.
 * @param {ReturnType<typeof parseRecord>} record
 * @param {Block[]} blocks
 * @param {(path: string) => boolean} exists
 * @returns {string[]}
 */
export function checkTable(record, blocks, exists) {
  const errors = [...record.problems];
  const kinds = new Map(blocks.map((block) => [block.key, block.kind]));
  const seen = new Map();
  for (const row of record.rows) seen.set(row.key, (seen.get(row.key) ?? 0) + 1);
  for (const block of blocks) {
    if (!seen.has(block.key)) errors.push(`no row for the ${block.kind} \`${block.key}\` (${block.title}) of the page`);
  }
  for (const [key, count] of seen) {
    if (!kinds.has(key)) errors.push(`the row \`${key}\` is not a block of the page (removed or renamed?)`);
    if (count > 1) errors.push(`the row \`${key}\` occurs ${count} times`);
  }

  const referenced = new Set();
  for (const row of record.rows) {
    const at = `\`${row.key}\``;
    const example = kinds.get(row.key) === 'example';
    const empty = [...(example && !row.pressed ? ['Pressed'] : []), ...WIDTHS.filter((width) => !row.cells[width])];
    if (empty.length) errors.push(`${at}: empty: ${empty.join(', ')}`);
    if (example && /^[—–-]+$/.test(row.pressed)) {
      errors.push(`${at}: "Pressed" says what was pressed and opened (or "nothing to press")`);
    }
    for (const width of WIDTHS) {
      const value = row.cells[width];
      if (!value) continue;
      if (value !== 'ok' && !/^B\d+(\s*,\s*B\d+)*$/.test(value)) {
        errors.push(`${at}: the cell ${width} is "${value}"; it is \`ok\` or the number of a fault, as B1`);
      } else if (value !== 'ok') for (const id of value.split(',')) referenced.add(id.trim());
    }
  }
  for (const id of [...referenced].sort()) {
    if (!record.notes.has(id)) {
      errors.push(`${id} is in the table but not described under "${FOUND}" (- **${id}** (width): what was wrong, the test)`);
    }
  }
  for (const [id, text] of record.notes) {
    const files = [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1]).filter((path) => path.includes('/'));
    const reason = /no test:\s*(.*)$/i.exec(text);
    if (files.length) {
      for (const path of files) if (!exists(path)) errors.push(`${id}: the test \`${path}\` does not exist`);
    } else if (!reason || reason[1].trim().length < MIN_REASON) {
      errors.push(`${id}: name the test that holds the fix in backticks, or write "No test: <why>"`);
    }
    // Faults come in groups: the same attack is tried on the items like this one, and the note says where.
    const tried = /also tried:\s*(.*)$/i.exec(text);
    if (!tried || tried[1].trim().length < MIN_REASON) {
      errors.push(`${id}: write "Also tried: <where>": the same attack on the items like it (other variants, sizes, statuses, other components)`);
    }
  }
  return errors;
}

/**
 * Which rows are older than their files.
 * @param {Stamp | null} stamp
 * @param {Block[]} blocks
 * @param {Hashes} hashes
 * @returns {{ pending: string[], stale: string[] }} `pending`: never stamped; `stale`: stamped for other files
 */
export function freshness(stamp, blocks, hashes) {
  if (!stamp) return { pending: blocks.map((block) => block.key), stale: [] };
  const pending = [];
  const stale = [];
  for (const block of blocks) {
    const stamped = stamp.rows[block.key];
    if (stamped === undefined || stamped === PENDING) pending.push(block.key);
    else if (
      stamp.component !== hashes.component ||
      (block.kind === 'section' ? stamp.sections !== hashes.sections : stamped !== hashes.rows[block.key])
    ) {
      stale.push(block.key);
    }
  }
  return { pending, stale };
}

/**
 * Checks a record against its page.
 * @param {string} markdown
 * @param {{ blocks: Block[], hashes: Hashes, exists: (path: string) => boolean, component: string }} page
 * @returns {string[]}
 */
export function checkRecord(markdown, page) {
  const record = parseRecord(markdown);
  const errors = checkTable(record, page.blocks, page.exists);
  if (!record.stamp) {
    errors.push(`not stamped: after the check run \`node scripts/three-views.mjs stamp ${page.component}\``);
    return errors;
  }
  const { pending, stale } = freshness(record.stamp, page.blocks, page.hashes);
  if (pending.length) errors.push(`not checked yet: ${pending.join(', ')}; check them, fill them in, then stamp`);
  if (stale.length) {
    errors.push(
      `changed since the check: ${stale.join(', ')}; run \`node scripts/three-views.mjs prepare ${page.component}\`, ` +
        'check the emptied rows again and stamp'
    );
  }
  return errors;
}

const emptyCells = () => Object.fromEntries(WIDTHS.map((width) => [width, '']));

function renderTable(rows) {
  const line = (cells) => `| ${cells.join(' | ')} |`;
  return [
    line(HEADER),
    line(HEADER.map(() => '---')),
    ...rows.map((row) => line([`\`${row.key}\``, row.title, row.pressed, ...WIDTHS.map((width) => row.cells[width])]))
  ].join('\n');
}

/** The text of a new record. */
export function template(name) {
  return [
    `# Three views: ${name}`,
    '',
    'Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768',
    'and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In',
    'each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,',
    'mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`',
    `or the number of a fault found there, described under "${FOUND}" with the test that holds the fix. Real phones and`,
    'tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.',
    '',
    '%TABLE%',
    '',
    FOUND,
    '',
    'Nothing yet.',
    ''
  ].join('\n');
}

/**
 * Makes the record or brings it up to date with the page. A row whose block changed since the stamp is emptied, a new
 * block gets an empty row, a gone block loses its row; a row being filled in (not stamped yet) keeps what it has.
 * @param {string | null} markdown the record as it is, or null
 * @param {{ name: string, blocks: Block[], hashes: Hashes }} page
 * @returns {{ markdown: string, added: string[], removed: string[], emptied: string[] }}
 */
export function prepare(markdown, page) {
  const old = markdown === null ? null : parseRecord(markdown);
  const previous = new Map((old?.rows ?? []).map((row) => [row.key, row]));
  const { stale } = freshness(old?.stamp ?? null, page.blocks, page.hashes);
  const added = [];
  const emptied = [];
  const stampRows = {};
  const rows = page.blocks.map((block) => {
    const before = previous.get(block.key);
    const stamped = old?.stamp?.rows[block.key];
    if (!before) {
      added.push(block.key);
    } else if (stale.includes(block.key)) {
      emptied.push(block.key);
    } else {
      stampRows[block.key] = stamped ?? PENDING;
      return { ...before, title: block.title };
    }
    stampRows[block.key] = PENDING;
    return { key: block.key, title: block.title, pressed: '', cells: emptyCells() };
  });
  const keys = new Set(page.blocks.map((block) => block.key));
  const removed = [...previous.keys()].filter((key) => !keys.has(key));

  const stamp = formatStamp({ component: page.hashes.component, sections: page.hashes.sections, rows: stampRows });
  const table = renderTable(rows);
  let text = markdown ?? template(page.name);
  text = text.replace(STAMP, '').replace(/\n+$/, '\n');
  if (text.includes('%TABLE%')) text = text.replace('%TABLE%', table);
  else text = text.replace(/^\|.*\|[ \t]*(\n\|.*\|[ \t]*)*/m, table);
  return { markdown: `${text}\n${stamp}\n`, added, removed, emptied };
}

/**
 * Stamps a filled-in record with the files it was made for.
 * @param {string} markdown
 * @param {{ blocks: Block[], hashes: Hashes, exists: (path: string) => boolean, component: string, date: string }} page
 * @returns {{ markdown: string, errors: string[] }}
 */
export function stamp(markdown, page) {
  const record = parseRecord(markdown);
  const errors = checkTable(record, page.blocks, page.exists);
  const { stale } = freshness(record.stamp, page.blocks, page.hashes);
  if (stale.length) {
    errors.push(
      `changed since the last check: ${stale.join(', ')}; run prepare, which empties them, and check them again`
    );
  }
  if (errors.length) return { markdown, errors };
  const rows = Object.fromEntries(
    page.blocks.map((block) => [block.key, block.kind === 'section' ? page.hashes.sections : page.hashes.rows[block.key]])
  );
  const line = formatStamp({ date: page.date, component: page.hashes.component, sections: page.hashes.sections, rows });
  return { markdown: `${markdown.replace(STAMP, '').replace(/\n+$/, '\n')}\n${line}\n`, errors };
}

// ---- Reading the repository ----

const text = (root, path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');

function filesUnder(root, folder) {
  const full = join(root, folder);
  if (!existsSync(full)) return [];
  if (statSync(full).isFile()) return [folder];
  return readdirSync(full, { withFileTypes: true })
    .flatMap((entry) => filesUnder(root, `${folder}/${entry.name}`))
    .sort();
}

function digest(parts) {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(`${part}\0`);
  return hash.digest('hex').slice(0, 12);
}

/**
 * Everything the record of one page depends on.
 * @param {string} root
 * @param {string} component the folder of the page, as `tag`
 */
export async function loadPage(root, component) {
  const pagePath = `${PAGES}/${component}/+page.svelte`;
  const dataPath = `docs/src/docs/data/${component}.ts`;
  const examplesFolder = `docs/src/docs/examples/${component}`;
  const problems = [];
  if (!existsSync(join(root, pagePath))) throw new Error(`no page ${pagePath}`);
  const pageSource = text(root, pagePath);
  const { strings } = await import(pathToFileURL(join(root, 'docs/src/docs/i18n/strings.ts')).href);
  const data = existsSync(join(root, dataPath)) ? await import(pathToFileURL(join(root, dataPath)).href) : {};
  const demos = Array.isArray(data.demos) ? data.demos : [];
  if (!demos.length) problems.push(`${dataPath} exports no \`demos\``);

  const exampleFiles = new Map();
  const shared = [];
  for (const path of filesUnder(root, examplesFolder)) {
    const slug = /\/\d+-([^/]+)\.svelte$/.exec(path);
    if (slug) exampleFiles.set(slug[1], path);
    else shared.push(path);
  }
  const { sections, problems: sectionProblems } = pageSections(pageSource, strings);
  problems.push(...sectionProblems);
  const strip = ({ key, title, kind }) => ({ key, title, kind });
  const blocks = [
    ...demos.map((demo) => ({ key: demo.slug, title: demo.title?.en ?? demo.slug, kind: 'example' })),
    ...sections.filter((section) => !section.text).map(strip)
  ];
  /** The sections of plain text: photographed, but not in the record. */
  const textSections = sections.filter((section) => section.text).map(strip);

  const folders = sourceFolders(pageSource);
  if (!folders.length) problems.push(`${pagePath} links to no source folder (tree/main/src/lib/...)`);
  const registry = `docs/src/docs/${component}-examples.ts`;
  const own = [...folders.flatMap((folder) => filesUnder(root, folder)), pagePath, ...filesUnder(root, registry), ...shared];
  const hashes = {
    component: digest(own.flatMap((path) => [path, text(root, path)])),
    sections: digest(
      Object.keys(data)
        .filter((name) => name !== 'demos')
        .sort()
        .map((name) => `${name}=${JSON.stringify(data[name])}`)
    ),
    rows: Object.fromEntries(
      demos.map((demo) => {
        const file = exampleFiles.get(demo.slug);
        return [demo.slug, digest([JSON.stringify(demo), file ?? '', file ? text(root, file) : ''])];
      })
    )
  };
  const name = /<h1>([^<{]+)/.exec(pageSource)?.[1].trim() || component;
  const { properties, methods } = pageApi(data);
  const slugs = demos.map((demo) => demo.slug);
  const sources = new Map(slugs.filter((slug) => exampleFiles.has(slug)).map((slug) => [slug, text(root, exampleFiles.get(slug))]));
  return {
    name,
    blocks,
    textSections,
    hashes,
    problems,
    properties,
    methods,
    slugs,
    sources,
    exists: (path) => existsSync(join(root, path)),
    component
  };
}

/**
 * Checks the record of a page: the three files, each against the page.
 * @param {Files} files the files, null when missing
 * @param {PageFacts} page
 * @returns {string[]}
 */
export function checkFolder(files, page, steps = null, source = null) {
  const errors = [];
  if (files.blocks === null) errors.push(`${FILES.blocks} is missing`);
  else for (const message of checkRecord(files.blocks, page)) errors.push(`${FILES.blocks}: ${message}`);
  errors.push(...checkLists(files, page));
  errors.push(...checkScenarios(files, page, steps, source));
  return errors;
}

/** The numbers of the faults described under "Found" of blocks.md. */
export const faultsOf = (blocks) => new Set(blocks === null ? [] : parseRecord(blocks).notes.keys());

/**
 * The checks of `cases.md` and `steps.mjs`, for a page that has examples.
 * @param {Files} files
 * @param {Pick<PageFacts, 'blocks' | 'properties' | 'methods'> & Partial<Pick<PageFacts, 'hashes' | 'component'>>} page
 * @param {Record<string, unknown> | null} steps
 * @param {string | null} [source] the text of steps.mjs; with it, every scenario has to be run on the code as it is
 * @returns {string[]}
 */
export function checkScenarios(files, page, steps, source = null) {
  if (!page.blocks.some((block) => block.kind === 'example')) return [];
  if (files.cases === null || files.cases === undefined) return [`${FILES.cases} is missing: the scenarios of the check`];
  const keys = source === null || !page.hashes ? null : runKeys(parseCases(files.cases).rows, { hashes: page.hashes, steps, source });
  const context = { page, lists: { api: files.api, methods: files.methods }, faults: faultsOf(files.blocks), steps, keys, component: page.component };
  return checkCases(files.cases, context).map((message) => `${FILES.cases}: ${message}`);
}

/**
 * The checks of `api.md` and `methods.md`.
 * @param {Files} files
 * @param {Pick<PageFacts, 'properties' | 'methods' | 'slugs'>} page
 * @returns {string[]}
 */
export function checkLists(files, page) {
  const errors = [];
  for (const kind of ['api', 'methods']) {
    const items = kind === 'api' ? page.properties : page.methods;
    if (!items.length) {
      if (files[kind] !== null) errors.push(`${FILES[kind]}: the page documents none; remove the file`);
      continue;
    }
    if (files[kind] === null) errors.push(`${FILES[kind]} is missing`);
    else for (const message of checkList(files[kind], items, page.slugs, kind)) errors.push(`${FILES[kind]}: ${message}`);
  }
  return errors;
}

const folderOf = (component) => `${RECORDS}/${component}`;

function readFiles(root, component) {
  const read = (file) => {
    const path = join(root, folderOf(component), file);
    return existsSync(path) ? readFileSync(path, 'utf8') : null;
  };
  return { blocks: read(FILES.blocks), api: read(FILES.api), methods: read(FILES.methods), cases: read(FILES.cases) };
}

/** The steps of the scenarios, or null when there is no steps.mjs. */
export async function loadSteps(root, component) {
  const path = join(root, folderOf(component), FILES.steps);
  if (!existsSync(path)) return null;
  const module = await import(`${pathToFileURL(path).href}?at=${statSync(path).mtimeMs}`);
  return module.default && typeof module.default === 'object' ? module.default : {};
}

/** The text of steps.mjs, or null. */
export function stepsSource(root, component) {
  const path = join(root, folderOf(component), FILES.steps);
  return existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n/g, '\n') : null;
}

async function main() {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const [command, component, ...ids] = process.argv.slice(2);
  const pages = readdirSync(join(root, PAGES), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  if (command === 'prepare' || command === 'stamp' || command === 'recheck') {
    if (!component || !pages.includes(component)) {
      console.error(`Name a component page: ${pages.join(', ')}`);
      process.exit(1);
    }
    const page = await loadPage(root, component);
    if (page.problems.length) {
      for (const message of page.problems) console.error(`  ${message}`);
      process.exit(1);
    }
    const folder = folderOf(component);
    const pathOf = (file) => join(root, folder, file);
    // A record of the first form, one file, becomes the table of blocks.
    const single = join(root, `${RECORDS}/${component}.md`);
    if (existsSync(single) && !existsSync(pathOf(FILES.blocks))) {
      mkdirSync(join(root, folder), { recursive: true });
      writeFileSync(pathOf(FILES.blocks), readFileSync(single, 'utf8'));
      rmSync(single);
      console.log(`${RECORDS}/${component}.md moved to ${folder}/${FILES.blocks}.`);
    }
    const files = readFiles(root, component);
    const steps = await loadSteps(root, component);

    if (command === 'recheck') {
      if (files.cases === null) {
        console.error(`${folder}/${FILES.cases} does not exist: run prepare first.`);
        process.exit(1);
      }
      const unknown = ids.filter((id) => !parseCases(files.cases).rows.some((row) => row.id === id));
      if (unknown.length) {
        console.error(`No such scenario in ${folder}/${FILES.cases}: ${unknown.join(', ')}`);
        process.exit(1);
      }
      const result = clearResults(files.cases, (row) => !ids.length || ids.includes(row.id));
      writeFileSync(pathOf(FILES.cases), result.markdown);
      console.log(`${folder}/${FILES.cases}: ${result.emptied.length} run(s) forgotten${ids.length ? '' : ' (all)'}.`);
      console.log('  Run `npm run three-views:cases`, look at the sheets, then run stamp.');
      return;
    }

    if (command === 'prepare') {
      mkdirSync(join(root, folder), { recursive: true });
      // What changed since the stamp, to empty the results of the scenarios that look at it.
      const before = parseStamp(files.blocks ?? '');
      const { stale } = freshness(before, page.blocks, page.hashes);
      const componentChanged = before !== null && before.component !== page.hashes.component;
      const dataChanged = before !== null && before.sections !== page.hashes.sections;
      const blocks = prepare(files.blocks, page);
      writeFileSync(pathOf(FILES.blocks), blocks.markdown);
      console.log(`${folder}/${FILES.blocks}: ${files.blocks === null ? 'made' : 'brought up to date'}.`);
      if (blocks.added.length) console.log(`  New rows: ${blocks.added.join(', ')}.`);
      if (blocks.emptied.length) console.log(`  Emptied, their block changed: ${blocks.emptied.join(', ')}.`);
      if (blocks.removed.length) console.log(`  Removed, no such block on the page: ${blocks.removed.join(', ')}.`);
      for (const kind of ['api', 'methods']) {
        const items = kind === 'api' ? page.properties : page.methods;
        if (!items.length) {
          if (files[kind] !== null) {
            rmSync(pathOf(FILES[kind]));
            console.log(`${folder}/${FILES[kind]}: removed, the page documents none.`);
          }
          continue;
        }
        const list = prepareList(files[kind], { name: page.name, items, sources: page.sources }, kind);
        writeFileSync(pathOf(FILES[kind]), list.markdown);
        console.log(`${folder}/${FILES[kind]}: ${files[kind] === null ? 'made' : 'brought up to date'}.`);
        if (list.added.length) console.log(`  New rows: ${list.added.length}.`);
        if (list.removed.length) console.log(`  Removed, no longer on the page: ${list.removed.join(', ')}.`);
      }
      if (page.blocks.some((block) => block.kind === 'example')) {
        if (files.cases === null) {
          writeFileSync(pathOf(FILES.cases), casesTemplate(page.name));
          console.log(`${folder}/${FILES.cases}: made, empty: write the scenarios.`);
        } else {
          // A scenario that already passed on the code as it is keeps its result.
          const keys = runKeys(parseCases(files.cases).rows, { hashes: page.hashes, steps, source: stepsSource(root, component) ?? '' });
          const runs = parseRuns(files.cases);
          const old = staleScenario({ stale, componentChanged, dataChanged, steps });
          const result = clearResults(files.cases, (row) => old(row) && runs.get(row.id) !== keys.get(row.id));
          writeFileSync(pathOf(FILES.cases), result.markdown);
          if (result.emptied.length) console.log(`${folder}/${FILES.cases}: results emptied, what they look at changed: ${result.emptied.join(', ')}.`);
        }
        if (steps === null) {
          writeFileSync(pathOf(FILES.steps), stepsTemplate(page.name));
          console.log(`${folder}/${FILES.steps}: made, empty: write the steps of the scenarios.`);
        }
      }
      console.log('  Check the empty rows of blocks.md at every width, fill in "Seen in" of api.md and methods.md');
      console.log('  (a suggestion ends with "?": look, then remove it), write and run the scenarios of cases.md');
      console.log('  (npm run three-views:cases writes their results), look at every sheet, then run stamp.');
      return;
    }
    if (files.blocks === null) {
      console.error(`${folder}/${FILES.blocks} does not exist: run prepare first.`);
      process.exit(1);
    }
    const result = stamp(files.blocks, { ...page, date: new Date().toISOString().slice(0, 10) });
    const errors = [
      ...result.errors.map((message) => `${FILES.blocks}: ${message}`),
      ...checkLists(files, page),
      ...checkScenarios(files, page, steps, stepsSource(root, component))
    ];
    if (errors.length) {
      console.error(`${folder}: not stamped, ${errors.length} problem(s)`);
      for (const message of errors) console.error(`  ${message}`);
      process.exit(1);
    }
    writeFileSync(pathOf(FILES.blocks), result.markdown);
    console.log(`${folder}: stamped.`);
    return;
  }

  if (command !== 'check') {
    console.error('Usage: node scripts/three-views.mjs prepare <component> | recheck <component> [id...] | stamp <component> | check');
    process.exit(1);
  }
  const errors = [];
  const checked = [];
  const legacy = [];
  for (const name of LEGACY) {
    if (!pages.includes(name)) errors.push(`LEGACY lists "${name}", but there is no page ${PAGES}/${name}/`);
  }
  for (const name of pages) {
    const folder = folderOf(name);
    if (!existsSync(join(root, folder))) {
      if (LEGACY.includes(name)) legacy.push(name);
      else errors.push(`${folder}/ is missing: the page of ${name} needs the check in three views (prepare, check, stamp)`);
      continue;
    }
    const page = await loadPage(root, name);
    for (const message of page.problems) errors.push(`${folder}: ${message}`);
    const steps = await loadSteps(root, name);
    for (const message of checkFolder(readFiles(root, name), page, steps, stepsSource(root, name))) errors.push(`${folder}/${message}`);
    checked.push(name);
  }
  if (existsSync(join(root, RECORDS))) {
    for (const entry of readdirSync(join(root, RECORDS), { withFileTypes: true })) {
      const name = entry.name.replace(/\.md$/, '');
      if (!pages.includes(name)) errors.push(`${RECORDS}/${entry.name}: there is no page ${PAGES}/${name}/`);
      else if (!entry.isDirectory()) errors.push(`${RECORDS}/${entry.name}: a record is a folder now: run prepare ${name}`);
    }
  }
  if (errors.length) {
    console.error(`Three views: ${errors.length} problem(s)`);
    for (const message of errors) console.error(`  ${message}`);
    process.exit(1);
  }
  console.log(`Three views: ${checked.length} of ${pages.length} pages have a record and pass.`);
  if (legacy.length) console.log(`  Without a record yet (made before it was required): ${legacy.length} pages.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
