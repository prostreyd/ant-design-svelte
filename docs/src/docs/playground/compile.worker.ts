// The compiler of the playground, in a worker of its own: a long compilation never stops the page, and the 230 kB compiler is
// loaded only when the playground opens. It gets the files of an example and answers with their client modules.
import { renameFile, type RenameRequest } from './rename';
import { compile } from 'svelte/compiler';
import { compileFiles, type CompileRequest } from './compile-files';

addEventListener('message', async (event: MessageEvent<CompileRequest | { source: string } | { rename: RenameRequest }>) => {
  if ('files' in event.data) {
    postMessage(compileFiles(compile, event.data));
    return;
  }
  const [reply] = event.ports;
  if ('rename' in event.data) {
    reply.postMessage(renameFile(event.data.rename));
    reply.close();
    return;
  }
  const { source } = event.data;
  try {
    // The plugin can silently skip malformed scripts and still rewrite the surrounding markup.
    compile(source, { generate: false, runes: true });
    const { formatSvelte } = await import('./format');
    const formatted = await formatSvelte(source);
    compile(formatted, { generate: false, runes: true });
    reply.postMessage(formatted);
  } catch {
    reply.postMessage(null);
  } finally {
    reply.close();
  }
});
