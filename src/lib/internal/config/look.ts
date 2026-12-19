/**
 * The look a provider gives to every instance of a component (specs/config-provider.md, Q10, C13): the `class`, `style`,
 * `classNames` and `styles` of its key join the component's own, the provider's first, so that the component's own
 * class comes later and its own style wins.
 */
import { classList, styleText, type SemanticStyle } from '../semantic.js';

type Parts<T> = Partial<Record<string, T>>;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/**
 * `classNames` of the provider and of the component, part by part; nested parts (Table `header.cell`, Menu `subMenu`)
 * part by part again. `own` when the provider gives none.
 */
export function joinClassNames<T>(preset: unknown, own: T): T {
  if (!isObject(preset)) return own;
  if (!isObject(own)) return preset as T;
  const out: Record<string, unknown> = {};
  for (const part of new Set([...Object.keys(preset), ...Object.keys(own)])) {
    const a = preset[part];
    const b = own[part];
    out[part] = isObject(a) || isObject(b) ? joinClassNames(a, b) : classList(a as string | undefined, b as string | undefined) || undefined;
  }
  return out as T;
}

/** A style of one part has plain values; an object of nested parts has objects. */
const isNested = (value: Record<string, unknown>) => Object.values(value).some(isObject);

/** `styles` of the provider and of the component, part by part (nested parts again), the component's declarations last. */
export function joinStyles<T>(preset: unknown, own: T): T {
  if (!isObject(preset)) return own;
  if (!isObject(own)) return preset as T;
  const out: Record<string, unknown> = {};
  for (const part of new Set([...Object.keys(preset), ...Object.keys(own)])) {
    const a = preset[part];
    const b = own[part];
    if (!isObject(a)) out[part] = b;
    else if (!isObject(b)) out[part] = a;
    else out[part] = isNested(a) || isNested(b) ? joinStyles(a, b) : { ...a, ...b };
  }
  return out as T;
}

/** `class` of the provider and of the component. */
export function joinClass(preset: string | undefined, own: string | null | undefined): string | undefined {
  return preset ? classList(preset, own) : (own ?? undefined);
}

/** `style` of the provider and of the component, the component's last. */
export function joinStyle(preset: string | SemanticStyle | undefined, own: string | null | undefined): string | undefined {
  return preset ? styleText(preset, own) : (own ?? undefined);
}

/** A key: the look every key may hold, and the defaults of some props (the table of keys). */
export interface PresetLook {
  [prop: string]: unknown;
  class?: string;
  style?: string | SemanticStyle;
  classNames?: Parts<string>;
  styles?: Parts<SemanticStyle>;
}

/**
 * The settings of a host (MessageHost, NotificationHost) over the key of its providers (Q10): a setting the host gives
 * wins, the others come from the key; `classNames` and `styles` join part by part, `labels` key by key.
 */
export function withKey<T extends Record<string, unknown>>(key: unknown, own: T): T {
  if (!isObject(key)) return own;
  const out: Record<string, unknown> = { ...key };
  for (const [name, value] of Object.entries(own)) {
    if (value === undefined) continue;
    if (name === 'classNames') out[name] = joinClassNames(key[name], value);
    else if (name === 'styles') out[name] = joinStyles(key[name], value);
    else if (name === 'labels' && isObject(key[name]) && isObject(value)) out[name] = { ...key[name], ...value };
    else out[name] = value;
  }
  return out as T;
}

/**
 * The key of a list of notices (`message`, `notification`) with the words of the language under its own `labels`
 * (ConfigProvider C6): the type words and the name of the close button.
 */
export function keyWithLabels(key: unknown, labels: Readonly<Record<string, unknown>> | undefined): Record<string, unknown> | undefined {
  if (!labels) return isObject(key) ? key : undefined;
  const own = isObject(key) ? key : {};
  return { ...own, labels: { ...labels, ...(isObject(own.labels) ? own.labels : {}) } };
}
