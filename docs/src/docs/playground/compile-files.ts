// Compiles the files of an example for the frame of the playground (docs/scripts/build-playground.mjs). Pure: the worker passes
// the compiler in, and the unit test calls it with the real one.
import type { compile as Compile } from 'svelte/compiler';

/** The files of an example: `App.svelte` and the parts it imports, by file name. */
export interface CompileRequest {
  id: number;
  files: Record<string, string>;
}

export type CompileResult =
  | { id: number; ok: true; app: string; parts: Record<string, string> }
  | { id: number; ok: false; file: string; message: string; line?: number; column?: number };

/** The file of the example; the other files are its parts. */
export const APP = 'App.svelte';

/**
 * The scope of the styles of an example starts with it, so that the frame tells them from the styles of the library and takes
 * them away before the next run: Svelte adds the styles of a file once, and an edited file has the same name.
 */
export const STYLE_PREFIX = 'example-';

/** The options of the site: runes, styles that go with the component, code for the browser. */
export function compileFiles(compile: typeof Compile, { id, files }: CompileRequest): CompileResult {
  const out: Record<string, string> = {};
  for (const [file, source] of Object.entries(files)) {
    try {
      out[file] = compile(source, { filename: file, generate: 'client', css: 'injected', runes: true, cssHash: ({ hash, filename: name }) => STYLE_PREFIX + hash(name) }).js.code;
    } catch (error) {
      const failure = error as { message?: string; start?: { line: number; column: number } };
      // The message of the compiler starts with the file and the place; the page shows them apart.
      const message = String(failure.message ?? error).replace(/^.*?\(\d+:\d+\)\s*/, '').split('\n')[0];
      return { id, ok: false, file, message, line: failure.start?.line, column: failure.start?.column };
    }
  }
  const { [APP]: app, ...parts } = out;
  return { id, ok: true, app, parts };
}
