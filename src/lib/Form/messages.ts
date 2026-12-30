import type { FormValidateMessages } from './types.js';
import { isUnsafeKey } from './path.js';
import { defaultValidateMessages as englishValidateMessages } from '../internal/config/validateMessages.js';

/** The generated messages, English (`internal/config/validateMessages.ts`); checked against the shape of the form here. */
export const defaultValidateMessages = englishValidateMessages satisfies FormValidateMessages;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * The default messages with the given ones laid over them, key by key. Neither argument is changed. An empty text is no
 * message: a field in error always says what is wrong.
 */
export function mergeMessages(...layers: ReadonlyArray<FormValidateMessages | undefined>): FormValidateMessages {
  const result: Record<string, unknown> = {};
  const lay = (target: Record<string, unknown>, source: Record<string, unknown>) => {
    for (const [key, value] of Object.entries(source)) {
      if (value === undefined || value === '' || isUnsafeKey(key)) continue;
      if (isRecord(value)) {
        const inner = isRecord(target[key]) ? (target[key] as Record<string, unknown>) : {};
        target[key] = inner;
        lay(inner, value);
      } else target[key] = value;
    }
  };
  lay(result, defaultValidateMessages as unknown as Record<string, unknown>);
  for (const layer of layers) if (layer) lay(result, layer as unknown as Record<string, unknown>);
  return result as FormValidateMessages;
}

/**
 * Fills the variables of a template. `${name}` is replaced by the value of `name`; `\${name}` is kept as text; a name
 * that has no value is left as it is.
 */
export function formatMessage(template: string, variables: Readonly<Record<string, string>>): string {
  return template.replace(/(\\)?\$\{([\w.]+)\}/g, (match, escape: string | undefined, name: string) => {
    if (escape) return match.slice(1);
    return Object.prototype.hasOwnProperty.call(variables, name) ? variables[name] : match;
  });
}
