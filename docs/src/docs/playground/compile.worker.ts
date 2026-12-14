// The compiler of the playground, in a worker of its own: a long compilation never stops the page, and the 230 kB compiler is
// loaded only when the playground opens. It gets the files of an example and answers with their client modules.
import { compile } from 'svelte/compiler';
import { compileFiles, type CompileRequest } from './compile-files';

addEventListener('message', (event: MessageEvent<CompileRequest>) => {
  postMessage(compileFiles(compile, event.data));
});
