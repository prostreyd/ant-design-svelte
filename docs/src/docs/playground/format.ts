// Imported on demand inside the compiler worker, so formatting never sends source to a service.
import { format } from 'prettier/standalone';
import * as babel from 'prettier/plugins/babel';
import * as estree from 'prettier/plugins/estree';
import * as postcss from 'prettier/plugins/postcss';
import * as typescript from 'prettier/plugins/typescript';
import * as svelte from 'prettier-plugin-svelte/browser';

export function formatSvelte(source: string) {
  return format(source, {
    parser: 'svelte',
    plugins: [svelte, babel, estree, typescript, postcss],
    singleQuote: true,
    printWidth: 100
  });
}
