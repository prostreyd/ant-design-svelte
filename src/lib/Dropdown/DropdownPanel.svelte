<script lang="ts">
  /*
   * The content of the panel of a Dropdown. It is a component of its own so that only what is in the panel knows that it is
   * in a Dropdown: a menu in the trigger does not. The surface is drawn here when content stands around the menu
   * (`popupRender`); otherwise the menu draws it.
   */
  import type { Snippet } from 'svelte';
  import { setMenuHost, type MenuHost } from '../internal/menuHost.js';

  type Props = {
    host: MenuHost;
    /** The theme of the menu, which the surface follows. */
    theme: 'light' | 'dark';
    children: Snippet;
  };

  let { host, theme, children }: Props = $props();

  // The host object never changes: its members are getters.
  // svelte-ignore state_referenced_locally
  setMenuHost(host);
</script>

<div
  class="ads-dropdown-content"
  class:ads-dropdown-surface={host.framed}
  class:ads-dropdown-surface-dark={host.framed && theme === 'dark'}
>
  {@render children()}
</div>

<style>
  .ads-dropdown-surface {
    border-radius: var(--ads-dropdown-radius);
    background: var(--ads-menu-popup-bg);
    box-shadow: var(--ads-menu-popup-shadow);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: 1.5714285714285714;
    text-align: start;
  }

  .ads-dropdown-surface-dark {
    background: var(--ads-menu-dark-popup-bg);
    color: var(--ads-menu-dark-item-color);
  }

  /* Colors are replaced by the system colors: without a border the panel would melt into the page. */
  @media (forced-colors: active) {
    .ads-dropdown-surface {
      border: 1px solid CanvasText;
    }
  }
</style>
