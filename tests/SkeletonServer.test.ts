// The server render of Skeleton. The components are rendered in a process of their own (tests/helpers/renderOnServer.mjs), so
// the coverage of the browser build stays what it is.
import { render } from '@testing-library/svelte';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import Skeleton from '../src/lib/Skeleton/Skeleton.svelte';
import SkeletonImage from '../src/lib/Skeleton/SkeletonImage.svelte';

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

const scenes = [
  ['no props', Skeleton, 'Skeleton', {}],
  ['everything', Skeleton, 'Skeleton', { avatar: { size: 64 }, active: true, round: true, paragraph: { rows: 3, width: [10, '20%'] } }],
  ['a picture', SkeletonImage, 'SkeletonImage', { active: true }]
] as const;

describe('Skeleton on the server', () => {
  const server = renderOnServer(scenes.map(([, , name, props]) => ({ file: `src/lib/Skeleton/${name}.svelte`, props })));

  it.each(scenes.map(([name], index) => [name, index] as const))('B12: %s: the server markup is the client markup', (_, index) => {
    const [, component, , props] = scenes[index]!;
    const { container } = render(component as typeof Skeleton, { props: props as never });
    expect(server[index]).toContain('ads-skeleton');
    expect(normalized(server[index]!)).toBe(normalized(container.innerHTML));
  });
});
