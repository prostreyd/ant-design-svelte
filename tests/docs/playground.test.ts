// The playground of the site (docs/src/docs/playground/, docs/scripts/build-playground.mjs): every example of the site compiles
// in it and imports only the modules its frame has, and an example is found by its id with its parts.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';
import { describe, expect, it } from 'vitest';
import { APP, STYLE_PREFIX, compileFiles } from '../../docs/src/docs/playground/compile-files';
import { renameFile } from '../../docs/src/docs/playground/rename';
import { exampleIds, importHint, loadExample } from '../../docs/src/docs/playground/sources';
import { playgroundModules } from '../../docs/scripts/playground-modules.mjs';

const lib = join(import.meta.dirname, '..', '..', 'src', 'lib');
const modules = playgroundModules(lib) as Record<string, [string, string]>;

describe('renaming a playground file', () => {
  it('updates static, re-exported and dynamic paths while preserving aliases and unrelated text', () => {
    const file = `<script module>
  export { default as Clock } from './time.part.svelte';
</script>
<script lang="ts">
  import Timer from "./time.part.svelte";
  // import Invalid from './time.part.svelte';
  const display: string = "./time.part.svelte";
  const load = () => import('./time.part.svelte');
</script>
<Timer />`;
    const files = { [APP]: file, 'time.part.svelte': '', 'Last.svelte': '<p>Last</p>' };
    const result = renameFile({ files, from: 'time.part.svelte', to: 'Clock.svelte' });
    expect(Object.keys(result)).toEqual([APP, 'Clock.svelte', 'Last.svelte']);
    expect(result['Clock.svelte']).toBe('');
    expect(result[APP]).toBe(file.replace('Clock } from \'./time.part', 'Clock } from \'./Clock')
      .replace('Timer from "./time.part', 'Timer from "./Clock').replace("import('./time.part", "import('./Clock"));
    expect(files[APP]).toBe(file);
  });

  it('keeps unfinished code intact when the compiler cannot parse it', () => {
    const source = "<script>import Child from './Child.svelte'; let x = </script>";
    const files = { [APP]: source, 'Child.svelte': 'hello' };
    expect(renameFile({ files, from: 'Child.svelte', to: 'New.svelte' })).toEqual({ [APP]: source, 'New.svelte': 'hello' });
  });
});

describe('compileFiles', () => {
  it('compiles the example and its parts into client modules of the site options', () => {
    const result = compileFiles(compile, {
      id: 1,
      files: {
        [APP]: "<script lang=\"ts\">\n  import Part from './a.part.svelte';\n  let n = $state<number>(1);\n</script>\n\n<Part />{n}\n<style>p { color: red; }</style>",
        'a.part.svelte': '<p>part</p>'
      }
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.id).toBe(1);
    expect(result.app).toContain("from './a.part.svelte'");
    expect(result.app).toContain("from 'svelte/internal/client'");
    expect(Object.keys(result.parts)).toEqual(['a.part.svelte']);
    // The styles go with the component: the frame loads no stylesheet of the example.
    expect(result.app).toContain('$.append_styles');
    // The frame finds them by this prefix, and takes them away before the next run.
    expect(result.app).toContain(`hash: '${STYLE_PREFIX}`);
    expect(readFileSync(join(import.meta.dirname, '../../docs/scripts/build-playground.mjs'), 'utf8')).toContain(`style[id^="${STYLE_PREFIX}"]`);
  });

  it('reports the file, the line, the column and the message of a compile error', () => {
    const result = compileFiles(compile, { id: 2, files: { [APP]: '<p>ok</p>\n<Button' } });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result).toMatchObject({ id: 2, file: APP, line: 2 });
    expect(result.column).toBeTypeOf('number');
    // The message alone: the place is shown apart.
    expect(result.message).not.toMatch(/App\.svelte|\(\d+:\d+\)/);
    expect(result.message.length).toBeGreaterThan(0);
  });

  it('reports an error of a part with the name of the part', () => {
    const result = compileFiles(compile, { id: 3, files: { [APP]: '<p>ok</p>', 'b.part.svelte': '{#if}' } });
    expect(result).toMatchObject({ ok: false, file: 'b.part.svelte' });
  });
});

