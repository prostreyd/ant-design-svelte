// The server render of Empty. The components are rendered in a process of their own (tests/helpers/renderOnServer.mjs), so
// the coverage of the browser build stays what it is.
import { render } from '@testing-library/svelte';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import EmptyHarness from './fixtures/EmptyHarness.svelte';

const root = join(import.meta.dirname, '..');
const harness = 'tests/fixtures/EmptyHarness.svelte';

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

const scenes: Record<string, Record<string, unknown>> = {
  'no props': {},
  simple: { image: 'simple' },
  'no description': { description: false },
  'a URL picture': { image: '/a.png', imageAlt: 'A box' },
  'no picture': { image: false, description: 'Nothing' },
  'actions and a snippet picture': { footer: true, custom: true }
};

describe('Empty on the server', () => {
  const names = Object.keys(scenes);
  const server = renderOnServer(names.map((name) => ({ file: harness, props: scenes[name] })));

  it.each(names.map((name, index) => [name, index] as const))('R8: %s: the server markup is the client markup', (name, index) => {
    const { container } = render(EmptyHarness, { props: scenes[name] as never });
    expect(server[index]).toContain('ads-empty');
    expect(normalized(server[index])).toBe(normalized(container.innerHTML));
  });
});
