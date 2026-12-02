<script lang="ts">
  import type { Snippet } from 'svelte';
  import Drawer from '../../src/lib/Drawer/Drawer.svelte';
  import type { DrawerProps } from '../../src/lib/Drawer/types.js';

  /**
   * A Drawer with the things a test needs around it: a button that opened it (focus goes back to it), a field in the body, the bound
   * value, the snippets that a test cannot write in a script (a title, an extra, a footer, `drawerRender`, a close icon), and a nested Drawer.
   */
  let {
    open = $bindable(true),
    title,
    extra,
    footer,
    titleAs,
    extraAs,
    footerAs,
    renderAs = false,
    closeIconAs = false,
    bare = false,
    nested = false,
    nestedOpen = false,
    nestedProps = {},
    closeRightAway = false,
    ...rest
  }: DrawerProps & {
    titleAs?: 'snippet';
    extraAs?: 'snippet';
    footerAs?: 'snippet';
    renderAs?: boolean;
    closeIconAs?: boolean;
    bare?: boolean;
    nested?: boolean;
    nestedOpen?: boolean;
    nestedProps?: DrawerProps;
    closeRightAway?: boolean;
  } = $props();

  let innerOpen = $derived(nestedOpen);

  // A parent that closes the Drawer in the same flush that opened it, before the layer is in the page.
  $effect(() => {
    if (closeRightAway && open) open = false;
  });
</script>

{#snippet titleSnippet()}<em data-testid="title-snippet">Rich title</em>{/snippet}
{#snippet extraSnippet()}<button type="button" data-testid="extra-button">More</button>{/snippet}
{#snippet footerSnippet()}<span data-testid="footer-snippet">Rich footer</span>{/snippet}
{#snippet closeIconSnippet()}<i data-testid="custom-close">x</i>{/snippet}
{#snippet wrapper(content: Snippet)}<div data-testid="wrapped">{@render content()}</div>{/snippet}

<button type="button" data-testid="opener" onclick={() => (open = true)}>Open</button>
<output data-testid="open-state">{open}</output>
<main data-testid="page"><button type="button" data-testid="page-button">Page</button></main>
<Drawer
  bind:open
  title={titleAs === 'snippet' ? titleSnippet : title}
  extra={extraAs === 'snippet' ? extraSnippet : extra}
  footer={footerAs === 'snippet' ? footerSnippet : footer}
  drawerRender={renderAs ? wrapper : undefined}
  closeIcon={closeIconAs ? closeIconSnippet : undefined}
  {...rest}
>
  {#if !bare}<p data-testid="body">Body <input data-testid="field" aria-label="Field" /></p>{/if}
  {#if nested}
    <button type="button" data-testid="nested-opener" onclick={() => (innerOpen = true)}>Open nested</button>
    <Drawer bind:open={innerOpen} title="Nested" {...nestedProps}>
      <p data-testid="nested-body">Nested body</p>
    </Drawer>
  {/if}
</Drawer>
