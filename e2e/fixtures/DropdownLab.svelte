<script lang="ts">
  import { onMount } from 'svelte';
  import {
    Button,
    Dropdown,
    Menu,
    MenuItem,
    MenuSubMenu,
    Modal,
    type DropdownPlacement,
    type DropdownTrigger,
    type MenuItems
  } from '$lib';

  // The lab of the Dropdown (specs/dropdown.md). `window.__dropdownLab.set(patch)` changes the state of the page.
  let state = $state({
    trigger: ['click'] as DropdownTrigger[],
    placement: 'bottomLeft' as DropdownPlacement,
    arrow: false,
    disabled: false,
    /** Where the main trigger stands, from the top left of the page. */
    left: 100,
    top: 100,
    width: 0,
    rtl: false,
    dark: false,
    menuDark: false,
    many: 0,
    long: false,
    selectable: false,
    multiple: false,
    wrap: false,
    destroyOnHidden: false,
    /** Without the button after the trigger, so that the trigger can stand at the right edge of the window. */
    alone: false,
    /** The space above the page content, so that the page can scroll. */
    tall: false,
    /** Areas with a context menu in a box that scrolls and in a fixed element. */
    areas: false
  });
  let log = $state<string[]>([]);
  let modalOpen = $state(false);
  let insideOpen = $state(false);

  const items = $derived<MenuItems>([
    { key: 'edit', label: state.long ? 'Edit this very long entry that does not fit into any narrow window at all, ever' : 'Edit', icon: '✎', extra: '⌘E' },
    { key: 'copy', label: 'Copy', icon: '⧉' },
    { key: 'off', label: 'Unavailable', disabled: true },
    {
      key: 'share',
      label: 'Share',
      children: [
        { key: 'mail', label: 'By mail' },
        { key: 'link', label: 'As a link' }
      ]
    },
    { type: 'group', label: 'Account', children: [{ key: 'profile', label: 'Profile' }] },
    { type: 'divider' },
    { key: 'docs', label: 'Documentation', href: '#dropdown-docs' },
    { key: 'delete', label: 'Delete', danger: true },
    { key: 'modal', label: 'Open a dialog' },
    ...Array.from({ length: state.many }, (_, n) => ({ key: `x${n}`, label: `Entry ${n + 1}` }))
  ]);

  const onclick = (info: { key: string }) => {
    log.push(`click:${info.key}`);
    if (info.key === 'modal') modalOpen = true;
  };

  $effect(() => {
    document.documentElement.dir = state.rtl ? 'rtl' : 'ltr';
    if (state.dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    document.body.style.margin = '0';
    document.body.style.background = 'var(--ads-color-bg-container)';
  });

  onMount(() => {
    (window as unknown as { __dropdownLab: unknown }).__dropdownLab = {
      set(patch: Partial<typeof state>) {
        Object.assign(state, patch);
      }
    };
  });
</script>

{#snippet around({ menu }: { menu: import('svelte').Snippet })}
  <div data-testid="around">
    {@render menu()}
    <div style="padding: 8px"><button data-testid="extra">Extra action</button></div>
  </div>
{/snippet}

<div style="min-height: {state.tall ? 2400 : 720}px; position: relative; font-family: var(--ads-font-family)">
  <div style="position: absolute; left: {state.left}px; top: {state.top}px; display: flex; gap: 12px; align-items: start">
    <Dropdown
      menu={{ items, onclick, selectable: state.selectable, multiple: state.multiple, theme: state.menuDark ? 'dark' : 'light' }}
      trigger={state.trigger}
      placement={state.placement}
      arrow={state.arrow}
      disabled={state.disabled}
      destroyOnHidden={state.destroyOnHidden}
      popupRender={state.wrap ? around : undefined}
      onopenchange={(open, info) => log.push(`${open ? 'open' : 'close'}:${info.source}`)}
    >
      <button id="main" style={state.width ? `width: ${state.width}px` : ''}>Actions</button>
    </Dropdown>
    {#if !state.alone}<button id="next">Next</button>{/if}
  </div>

  <div style="position: absolute; left: 600px; top: 100px">
    <Dropdown menu={{ 'aria-label': 'Row actions', items, onclick }} trigger="contextMenu">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div id="area" tabindex="0" style="width: 260px; height: 160px; border: 1px dashed gray">Right click here</div>
    </Dropdown>
  </div>

  <div style="position: absolute; left: 100px; top: 420px; display: flex; gap: 12px">
    <button id="before-written">Before</button>
    <Dropdown>
      <Button id="written">Written</Button>
      {#snippet menu()}
        <Menu {onclick}>
          <MenuItem key="one">One</MenuItem>
          <MenuSubMenu key="more" label="More">
            <MenuItem key="deep">Deep one</MenuItem>
            <MenuItem key="deeper">Deep two</MenuItem>
          </MenuSubMenu>
          <MenuItem key="two">Two</MenuItem>
        </Menu>
      {/snippet}
    </Dropdown>
    <Button id="in-modal" onclick={() => (insideOpen = true)}>Dialog with a menu</Button>
  </div>

  {#if state.areas}
    <div id="box" style="position: absolute; left: 100px; top: 480px; width: 300px; height: 200px; overflow: auto">
      <div style="height: 900px; padding-top: 60px">
        <Dropdown menu={{ 'aria-label': 'Box actions', items, onclick }} trigger="contextMenu">
          <div id="in-box" style="height: 120px; border: 1px dashed gray">In a box that scrolls</div>
        </Dropdown>
      </div>
    </div>
    <Dropdown menu={{ 'aria-label': 'Fixed actions', items, onclick }} trigger="contextMenu">
      <div id="fixed" style="position: fixed; left: 420px; top: 20px; width: 160px; height: 60px; border: 1px dashed gray">Fixed</div>
    </Dropdown>
  {/if}

  <Modal bind:open={modalOpen} title="Opened from a menu">
    <p>Content</p>
  </Modal>
  <Modal bind:open={insideOpen} title="A dialog with a menu">
    <Dropdown menu={{ items: [{ key: 'inside', label: 'Inside the dialog' }], onclick }} trigger="click">
      <Button id="inside">Menu</Button>
    </Dropdown>
  </Modal>

  <output id="log" style="position: fixed; right: 8px; bottom: 8px; font-size: 12px">{log.join(' ')}</output>
</div>
