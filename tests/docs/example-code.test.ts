// The code of an example is read as much as it is run, so a tag that stands inside another tag or block has a line of
// its own, and a tag too long for one line has one attribute on each line. The rule is about tags with no text beside them: a link in a sentence stays in its line. A snippet always
// has its own lines, with a text beside it too. The sources of the library are not held to it: there two tags touch on
// purpose, so that no space gets between them.
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, type AST } from 'svelte/compiler';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..', '..');

type Child = AST.Fragment['nodes'][number];

const TAGS = new Set(['RegularElement', 'Component', 'SvelteElement', 'SvelteComponent', 'SvelteFragment', 'SlotElement', 'EachBlock', 'IfBlock', 'KeyBlock', 'AwaitBlock', 'SnippetBlock', 'ConstTag']);
const isTag = (node: Child) => TAGS.has(node.type);
/** What is read as words: a text, `{value}`, `{@html}`, `{@render}`. */
const isText = (node: Child) => (node.type === 'Text' ? node.data.trim() !== '' : ['ExpressionTag', 'HtmlTag', 'RenderTag'].includes(node.type));

const fragmentOf = (source: string) => parse(source, { modern: true }).fragment;
/** Only spaces stand before this place on its line. Looks at that line alone: it is asked for every tag and attribute of the site. */
const startsLineAt = (source: string, at: number) => /^[ \t]*$/.test(source.slice(source.lastIndexOf('\n', at - 1) + 1, at));

/** The lines (from 1) on which a tag should have had a line of its own. */
function crowdedLines(source: string, fragment = fragmentOf(source)): number[] {
  const lines = new Set<number>();
  const startsLine = (node: Child) => startsLineAt(source, node.start);
  const endsLine = (node: Child) => /^[ \t]*(\r?\n|$|<!--)/.test(source.slice(node.end));

  const check = (fragment: AST.Fragment) => {
    const tags = fragment.nodes.filter(isTag);
    // `{:else if}` is an `{#if}` alone in the `{:else}` of another one.
    if (tags[0]?.type === 'IfBlock' && tags[0].elseif) return;
    const held = fragment.nodes.some(isText) ? tags.filter((node) => node.type === 'SnippetBlock') : tags;
    for (const node of held) {
      if (!startsLine(node) || !endsLine(node)) lines.add(source.slice(0, node.start).split('\n').length);
    }
  };
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (typeof value !== 'object' || value === null) return;
    const node = value as { type?: string; name?: string };
    if (node.type === 'Fragment') check(value as AST.Fragment);
    // Spaces are drawn there, so a line cannot be broken.
    if (node.type === 'RegularElement' && (node.name === 'pre' || node.name === 'textarea')) return;
    Object.values(value).forEach(visit);
  };
  visit(fragment);
  return [...lines].sort((a, b) => a - b);
}

/** The longest line that keeps a tag with several attributes on it. */
const LINE = 100;

const OPENED = new Set(['RegularElement', 'Component', 'SvelteElement', 'SvelteComponent', 'SvelteSelf', 'SlotElement']);

/**
 * The lines (from 1) of tags with two attributes or more that are written on one line longer than `LINE`, or that are broken
 * over lines but keep two attributes, or an attribute and the `>`, on one line.
 */
function longTags(source: string, fragment = fragmentOf(source)): number[] {
  const lines = new Set<number>();
  const lineOf = (at: number) => source.slice(0, at).split('\n').length;
  const lineText = (at: number) => source.split('\n')[lineOf(at) - 1]!;
  const startsLine = (at: number) => startsLineAt(source, at);
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (typeof value !== 'object' || value === null) return;
    const node = value as { type?: string; start: number; attributes?: { start: number; end: number }[] };
    if (node.type && OPENED.has(node.type) && (node.attributes?.length ?? 0) >= 2) {
      const attributes = node.attributes!;
      // The end of the opening tag: its `>` after the last attribute.
      const close = source.indexOf('>', attributes.at(-1)!.end);
      const end = source[close - 1] === '/' ? close - 1 : close;
      if (!source.slice(node.start, close).includes('\n')) {
        if (lineText(node.start).length > LINE) lines.add(lineOf(node.start));
      } else if (![...attributes.map((attribute) => attribute.start), end].every(startsLine)) {
        lines.add(lineOf(node.start));
      }
    }
    Object.values(value).forEach(visit);
  };
  visit(fragment);
  return [...lines].sort((a, b) => a - b);
}

