/**
 * The context of `ConfigProvider` (specs/config-provider.md): set by every provider, read by the components of the
 * library while they are created. Reading is reactive: `current` is a getter over the provider's derived settings.
 *
 * ```ts
 * const config = readConfig();
 * const size = $derived(pick(sizeProp, config.current.componentSize, 'medium'));
 * ```
 */
import { getContext, setContext } from 'svelte';
import { ROOT_CONFIG, type ConfigComponent, type ResolvedConfig } from './merge.js';

export interface ConfigReader {
  /** The settings in force here; `ROOT_CONFIG` outside every provider. */
  readonly current: ResolvedConfig;
}

const KEY = Symbol('ads-config');

/** The reader of the settings outside every provider: never changes. */
export const ROOT_READER: ConfigReader = Object.freeze({ current: ROOT_CONFIG });

/**
 * The automatic layers of `message.*`, `modal.*`, `notification.*` stand on `body`, outside every provider; they read the
 * outermost mounted provider (Q9). The list holds the readers of the mounted providers that have no provider above,
 * in the order they were mounted; it is state, so a layer follows a provider that comes or goes.
 */
let outermost = $state.raw<readonly ConfigReader[]>([]);

/** The settings in force at this place of the tree. Call while a component is created. */
export function readConfig(): ConfigReader {
  return getContext<ConfigReader | undefined>(KEY) ?? ROOT_READER;
}

/** Whether a provider stands above this place. Call while a component is created. */
export function hasProvider(): boolean {
  return getContext<ConfigReader | undefined>(KEY) !== undefined;
}

/** Makes `reader` the settings of the subtree. Call while the provider is created. */
export function setConfig(reader: ConfigReader): void {
  setContext(KEY, reader);
}

/** The settings of one component key in force here (C13), or `undefined`. */
export function componentConfig<T extends ConfigComponent>(reader: ConfigReader, key: string): T | undefined {
  return reader.current.components[key] as T | undefined;
}

/** Registers an outermost provider; returns the way to take it back. */
export function registerOutermost(reader: ConfigReader): () => void {
  outermost = [...outermost, reader];
  return () => {
    outermost = outermost.filter((entry) => entry !== reader);
  };
}

/** A reader that always gives the settings of the first outermost provider still mounted, or the root settings. */
export const OUTERMOST_READER: ConfigReader = {
  get current() {
    return (outermost[0] ?? ROOT_READER).current;
  }
};
