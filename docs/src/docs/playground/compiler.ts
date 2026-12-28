// The page side of the compiler worker: one worker for the page, a promise per request, only the latest request answered.
import type { CompileResult } from './compile-files';
import type { RenameRequest } from './rename';

let worker: Worker | undefined;
let last = 0;
const waiting = new Map<number, (result: CompileResult) => void>();

function getWorker() {
  if (!worker) {
    worker = new Worker(new URL('./compile.worker.ts', import.meta.url), { type: 'module' });
    worker.addEventListener('message', (event: MessageEvent<CompileResult>) => {
      const done = waiting.get(event.data.id);
      waiting.delete(event.data.id);
      done?.(event.data);
    });
  }
  return worker;
}

/** Editing requests are independent of the latest auto-run. */
export function formatFile(source: string) {
  return request<string | null>({ source });
}

export function renameFile(rename: RenameRequest) {
  return request<Record<string, string>>({ rename });
}

function request<T>(data: { source: string } | { rename: RenameRequest }): Promise<T> {
  const { port1, port2 } = new MessageChannel();
  return new Promise(resolve => {
    port1.onmessage = (event: MessageEvent<T>) => {
      port1.close();
      resolve(event.data);
    };
    getWorker().postMessage(data, [port2]);
  });
}

/** Compiles the files; resolves with null when a newer request was made before this one finished. */
export function compileExample(files: Record<string, string>): Promise<CompileResult | null> {
  const id = ++last;
  return new Promise((resolve) => {
    waiting.set(id, (result) => resolve(id === last ? result : null));
    getWorker().postMessage({ id, files });
  });
}
