// The examples of the site, for the playground: their source files (the example and its parts) and the title of the example.
// Loaded one at a time: the playground of an example fetches only its own files.
import type { Lang } from '../i18n';
import { APP } from './compile-files';
const files = import.meta.glob<string>('../examples/*/*.svelte', { query: '?raw', import: 'default' });
const data = import.meta.glob<{ demos: { slug: string; title: Record<Lang, string>; column?: boolean }[] }>('../data/*.ts');

const starterFiles = import.meta.glob<string>('./starters/*/*.svelte', { query: '?raw', import: 'default' });
const starters = [
  { id: 'starter/pulse', name: 'API Gateway' },
  { id: 'starter/stack', name: 'Cloud Core' },
  { id: 'starter/focus', name: 'Focus' }
] as const;

/** `button/types` for ../examples/button/01-types.svelte. */
export type ExampleId = `${string}/${string}`;

export interface PlaygroundExample {
  id: ExampleId;
  /** The slug of the component page, e.g. `button`. */
  component: string;
  slug: string;
  title: Record<Lang, string>;
  column: boolean;
  /** `App.svelte`, then the parts it imports, by file name. */
  files: Record<string, string>;
}

/** Every example, in the order of the pages and of the files. */
export const exampleIds: ExampleId[] = Object.keys(files)
  .filter((path) => /\/\d+-[\w-]+\.svelte$/.test(path))
  .sort()
  .map((path) => {
    const [, component, slug] = /\.\.\/examples\/([\w-]+)\/\d+-([\w-]+)\.svelte$/.exec(path)!;
    return `${component}/${slug}` as ExampleId;
  });

/** The example with the given id, or null when there is none. */
export async function loadExample(id: string): Promise<PlaygroundExample | null> {
  const match = /^([\w-]+)\/([\w-]+)$/.exec(id);
  if (!match) return null;
  const [, component, slug] = match;
  if (component === 'starter') {
    const site = starters.find((item) => item.id === id);
    if (!site) return null;
    const files: Record<string, string> = {};
    const names = [APP, 'nested.svelte', 'my-component.svelte'];
    const sources = await Promise.all(names.map(name => starterFiles[`./starters/${slug}/${name}`]()));
    names.forEach((name, i) => files[name] = sources[i]);
    const title = { en: site.name, ru: site.name, zh: site.name };
    return { id: site.id, component, slug, column: false, title, files };
  }
  const path = Object.keys(files).find((file) => new RegExp(`^\\.\\./examples/${component}/\\d+-${slug}\\.svelte$`).test(file));
  const meta = data[`../data/${component}.ts`];
  if (!path || !meta) return null;
  const [source, module] = await Promise.all([files[path](), meta()]);
  const demo = module.demos.find((item) => item.slug === slug);
  if (!demo) return null;
  const all: Record<string, string> = { [APP]: source };
  for (const [, part] of source.matchAll(/from '\.\/([\w.-]+\.part\.svelte)'/g)) {
    const load = files[`../examples/${component}/${part}`];
    if (load) all[part] = await load();
  }
  return { id: `${component}/${slug}`, component, slug, title: demo.title, column: !!demo.column, files: all };
}

export function componentImport(name: string, file = name + '.svelte') {
  return `import ${name} from './${file}';`;
}

/** Suggest a default import only after the module loader rejected this particular named export. */
export function importHint(message: string, sources: Record<string, string>) {
  if (!/export|importing binding/i.test(message)) return;
  for (const source of Object.values(sources)) {
    for (const [, name, file] of source.matchAll(/\bimport\s*\{\s*([A-Z]\w*)\s*,?\s*\}\s*from\s*['"]\.\/([\w.-]+\.svelte)['"]/g)) {
      if (Object.hasOwn(sources, file) && message.includes(`'${name}'`)) return componentImport(name, file);
    }
  }
}
