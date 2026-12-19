import { readConfig } from '../internal/config/context.svelte.js';
import type { ConfigInfo } from './types.js';

/**
 * The settings in force at the place of the calling component (React `ConfigProvider.useConfig`). Call it while the
 * component is created, as `getContext`; the fields are getters, so a `$derived` that reads them follows the provider.
 *
 * ```svelte
 * <script>
 *   import { getConfig } from 'svelte-ant-design';
 *   const config = getConfig();
 * </script>
 * <p>Size: {config.componentSize ?? 'default'}</p>
 * ```
 */
export function getConfig(): ConfigInfo {
  const reader = readConfig();
  return {
    get componentSize() {
      return reader.current.componentSize;
    },
    get componentDisabled() {
      return reader.current.componentDisabled;
    },
    get direction() {
      return reader.current.direction;
    },
    get locale() {
      return reader.current.locale;
    }
  };
}
