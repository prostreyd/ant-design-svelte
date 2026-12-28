import { parse } from 'svelte/compiler';

export interface RenameRequest {
  files: Record<string, string>;
  from: string;
  to: string;
}

// Only edit module specifiers. Keep aliases, tags, comments and ordinary strings intact.
function updateImports(source: string, from: string, to: string) {
  if (!source.includes('./' + from)) return source;
  const offsets: number[] = [];
  function visit(value: unknown) {
    if (!value || typeof value !== 'object') return;
    if ('source' in value && 'type' in value &&
        ['ImportDeclaration', 'ImportExpression', 'ExportNamedDeclaration', 'ExportAllDeclaration'].includes(String(value.type))) {
      const literal = value.source as { start: number; end: number } | null;
      if (literal && source.slice(literal.start + 1, literal.end - 1) === './' + from) offsets.push(literal.start + 3);
    }
    for (const child of Object.values(value)) visit(child);
  }
  try {
    visit(parse(source, { modern: true }));
  } catch {
    // Never guess at replacements in a temporarily broken editor buffer.
    return source;
  }
  for (const offset of offsets.sort((a, b) => b - a)) {
    source = source.slice(0, offset) + to + source.slice(offset + from.length);
  }
  return source;
}

export function renameFile({ files, from, to }: RenameRequest) {
  return Object.fromEntries(Object.entries(files).map(([name, text]) => [
    name === from ? to : name, updateImports(text, from, to)
  ]));
}
