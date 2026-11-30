<script lang="ts">
  // A Dropdown with a trigger of every kind and its menu in every form, for tests/Dropdown*.test.ts.
  import Dropdown from '../../src/lib/Dropdown/Dropdown.svelte';
  import type { DropdownOpenChangeInfo, DropdownProps } from '../../src/lib/Dropdown/types';
  import Menu from '../../src/lib/Menu/Menu.svelte';
  import MenuItem from '../../src/lib/Menu/MenuItem.svelte';
  import MenuSubMenu from '../../src/lib/Menu/MenuSubMenu.svelte';
  import type { MenuProps } from '../../src/lib/Menu/types';

  type Props = Omit<DropdownProps, 'children' | 'menu' | 'open' | 'popupRender'> & {
    /** The trigger. */
    kind?: 'button' | 'link' | 'span' | 'role' | 'area' | 'input' | 'disabled' | 'text' | 'nested' | 'swap';
    /** How the menu is given: the object, a snippet that writes a Menu, an object whose items are markup, or not at all. */
    form?: 'object' | 'snippet' | 'markupChildren' | 'none';
    menuProps?: MenuProps;
    /** Wraps the menu with content of its own (`popupRender`). */
    wrap?: 'extra' | 'only' | false;
    /** The open state of the parent: `bind:open`. */
    initial?: boolean;
    /** The parent refuses every change. */
    refuse?: boolean;
    /** The parent opens the panel again after a choice. */
    stay?: boolean;
    log?: string[];
    triggerAttributes?: Record<string, string>;
  };

  let {
    kind = 'button',
    form = 'object',
    menuProps = { items: [{ key: 'a', label: 'Alpha' }, { key: 'b', label: 'Beta' }] },
    wrap = false,
    initial = false,
    refuse = false,
    stay = false,
    log = [],
    triggerAttributes = {},
    onopenchange,
    ...rest
  }: Props = $props();

  // svelte-ignore state_referenced_locally
  let parentOpen = $state(initial);
  let swapped = $state(false);

  const changed = (next: boolean, info: DropdownOpenChangeInfo) => {
    log.push(`${next ? 'open' : 'close'}:${info.source}`);
    if (stay && info.source === 'menu') parentOpen = true;
    onopenchange?.(next, info);
  };
  /** The props of a written menu: its items are the markup. */
  const writtenProps = $derived.by(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { items, ...rest } = menuProps;
    return rest;
  });
  const object = $derived({
    ...menuProps,
    onclick: (info: { key: string }) => {
      log.push(`click:${info.key}`);
      menuProps.onclick?.(info as never);
    }
  });
</script>

{#snippet written()}
  <Menu {...writtenProps} onclick={(info) => log.push(`click:${info.key}`)}>
    <MenuItem key="one">One</MenuItem>
    <MenuItem key="two">Two</MenuItem>
    <MenuSubMenu key="more" label="More">
      <MenuItem key="deep">Deep</MenuItem>
    </MenuSubMenu>
  </Menu>
{/snippet}

{#snippet markupItems()}<MenuItem key="markup">Markup</MenuItem>{/snippet}

{#snippet around({ menu }: { menu: import('svelte').Snippet })}
  <div data-testid="around">
    {#if wrap !== 'only'}{@render menu()}{/if}
    <button data-testid="extra">Extra</button>
    <button data-testid="extra2">Extra two</button>
  </div>
{/snippet}

<button data-testid="before">Before</button>
<Dropdown
  {...rest}
  menu={form === 'object' ? object : form === 'snippet' ? written : form === 'markupChildren' ? { children: markupItems } : undefined}
  popupRender={wrap ? around : undefined}
  bind:open={() => parentOpen, (next) => !refuse && (parentOpen = next)}
  onopenchange={changed}
>
  {#if kind === 'button'}
    <button data-testid="trigger" {...triggerAttributes}>Actions</button>
  {:else if kind === 'link'}
    <a data-testid="trigger" href="#somewhere" {...triggerAttributes}>Actions</a>
  {:else if kind === 'span'}
    <span data-testid="trigger">Actions</span>
  {:else if kind === 'role'}
    <div data-testid="trigger" role="button" tabindex="0">Actions</div>
  {:else if kind === 'area'}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div data-testid="trigger" tabindex="0">Right click here</div>
  {:else if kind === 'input'}
    <input data-testid="trigger" aria-label="Field" />
  {:else if kind === 'disabled'}
    <button data-testid="trigger" disabled>Actions</button>
  {:else if kind === 'text'}
    Only text
  {:else if kind === 'nested'}
    <span data-testid="trigger"><b>icon</b><button data-testid="inner">Actions</button></span>
  {:else if kind === 'swap'}
    {#if swapped}
      <button data-testid="second">Second</button>
    {:else}
      <button data-testid="trigger">First</button>
    {/if}
  {/if}
</Dropdown>
<button data-testid="after">After</button>

<output data-testid="parent-open">{parentOpen}</output>
<button data-testid="parent-toggle" onclick={() => (parentOpen = !parentOpen)}>Parent toggles</button>
<button data-testid="swap" onclick={() => (swapped = !swapped)}>Swap</button>
