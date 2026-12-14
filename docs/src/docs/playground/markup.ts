// A small reader of the markup of a Svelte file, for the help of the playground editor: which tag and which attribute a place
// of the text is in. It knows what HTML does not: values in `{...}` (with strings, templates and `>` inside), directives such as
// `bind:value`, `{...spread}`, and the `<script>` and `<style>` blocks, whose text is not markup.

export interface Attribute {
  /** As written: `type`, `bind:value`, `onclick`. */
  name: string;
  from: number;
  to: number;
  /** The value, quotes or braces included; absent for a bare attribute. */
  value?: { from: number; to: number };
}

export interface OpenTag {
  name: string;
  /** The `<`. */
  from: number;
  /** After the `>` (or the end of the text when the tag is not closed yet). */
  to: number;
  nameFrom: number;
  nameTo: number;
  attributes: Attribute[];
}

/** Where a place of the text is inside an opening tag. */
export type Place =
  | { kind: 'tag'; tag: OpenTag }
  | { kind: 'attribute'; tag: OpenTag; attribute: Attribute }
  | { kind: 'value'; tag: OpenTag; attribute: Attribute }
  /** Between attributes: where a new one can be written. */
  | { kind: 'space'; tag: OpenTag };

const NAME_START = /[A-Za-z]/;
const NAME = /[\w.:-]/;

/** The end of a `{...}` that starts at `from`: braces nest, and strings, templates and comments inside are skipped. */
function skipBraces(text: string, from: number): number {
  let depth = 0;
  let i = from;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i + 1;
    } else if (ch === '"' || ch === "'" || ch === '`') i = skipString(text, i);
    else if (ch === '/' && text[i + 1] === '/') i = text.indexOf('\n', i) === -1 ? text.length - 1 : text.indexOf('\n', i);
    else if (ch === '/' && text[i + 1] === '*') i = text.indexOf('*/', i) === -1 ? text.length - 1 : text.indexOf('*/', i) + 1;
    i++;
  }
  return text.length;
}

/** The place of the closing quote of a string that starts at `from` (a template keeps `${...}` whole). */
function skipString(text: string, from: number): number {
  const quote = text[from];
  let i = from + 1;
  while (i < text.length && text[i] !== quote) {
    if (text[i] === '\\') i++;
    else if (quote === '`' && text[i] === '$' && text[i + 1] === '{') {
      i = skipBraces(text, i + 1) - 1;
    }
    i++;
  }
  return i;
}

/** Every opening tag of the markup, in order. */
export function openTags(text: string): OpenTag[] {
  const tags: OpenTag[] = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (text.startsWith('<!--', i)) {
      const end = text.indexOf('-->', i + 4);
      i = end === -1 ? text.length : end + 3;
      continue;
    }
    if (ch === '{') {
      i = skipBraces(text, i);
      continue;
    }
    if (ch !== '<' || !NAME_START.test(text[i + 1] ?? '')) {
      i++;
      continue;
    }
    const tag = readTag(text, i);
    tags.push(tag);
    i = tag.to;
    // The text of a script or a style block is not markup.
    const raw = tag.name.toLowerCase();
    if (raw === 'script' || raw === 'style') {
      const end = text.indexOf(`</${raw}`, i);
      i = end === -1 ? text.length : end;
    }
  }
  return tags;
}

function readTag(text: string, from: number): OpenTag {
  let i = from + 1;
  const nameFrom = i;
  while (i < text.length && NAME.test(text[i])) i++;
  const tag: OpenTag = { name: text.slice(nameFrom, i), from, to: text.length, nameFrom, nameTo: i, attributes: [] };
  while (i < text.length) {
    const ch = text[i];
    if (ch === '>') {
      tag.to = i + 1;
      return tag;
    }
    if (ch === '/' && text[i + 1] === '>') {
      tag.to = i + 2;
      return tag;
    }
    // A new tag starts before this one was closed (the text is being typed): this one ends here.
    if (ch === '<') {
      tag.to = i;
      return tag;
    }
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '{') {
      // `{...spread}` or `{shorthand}`: not an attribute with a name of its own.
      i = skipBraces(text, i);
      continue;
    }
    const start = i;
    while (i < text.length && !/[\s=>/{<]/.test(text[i])) i++;
    if (i === start) {
      i++;
      continue;
    }
    const attribute: Attribute = { name: text.slice(start, i), from: start, to: i };
    if (text[i] === '=') {
      const valueFrom = i + 1;
      let end = valueFrom;
      const first = text[valueFrom];
      if (first === '"' || first === "'") {
        end = text.indexOf(first, valueFrom + 1);
        end = end === -1 ? text.length : end + 1;
      } else if (first === '{') {
        end = skipBraces(text, valueFrom);
      } else {
        while (end < text.length && !/[\s>]/.test(text[end])) end++;
      }
      attribute.value = { from: valueFrom, to: end };
      i = end;
    }
    tag.attributes.push(attribute);
  }
  return tag;
}

/** The opening tag a place is in, and what of it. Null outside opening tags (text, closing tags, script, style). */
export function placeAt(text: string, pos: number): Place | null {
  // Inside a closed tag, or anywhere up to the end of one still being typed.
  const tag = openTags(text).find((item) => pos > item.from && (pos < item.to || (pos === item.to && text[item.to - 1] !== '>')));
  if (!tag) return null;
  if (pos >= tag.nameFrom && pos <= tag.nameTo) return { kind: 'tag', tag };
  for (const attribute of tag.attributes) {
    if (pos >= attribute.from && pos <= attribute.to) return { kind: 'attribute', tag, attribute };
    if (attribute.value && pos > attribute.value.from && pos < attribute.value.to) return { kind: 'value', tag, attribute };
    if (attribute.value && pos === attribute.value.to && !/["'}]$/.test(text.slice(attribute.value.from, attribute.value.to))) {
      return { kind: 'value', tag, attribute };
    }
  }
  return { kind: 'space', tag };
}

/** The property an attribute sets: `bind:value` sets `value`; other directives (`class:`, `use:`, `transition:`) set none. */
export function propertyOf(attribute: string): string | null {
  if (attribute.startsWith('bind:')) return attribute.slice(5);
  if (attribute.includes(':')) return null;
  return attribute;
}
