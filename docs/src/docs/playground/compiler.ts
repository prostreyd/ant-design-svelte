// The page side of the compiler worker: one worker for the page, a promise per request, only the latest request answered.
import type { CompileResult } from './compile-files';

let worker: Worker | undefined;
let last = 0;
const waiting = new Map<number, (result: CompileResult) => void>();

/** Compiles the files; resolves with null when a newer request was made before this one finished. */
export function compileExample(files: Record<string, string>): Promise<CompileResult | null> {
  if (!worker) {
    worker = new Worker(new URL('./compile.worker.ts', import.meta.url), { type: 'module' });
    worker.addEventListener('message', (event: MessageEvent<CompileResult>) => {
      const done = waiting.get(event.data.id);
      waiting.delete(event.data.id);
      done?.(event.data);
    });
  }
  const id = ++last;
  return new Promise((resolve) => {
    waiting.set(id, (result) => resolve(id === last ? result : null));
    worker!.postMessage({ id, files });
  });
}
