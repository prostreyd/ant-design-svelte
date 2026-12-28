import { validFiles, type Draft } from './draft';

const prefix = '#share=v1.';
const maxLink = 16384;
const maxBytes = 512 * 1024;
const maxFiles = 100;

type Snapshot = Pick<Draft, 'files' | 'active'> & { column: boolean };

/** The fragment carries the whole example, independent of the example catalogue and browser storage. */
export async function shareUrl(location: URL, snapshot: Snapshot): Promise<string | null> {
  const { files, active, column } = snapshot;
  if (Object.keys(files).length > maxFiles) return null;
  const bytes = new TextEncoder().encode(JSON.stringify({ files, active, column }));
  if (bytes.length > maxBytes) return null;
  const stream = new Response(bytes).body!.pipeThrough(new CompressionStream('gzip'));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  if (compressed.length > maxLink) return null;
  const payload = btoa(String.fromCharCode(...compressed)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  const url = location.origin + location.pathname + prefix + payload;
  return url.length <= maxLink ? url : null;
}

export async function readSnapshot(hash: string): Promise<Snapshot | null> {
  if (!hash.startsWith(prefix) || hash.length > maxLink) return null;
  const payload = hash.slice(prefix.length);
  if (!/^[\w-]+$/.test(payload)) return null;
  try {
    const bytes = Uint8Array.from(atob(payload.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
    const reader = new Response(bytes).body!.pipeThrough(new DecompressionStream('gzip')).getReader();
    // Bound the expanded data before accumulating it, even for a tiny incoming link.
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let size = 0;
    let text = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > maxBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    const { files, active, column } = JSON.parse(text + decoder.decode());
    if (!validFiles(files) || Object.keys(files).length > maxFiles ||
        typeof active !== 'string' || !Object.hasOwn(files, active) || typeof column !== 'boolean') return null;
    return { files, active, column };
  } catch {
    return null;
  }
}
