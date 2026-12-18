// The server render of Card. The components are rendered in a process of their own (tests/helpers/renderOnServer.mjs), so
// the coverage of the browser build stays what it is.
import { render } from '@testing-library/svelte';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import Card from '../src/lib/Card/Card.svelte';
import CardMeta from '../src/lib/Card/CardMeta.svelte';
import CardHarness from './fixtures/CardHarness.svelte';

const root = join(import.meta.dirname, '..');

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

/**
 * The elements only, in a canonical form: no hydration comments, sorted attributes, and no scoping classes of Svelte. The
 * server of the helper is a dev server with HMR, which scopes every element of a component, also the ones no rule of it
 * matches; the compile of the tests does not.
 */
function normalized(html: string): string {
  const host = document.createElement('div');
  host.innerHTML = html.replace(/<!--.*?-->/g, '');
  for (const element of host.querySelectorAll('*')) {
    for (const name of [...element.classList]) if (name.startsWith('svelte-')) element.classList.remove(name);
    if (element.getAttribute('class') === '') element.removeAttribute('class');
    const attributes = [...element.attributes].map((attribute) => [attribute.name, attribute.value] as const);
    for (const [name] of attributes) element.removeAttribute(name);
    for (const [name, value] of attributes.sort(([x], [y]) => x.localeCompare(y))) {
      element.setAttribute(name, name === 'style' ? value.replace(/;\s*$/, '') : value);
    }
  }
  // The ids of Svelte count from another number on a server.
  const ids: string[] = [];
  return host.innerHTML.replace(/"([cs]\d+)-/g, (_, id: string) => {
    if (!ids.includes(id)) ids.push(id);
    return `"id${ids.indexOf(id)}-`;
  });
}

const tabList = [{ key: 'a', label: 'A', disabled: true }, { key: 'b', label: 'B' }];
const scenes = [
  ['no props', Card, 'src/lib/Card/Card.svelte', {}],
  ['everything', Card, 'src/lib/Card/Card.svelte', { title: 'T', extra: 1, actions: ['E', null, 'R'], size: 'small', type: 'inner', loading: true }],
  ['tabs', CardHarness, 'tests/fixtures/CardHarness.svelte', { title: 'T', tabList }],
  ['cells', CardHarness, 'tests/fixtures/CardHarness.svelte', { cells: 2 }],
  ['meta', CardMeta, 'src/lib/Card/CardMeta.svelte', { title: 'T', description: 'D' }]
] as const;

describe('Card on the server', () => {
  const server = renderOnServer(scenes.map(([, , file, props]) => ({ file, props })));
  const at = (name: string) => server[scenes.findIndex(([scene]) => scene === name)]!;

  it.each(scenes.map(([name], index) => [name, index] as const))('B14: %s: the server markup is the client markup', (_, index) => {
    const [, component, , props] = scenes[index]!;
    const { container } = render(component as typeof Card, { props: props as never });
    // The class of a card with cells is set by the script; before it the CSS finds the cells itself (Q5).
    for (const element of container.querySelectorAll('.ads-card-body-cells')) element.classList.remove('ads-card-body-cells');
    expect(server[index]).toContain('ads-card');
    expect(normalized(server[index]!)).toBe(normalized(container.innerHTML));
  });

  it('A11y: the body is named by the selected tab already in the server markup', () => {
    const host = document.createElement('div');
    host.innerHTML = at('tabs');
    const selected = host.querySelector('[role="tab"][aria-selected="true"]')!;
    const panel = host.querySelector('[role="tabpanel"]')!;
    expect(selected.textContent!.trim()).toBe('B');
    expect(panel.getAttribute('aria-labelledby')).toBe(selected.id);
    expect(selected.getAttribute('aria-controls')).toBe(panel.id);
  });
});
