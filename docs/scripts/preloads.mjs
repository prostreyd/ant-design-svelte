// Which scripts a built page asks the browser to load in advance, and which of them its start really uses. The browser warns about
// a preloaded file that is "not used within a few seconds", which on a busy machine is also said of a file the page needs: this
// reads the build instead, so the answer does not depend on time (docs/scripts/verify-build.mjs; the browser tests ignore the
// warning for these files only).
import { posix } from 'node:path';

const FOLDER = '_app/immutable/';
const STATIC = /(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+\.js)["']/g;
const DYNAMIC = /\bimport\(\s*["'`](\.{1,2}\/[^"'`]+\.js)["'`]/g;

const found = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
/** 'chunks/a.js' for any address of a file in the folder of the scripts. */
const nameOf = (address) => address.slice(address.indexOf(FOLDER) + FOLDER.length);

/**
 * @param {string} html the page
 * @param {string[]} files the names of all scripts of the build, as 'nodes/3.abc.js'
 * @param {(name: string) => string} read the text of a script
 * @returns {{ preloaded: string[], unneeded: string[] }}
 */
export function preloadsOf(html, files, read) {
  const preloaded = (html.match(/<link\b[^>]*>/g) ?? [])
    .filter((link) => /\brel="modulepreload"/.test(link) && link.includes(FOLDER))
    .map((link) => nameOf(/\bhref="([^"]+)"/.exec(link)[1]));

  // The page starts the entry files, and the entry loads the nodes (layouts and the page) that the page names.
  const entries = found(html, /\bimport\("([^"]+\.js)"\)/g).filter((address) => address.includes(FOLDER)).map(nameOf);
  const nodes = (/\bnode_ids: \[([\d, ]+)\]/.exec(html)?.[1] ?? '').split(',').filter(Boolean).map((id) => {
    const file = files.find((name) => name.startsWith(`nodes/${id.trim()}.`));
    if (!file) throw new Error(`no script for the node ${id.trim()}`);
    return file;
  });

  const used = new Set();
  const visit = (name) => {
    if (used.has(name)) return;
    used.add(name);
    const text = read(name);
    const next = found(text, STATIC);
    // The start file loads the framework by `import()` at once. Any other `import()` is for later, so it does not count.
    if (name.startsWith('entry/start.')) next.push(...found(text, DYNAMIC));
    for (const path of next) visit(posix.join(posix.dirname(name), path));
  };
  for (const name of [...entries, ...nodes]) visit(name);

  return { preloaded, unneeded: preloaded.filter((name) => !used.has(name)) };
}
