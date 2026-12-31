// Split at tag boundaries without parsing or reserializing Svelte's hydration comments.
export const articleParts = (html: string) => html.split(/(?=<\/?[a-z])/);

// A string is translated markup. A number is a relative offset into the first
// language. Long unchanged runs (examples and source code) compress well.
export type Translation = (string | number)[];

export function restoreTranslation(base: string[], translation: Translation) {
  return translation.map((part, i) => typeof part === 'number' ? base[i + part] : part).join('');
}