describe('the examples of the site in the playground', () => {
  it('are all listed, in the order of the pages and the files', () => {
    expect(exampleIds.length).toBeGreaterThan(400);
    expect(exampleIds).toContain('button/types');
    expect(exampleIds).toContain('icon/component');
    expect(exampleIds.some((id) => id.includes('.part'))).toBe(false);
  });

  it('finds an example with its title, its layout flag and its parts', async () => {
    const button = await loadExample('button/types');
    expect(button).toMatchObject({ component: 'button', slug: 'types', column: false });
    expect(button!.title.en).toBe('Types');
    expect(Object.keys(button!.files)).toEqual([APP]);
    expect((await loadExample('button/block'))!.column).toBe(true);
    const icon = await loadExample('icon/component');
    expect(Object.keys(icon!.files)).toEqual([APP, 'panda-svg.part.svelte']);
  });

  it.each(['pulse', 'stack', 'focus'])('opens %s with two local components', async (name) => {
    const starter = await loadExample('starter/' + name);
    expect(starter?.id).toBe('starter/' + name);
    expect(Object.keys(starter!.files)).toEqual([APP, 'nested.svelte', 'my-component.svelte']);
    expect(starter?.files[APP]).toContain('<Card ');
    for (const source of Object.values(starter!.files)) {
      expect(source).toContain("from 'svelte-ant-design'");
    }
    expect(starter?.files[APP]).toContain("import Nested from './nested.svelte'");
    expect(starter?.files[APP]).toContain('<Nested');
    expect(starter?.files[APP]).toContain("import MyComponent from './my-component.svelte'");
    expect(starter?.files[APP]).toContain('<MyComponent');
    expect(compileFiles(compile, { id: 1, files: starter!.files }).ok).toBe(true);
  });

  it('keeps the actual file name in default import hints', () => {
    const files = { [APP]: "import { Nested } from './nested.svelte'", 'nested.svelte': '<p>Child</p>' };
    expect(importHint("Missing export 'Nested'", files)).toBe("import Nested from './nested.svelte';");
    expect(importHint("Missing export 'Other'", files)).toBeUndefined();
    expect(importHint("Missing export 'Nested'", { [APP]: files[APP] })).toBeUndefined();
  });

  it('finds nothing for an id that is not an example', async () => {
    for (const id of ['button/nothing', 'nothing/types', 'button', '../button/types', 'icon/panda-svg.part']) {
      expect(await loadExample(id), id).toBeNull();
    }
  });

  it('every example loads, compiles, and imports only the modules of the frame and its own parts', async () => {
    const broken: string[] = [];
    const seen = new Set<string>();
    for (const id of exampleIds) {
      const example = await loadExample(id);
      if (!example) {
        broken.push(`${id}: not found`);
        continue;
      }
      const result = compileFiles(compile, { id: 0, files: example.files });
      if (!result.ok) {
        broken.push(`${id}: ${result.file}:${result.line} ${result.message}`);
        continue;
      }
      for (const code of [result.app, ...Object.values(result.parts)]) {
        // The import statements of a compiled module stand each on a line of its own, at its start.
        for (const [, specifier] of code.matchAll(/^import\b[^\n]*?['"]([^'"]+)['"];?$/gm)) {
          seen.add(specifier);
          const part = specifier.startsWith('./') && specifier.slice(2) in result.parts;
          if (!part && !(specifier in modules)) broken.push(`${id}: imports ${specifier}`);
        }
      }
    }
    expect(broken).toEqual([]);
    // The check read the imports: the runtime, the library and a part at least.
    expect([...seen]).toEqual(expect.arrayContaining(['svelte/internal/client', 'svelte-ant-design', 'svelte-ant-design/icons', './panda-svg.part.svelte']));
    // About 2 s alone; four hundred compilations next to the other test files take longer.
  }, 60_000);
});
