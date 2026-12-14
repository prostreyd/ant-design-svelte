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

/** The options of the site: runes, styles that go with the component, code for the browser. */
export function compileFiles(compile: typeof Compile, { id, files }: CompileRequest): CompileResult {
  const out: Record<string, string> = {};
  for (const [file, source] of Object.entries(files)) {
    try {
      out[file] = compile(source, { filename: file, generate: 'client', css: 'injected', runes: true }).js.code;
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
