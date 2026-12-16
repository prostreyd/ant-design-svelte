// The code of an example is read as much as it is run, so a tag that stands inside another tag or block has a line of
// its own. The rule is about tags with no text beside them: a link in a sentence stays in its line. A snippet always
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

/** The lines (from 1) on which a tag should have had a line of its own. */
function crowdedLines(source: string): number[] {
  const lines = new Set<number>();
  const startsLine = (node: Child) => /(^|\n)[ \t]*$/.test(source.slice(0, node.start));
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
  visit(parse(source, { modern: true }).fragment);
  return [...lines].sort((a, b) => a - b);
}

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
    const crowded = files.flatMap((file) => crowdedLines(readFileSync(join(root, file), 'utf8')).map((line) => `${file}:${line}`));
    expect(crowded.sort()).toEqual([]);
  });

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
        return crowdedLines(script + match[1]).map((line) => `${file}:${line + before - (script ? 1 : 0)}`);
      });
    });
    expect(blocks).toBeGreaterThan(50);
    expect(crowded).toEqual([]);
  });
});
