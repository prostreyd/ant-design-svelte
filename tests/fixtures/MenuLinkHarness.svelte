<script lang="ts">
  // A Menu with a link written as markup, or the items given, and buttons that call its `focus()`.
  import Menu from '../../src/lib/Menu/Menu.svelte';
  import MenuItem from '../../src/lib/Menu/MenuItem.svelte';
  import type { MenuProps } from '../../src/lib/Menu/types';

  let { items, selectedKeys = [] }: Pick<MenuProps, 'items' | 'selectedKeys'> = $props();
  let menu: Menu | undefined = $state();
</script>

<button data-testid="focus" onclick={() => menu?.focus()}>focus</button>
<button data-testid="focus-first" onclick={() => menu?.focus({ item: 'first' })}>first</button>
<button data-testid="focus-last" onclick={() => menu?.focus({ item: 'last' })}>last</button>
<button data-testid="focus-quiet" onclick={() => menu?.focus({ item: 'first', preventScroll: true })}>quiet</button>

{#if items}
  <Menu bind:this={menu} {items} {selectedKeys} />
{:else}
  <Menu bind:this={menu} {selectedKeys}>
    <MenuItem key="docs" href="#docs" target="_blank" rel="help">Docs</MenuItem>
  </Menu>
{/if}