describe('the rule: a long tag has one attribute on each line', () => {
  const long = 'x'.repeat(LINE);
  it.each([
    ['a long tag', `<Card title="${long}" extra="More">Text</Card>`],
    ['a long tag that closes itself', `<CardMeta title="${long}" description="Text" />`],
    ['a long line made by the content', `<Button type="primary" size="small">${long}</Button>`],
    ['two attributes on one line of a broken tag', '<Card\n  title="A" extra="B"\n>\n  Text\n</Card>'],
    ['the `>` beside an attribute', '<Card\n  title="A"\n  extra="B">\n  Text\n</Card>'],
    ['the `/>` beside an attribute', '<CardMeta\n  title="A"\n  description="B" />'],
    ['an attribute beside the name', '<Card title="A"\n  extra="B"\n>\n  Text\n</Card>'],
    ['a tag deep inside', `<div>\n  <p>\n    <Tag color="blue" bordered={false}>${long}</Tag>\n  </p>\n</div>`]
  ])('%s is found', (_name, source) => {
    expect(longTags(source)).not.toEqual([]);
  });

  it.each([
    ['a short tag', '<Button type="primary" size="small" disabled>Save</Button>'],
    ['a long tag with one attribute', `<CardMeta description="${long}" />`],
    ['a long text in a tag with one attribute', `<p class="note">${long}</p>`],
    ['one attribute on each line', '<Card\n  title="A"\n  extra="B"\n>\n  Text\n</Card>'],
    ['one on each line, closing itself', '<CardMeta\n  title="A"\n  description="B"\n/>'],
    ['a value of several lines', '<Card\n  title="A"\n  styles={{\n    header: { color: \'red\' }\n  }}\n>\n  Text\n</Card>']
  ])('%s is left alone', (_name, source) => {
    expect(longTags(source)).toEqual([]);
  });

  it('the line is named', () => {
    expect(longTags(`<A />\n\n<B>\n  <C one="1" two="${long}" />\n</B>`)).toEqual([4]);
  });
});

describe('the rule: a nested tag has a line of its own', () => {
  it.each([
    ['a tag in a component', '<Badge count={99}><span class="box"></span></Badge>'],
    ['a tag in a loop', '{#each days as day (day)}<Button>{day}</Button>{/each}'],
    ['a tag in a condition', '{#if done}<Yes />{:else}<No />{/if}'],
    ['a snippet beside a text', '<Tag>{#snippet icon()}\n<Icon />\n{/snippet}Text</Tag>'],
    ['a tag in a snippet', '{#snippet icon()}<Icon />{/snippet}'],
    ['two tags on a line', '<p>\n<b>One</b> <i>two</i>\n</p>'],
    ['only the end is crowded', '<Badge>\n<span></span></Badge>'],
    ['a tag deep inside', '<div>\n<p>\n<Badge><span></span></Badge>\n</p>\n</div>']
  ])('%s is found', (_name, source) => {
    expect(crowdedLines(source)).not.toEqual([]);
  });

  it.each([
    ['a plain text', '<Button>Save</Button>'],
    ['a value', '<span>{option.emoji} {option.label}</span>'],
    ['a link in a sentence', '<p>Read the <a href="#api">table</a> first.</p>'],
    ['a component in a sentence', '<span>Messages <Badge count={25} /> and drafts</span>'],
    ['a text in each branch', "{#if a}One{:else if b}Two{:else}Three{/if}"],
    ['an `{:else if}` with tags', '{#if a}\n<A />\n{:else if b}\n<B />\n{:else}\n<C />\n{/if}'],
    ['a comment after a tag', '<A /> <!-- why -->\n<B />'],
    ['an empty tag', '<span class="box"></span>'],
    ['spaces that are drawn', '<pre><code>text</code></pre>'],
    ['each on its line', '<Tag>\n  {#snippet icon()}\n    <Icon />\n  {/snippet}\n  Text\n</Tag>']
  ])('%s is left alone', (_name, source) => {
    expect(crowdedLines(source)).toEqual([]);
  });

  it('the line is named', () => {
    expect(crowdedLines('<A />\n\n<B>\n  <C><D /></C>\n</B>')).toEqual([4]);
  });
});

describe('the code that a reader sees', () => {
  it('every example of the site', () => {
    const files = globSync('docs/src/docs/examples/**/*.svelte', { cwd: root });
    expect(files.length).toBeGreaterThan(400);
    const crowded: string[] = [];
    const long: string[] = [];
    for (const file of files) {
      const source = readFileSync(join(root, file), 'utf8');
      // Parsed once for both rules: the parsing is most of the time of this test.
      const fragment = fragmentOf(source);
      crowded.push(...crowdedLines(source, fragment).map((line) => `${file}:${line}`));
      long.push(...longTags(source, fragment).map((line) => `${file}:${line}`));
    }
    expect(crowded.sort()).toEqual([]);
    expect(long.sort()).toEqual([]);
    // About a second alone, more than four on a busy machine, and it grows with every example.
  }, 30_000);

  it('every `svelte` block of the README files', () => {
    const files = ['README.md', ...globSync('src/lib/*/README.md', { cwd: root })];
    let blocks = 0;
    const crowded = files.flatMap((file) => {
      const text = readFileSync(join(root, file), 'utf8');
      return [...text.matchAll(/^```svelte\n([\s\S]*?)^```/gm)].flatMap((match) => {
        blocks++;
        // The lines before the code, and a script of its own for a block that has types but shows no script.
        const before = text.slice(0, match.index).split('\n').length;
        const script = match[1]!.includes('<script') ? '' : '<script lang="ts"></script>\n';
        const code = script + match[1];
        return [...crowdedLines(code), ...longTags(code)].map((line) => `${file}:${line + before - (script ? 1 : 0)}`);
      });
    });
    expect(blocks).toBeGreaterThan(50);
    expect(crowded).toEqual([]);
  });
});
