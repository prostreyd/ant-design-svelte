// The server render of Tabs. The components are rendered in a process of their own (tests/helpers/renderOnServer.mjs), so
// the coverage of the browser build stays what it is.
import { render } from '@testing-library/svelte';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import Tabs from '../src/lib/Tabs/Tabs.svelte';
import TabsHarness from './fixtures/TabsHarness.svelte';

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
  return host.innerHTML;
}

const items = [
  { key: 'a', label: 'One', children: 'First' },
  { key: 'b', label: 'Two', children: 'Second', forceRender: true },
  { key: 'c', label: 'Three', disabled: true }
];
const scenes = [
  ['items', Tabs, 'src/lib/Tabs/Tabs.svelte', { items, 'aria-label': 'Files' }],
  ['a selected tab in a column', Tabs, 'src/lib/Tabs/Tabs.svelte', { items, activeKey: 'b', tabPlacement: 'start', indicator: { size: 20 } }],
  ['editable', Tabs, 'src/lib/Tabs/Tabs.svelte', { items, type: 'editable-card', tabBarExtraContent: 'Extra' }],
  ['markup', TabsHarness, 'tests/fixtures/TabsHarness.svelte', {}]
] as const;

/** The ids are counted by each render; a server and a browser agree on them only in a hydrated page. */
const sameIds = (html: string) => html.replace(/\b(?:c|s)\d+-/g, 'ID-');

describe('Tabs on the server', () => {
  const server = renderOnServer(scenes.map(([, , file, props]) => ({ file, props })));

  it.each(scenes.map(([name], index) => [name, index] as const))('B15: %s: the server markup is the client markup', (_, index) => {
    const [, component, , props] = scenes[index]!;
    const { container } = render(component as typeof Tabs, { props: props as never });
    expect(server[index]).toContain('role="tab"');
    expect(sameIds(normalized(server[index]!))).toBe(sameIds(normalized(container.innerHTML)));
  });

  it('B15: the tabs of the markup and the panel of the first one are in the server page', () => {
    expect(server[3]!.match(/role="tab"/g)).toHaveLength(3);
    expect(server[3]).toContain('Field a');
    expect(server[3]).not.toContain('Field b');
  });
});
