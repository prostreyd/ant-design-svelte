// A text that says "not yet", "planned" or "in this version" is true only for a while. Three pages kept such a text after
// the library had got what they said it lacked. So every such sentence of the site and of the README files is listed here
// with the reason it is true, and where the code can tell, with a check that the thing is still missing: when it comes,
// the check fails and names the sentence to rewrite. A new sentence of this kind fails until it is listed.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { strings } from '../../docs/src/docs/i18n/strings';

const root = join(import.meta.dirname, '..', '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const data = import.meta.glob('../../docs/src/docs/data/*.ts', { eager: true });
const readmes = import.meta.glob<string>(['../../README.md', '../../src/lib/*/README.md'], { eager: true, query: '?raw', import: 'default' });

/** Words that bind a sentence to the version it was written for. */
const EN = /\byet\b|\bplanned\b|\breserved\b|\bin this version\b|\b(?:later|next|future) version\b|\bcoming soon\b|\bno locale system\b|\bnot in the library\b/i;
const RU = /пока нет|пока не (?:взят|провер|поддерж|вирт)|запланир|в (?:этой|следующей|будущей) верси|отложен/i;
const ZH = /暂无|暂不|暂未|计划|目前还|尚未提供|本版本|预留到/;
/** A sentence that calls the built-in words English has to name the way to change them. */
const ENGLISH = /\b(?:are|is|always) English\b/;
const LANGUAGE = /\blocale\b|language of ConfigProvider/;

interface Text {
  where: string;
  en: string;
  ru?: string;
  zh?: string;
}

const texts: Text[] = [];
const seen = new Set<unknown>();
/** Every `{ en, ru, zh }` of a module, named by the way to it: by the `slug` or the `name` of an entry, not by its number. */
const collect = (value: unknown, where: string) => {
  if (typeof value !== 'object' || value === null || seen.has(value)) return;
  seen.add(value);
  const text = value as Record<string, unknown>;
  if (typeof text.en === 'string') {
    texts.push({ where, en: text.en, ru: String(text.ru ?? ''), zh: String(text.zh ?? '') });
    return;
  }
  for (const [key, inner] of Object.entries(text)) {
    const entry = inner as { slug?: string; name?: string } | null;
    collect(inner, `${where} ${entry?.slug ?? entry?.name ?? key}`);
  }
};
collect(strings, 'strings');
for (const [path, module] of Object.entries(data)) collect(module, path.split('/').pop()!);
for (const [path, markdown] of Object.entries(readmes)) {
  // Without the code; a line that goes on is joined with the one before it.
  const plain = markdown.replace(/```[\s\S]*?```/g, '').replace(/\n\s*(?![\s|#*-])/g, ' ');
  for (const line of plain.split('\n')) texts.push({ where: path.replace('../../', ''), en: line });
}

/** The parts of a text that can be true or false on their own. */
const sentences = (text: string) => text.split(/(?<=[.;])\s+/);

// ---- What the library has, read from its code ----
const types = (component: string) => read(`src/lib/${component}/types.ts`);
/** No property of this name in the types of a component. */
const lacks = (component: string, ...names: string[]) => names.every((name) => !new RegExp(`(?:^|[{;(])\\s*(?:readonly )?${name}\\??:`, 'm').test(types(component)));
const exported = (name: string) => new RegExp(`\\b${name}\\b`).test(read('src/lib/index.ts'));

interface Exception {
  /** The start of the name of the text. */
  where: string;
  /** A piece of the English sentence. */
  says: string;
  why: string;
  /** What in the code keeps the sentence true; none when only a person can tell. */
  still?: () => boolean;
}

const MANUAL = 'a check by hand that nobody has made; the quality matrix of the specification follows it';
const BEHAVIOR = 'about a moment in the use of the component, not about a version';
const exceptions: Exception[] = [
  { where: 'strings dp.diff', says: 'Not in this version: a masked', why: 'left out of DatePicker', still: () => lacks('DatePicker', 'mask', 'previewValue', 'panelRender') },
  {
    where: 'strings tp.diff',
    says: 'Not in this version: milliseconds',
    why: 'left out of TimePicker; `presets` belong to TimeRangePicker',
    still: () => lacks('TimePicker', 'mask', 'previewValue', 'panelRender', 'showMillisecond') && types('TimePicker').match(/^\s+presets\?:/gm)?.length === 1
  },
  { where: 'strings sel.a8', says: 'have not been tried yet', why: MANUAL },
  { where: 'strings sel.a8', says: 'announcement of the toggled option is planned', why: 'waits for the other screen readers', still: () => lacks('Select', 'selectionText') },
  { where: 'strings sel.diff', says: 'no <code>labelInValue</code> yet', why: 'a later version', still: () => lacks('Select', 'labelInValue') },
  { where: 'strings sel.diff', says: 'the list is not virtual yet', why: 'a later version', still: () => lacks('Select', 'virtual') },
  { where: 'select.ts apiRows listHeight', says: 'no virtual scrolling yet', why: 'a later version', still: () => lacks('Select', 'virtual') },
  { where: 'src/lib/Select/README.md', says: 'there is no `virtual` yet', why: 'a later version', still: () => lacks('Select', 'virtual') },
  { where: 'src/lib/Select/README.md', says: '(`selectionText`) is planned', why: 'waits for the other screen readers', still: () => lacks('Select', 'selectionText') },
  {
    where: 'strings fm.diff',
    says: '<code>Form.List</code>',
    why: 'a later version',
    still: () => lacks('Form', 'noStyle') && !['FormList', 'FormErrorList', 'FormProvider'].some(exported)
  },
  { where: 'src/lib/Form/README.md', says: 'Not in this version', why: 'the heading of the next sentence', still: () => !['FormList', 'FormErrorList', 'FormProvider'].some(exported) },
  { where: 'src/lib/Form/README.md', says: '(names reserved)', why: 'a later version', still: () => lacks('Form', 'noStyle') && !['FormList', 'FormErrorList', 'FormProvider'].some(exported) },
  {
    where: 'strings mod.diff',
    says: 'Not taken yet: <code>mask.blur</code>',
    why: 'a later version',
    still: () => lacks('Modal', 'blur', 'draggable') && !/^\s+loading\?: boolean/m.test(types('Modal')) && /^\s+width\?: string \| number;/m.test(types('Modal'))
  },
  {
    where: 'src/lib/Modal/README.md',
    says: '`loading` are planned for a later version',
    why: 'a later version',
    still: () => lacks('Modal', 'blur') && !/^\s+loading\?: boolean/m.test(types('Modal')) && /^\s+width\?: string \| number;/m.test(types('Modal'))
  },
  { where: 'strings dr.diff', says: 'Not yet: <code>loading</code>', why: 'a later version', still: () => lacks('Drawer', 'loading', 'blur') },
  { where: 'src/lib/Drawer/README.md', says: 'Not yet:', why: 'a later version', still: () => lacks('Drawer', 'loading', 'blur') },
  { where: 'strings pg.diff', says: 'Not yet: a snippet', why: 'a later version', still: () => /^\s+total\?: number;/m.test(types('Pagination')) },
  { where: 'src/lib/Pagination/README.md', says: 'Not yet: a snippet', why: 'a later version', still: () => /^\s+total\?: number;/m.test(types('Pagination')) },
  { where: 'strings tt.diff', says: 'the global <code>unique</code>', why: 'a later version', still: () => !/^\s+unique\??:/m.test(types('ConfigProvider')) },
  { where: 'src/lib/Tooltip/README.md', says: 'the global `unique`', why: 'a later version', still: () => !/^\s+unique\??:/m.test(types('ConfigProvider')) },
  { where: 'strings typ.diff', says: 'text/html', why: 'a later version', still: () => !read('src/lib/Typography/TextBase.svelte').includes('text/html') },
  { where: 'src/lib/Typography/README.md', says: 'text/html', why: 'a later version', still: () => !read('src/lib/Typography/TextBase.svelte').includes('text/html') },
  { where: 'src/lib/Notification/README.md', says: 'an instance bound to a host is reserved', why: 'a later version', still: () => !exported('createNotification') && !exported('useNotification') },
  { where: 'strings tag.plan', says: 'Planned', why: 'the word itself: the mark of a component that the list of components plans' },
  { where: 'README.md', says: 'More components are planned', why: 'the roadmap of the site lists them' },
  { where: 'strings rd.a6', says: 'Not checked yet', why: MANUAL },
  { where: 'strings fm.a7', says: 'Not checked yet', why: MANUAL },
  { where: 'src/lib/Radio/README.md', says: 'Not checked yet', why: MANUAL },
  { where: 'src/lib/Badge/README.md', says: 'Not yet checked with a real screen reader', why: MANUAL },
  { where: 'src/lib/Tag/README.md', says: 'Not yet checked with a real screen reader', why: MANUAL },
  { where: 'strings tr.diff', says: 'checked keys with no node yet', why: BEHAVIOR },
  { where: 'src/lib/DatePicker/README.md', says: 'not yet confirmed', why: BEHAVIOR },
  { where: 'src/lib/TimePicker/README.md', says: 'not yet confirmed', why: BEHAVIOR }
];
const covers = (one: Exception, where: string, sentence: string) => where.startsWith(one.where) && sentence.includes(one.says);

describe('texts that go stale', () => {
  const bound = texts.flatMap(({ where, en }) => sentences(en).filter((sentence) => EN.test(sentence)).map((sentence) => ({ where, sentence })));

  it('the texts of the site and the README files are found', () => {
    expect(texts.filter(({ where }) => where.startsWith('strings')).length).toBeGreaterThan(500);
    expect(new Set(texts.filter(({ where }) => /^\w[\w-]*\.ts /.test(where)).map(({ where }) => where.split(' ')[0])).size).toBeGreaterThan(30);
    expect(new Set(texts.filter(({ where }) => where.endsWith('README.md')).map(({ where }) => where)).size).toBeGreaterThan(30);
  });

  it('a sentence bound to a version is listed here with its reason', () => {
    expect(bound.filter(({ where, sentence }) => !exceptions.some((one) => covers(one, where, sentence))).map(({ where, sentence }) => `${where}: ${sentence}`)).toEqual([]);
  });

  it('a translation does not say "not yet" when the English text does not', () => {
    const lagging = texts.filter(({ en, ru = '', zh = '' }) => (RU.test(ru) || ZH.test(zh)) && !EN.test(en));
    expect(lagging.map(({ where, en, ru = '', zh = '' }) => `${where}: ${RU.exec(ru)?.[0] ?? ZH.exec(zh)?.[0]}; English: ${en}`)).toEqual([]);
  });

  it('every listed sentence is still on the site', () => {
    expect(exceptions.filter((one) => !bound.some(({ where, sentence }) => covers(one, where, sentence))).map((one) => `${one.where}: ${one.says}`)).toEqual([]);
  });

  for (const one of exceptions.filter((each) => each.still)) {
    it(`${one.where}: "${one.says}" is still true`, () => {
      expect(one.still!(), 'the library has it now: rewrite the sentence in every language and take it out of the list').toBe(true);
    });
  }

  it('a version named as the future one has not come out', () => {
    const now = (JSON.parse(read('package.json')) as { version: string }).version.split('.').map(Number);
    const past = texts.flatMap(({ where, en }) =>
      sentences(en).filter((sentence) => {
        const named = /\bfor v(\d+)\.(\d+)\b/.exec(sentence);
        return named && (now[0]! > Number(named[1]) || (now[0] === Number(named[1]) && now[1]! >= Number(named[2])));
      }).map((sentence) => `${where}: ${sentence}`)
    );
    expect(past).toEqual([]);
  });

  it('a text that calls the built-in words English says how to change the language', () => {
    // Search of InputSearch has no word in a language package.
    const fixed = (sentence: string) => /Search<\/code> is always English|`Search` is always English/.test(sentence) && !/search\??:/.test(read('src/lib/internal/config/locale.ts'));
    const silent = texts.flatMap(({ where, en }) => sentences(en).filter((sentence) => ENGLISH.test(sentence) && !LANGUAGE.test(en) && !fixed(sentence)).map((sentence) => `${where}: ${sentence}`));
    expect(silent).toEqual([]);
  });
});
