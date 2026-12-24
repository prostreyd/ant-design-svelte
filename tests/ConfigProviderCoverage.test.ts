// Every component of the library takes the settings of ConfigProvider, or says why not (ai rule 5.6, specs/config-provider.md
// C7, C8, C6, C13). The checks of the settings read componentRegistry.ts; this test compares the registry with the exports and the
// props of the library, so that forgetting a component is a red test with its name, not a silent gap. The reasons are in the
// registry too: a string in place of the data.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONFIG_COMPONENT_KEYS } from '../src/lib/ConfigProvider/types';
import { REGISTRY } from './componentRegistry';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

/** The components the library exports, with their files. */
const exported = [...read('src/lib/index.ts').matchAll(/export \{ default as (\w+) \} from '\.\/([\w/]+\.svelte)';/g)].map((m) => ({
  name: m[1]!,
  file: `src/lib/${m[2]!}`
}));

/** The props a component destructures from `$props()`. */
function propsOf(file: string): string[] {
  const body = /let \{\n([\s\S]*?)\n {2}\}(?:: [^\n]*)? = \$props\(\);/.exec(read(file))?.[1] ?? '';
  return [...body.matchAll(/^ {4}(\w+)(?=[:,\s=]|$)/gm)].map((m) => m[1]!);
}

/** Something is said: sizes, `true`, a reason; not an empty list or an empty reason. */
const said = (value: string[] | string | true | undefined) => value === true || Boolean(value?.length);

describe('ConfigProvider: every component takes the settings, or says why not', () => {
  for (const setting of ['size', 'disabled', 'variant'] as const) {
    it(`${setting}: a component with the prop has it in tests/componentRegistry.ts, or a reason there`, () => {
      const missing = exported
        .filter(({ file }) => propsOf(file).includes(setting))
        .filter(({ name }) => !said(REGISTRY[name]?.[setting]))
        .map(({ name }) => name);
      expect(missing).toEqual([]);
    });

    it(`${setting}: every reason names a component that has the prop`, () => {
      const stale = Object.keys(REGISTRY).filter((name) => {
        if (REGISTRY[name]![setting] === undefined) return false;
        const entry = exported.find((one) => one.name === name);
        return !entry || !propsOf(entry.file).includes(setting);
      });
      expect(stale).toEqual([]);
    });
  }

  /** The components with a key, and what the registry says of it. */
  const keyed = Object.entries(REGISTRY).flatMap(([name, { key }]) => (typeof key === 'string' ? [] : [{ name, key }]));

  it('a component has a key in CONFIG_COMPONENT_KEYS and in tests/componentRegistry.ts, or a reason there', () => {
    const missing = exported.filter(({ name }) => {
      const key = REGISTRY[name]?.key;
      if (key === undefined || typeof key === 'string') return !key;
      // A component that shares a key names the one whose rows check it.
      const checked = !('checkedBy' in key) || keyed.some((one) => one.name === key.checkedBy && one.key.name === key.name && !('checkedBy' in one.key));
      return !(CONFIG_COMPONENT_KEYS as readonly string[]).includes(key.name) || !checked;
    });
    expect(missing.map(({ name }) => name)).toEqual([]);
  });

  it('every key has a component, and every reason names an exported component', () => {
    const used = new Set(keyed.map(({ key }) => key.name));
    for (const host of ['message', 'notification']) used.add(host);
    expect(CONFIG_COMPONENT_KEYS.filter((key) => !used.has(key))).toEqual([]);
    expect(Object.keys(REGISTRY).filter((name) => !exported.some((one) => one.name === name))).toEqual([]);
  });

  it('a component that reads the language has a case in tests/ConfigProviderLocale.test.ts or e2e/config-provider.spec.ts', () => {
    const localeTests = read('tests/ConfigProviderLocale.test.ts') + read('e2e/config-provider.spec.ts');
    // A part is checked with its whole: the hosts with the calls they draw, FormItem with its Form.
    const CHECKED_AS: Record<string, string> = { MessageHost: 'Message', NotificationHost: 'Notification', FormItem: 'Form' };
    const readers = exported.filter(({ file }) => /localeSection\(|pickLocale\(/.test(read(file)));
    const covered = (name: string) => REGISTRY[name]?.english !== undefined || new RegExp(`\\b${CHECKED_AS[name] ?? name}\\b`).test(localeTests);
    expect(readers.filter(({ name }) => !covered(name)).map(({ name }) => name)).toEqual([]);
  });
});
