<script lang="ts">
  import Pagination from '../../src/lib/Pagination/Pagination.svelte';
  import type { PaginationItemInfo, PaginationProps } from '../../src/lib/Pagination/types.js';
  import SpaceCompact from '../../src/lib/Space/SpaceCompact.svelte';

  /**
   * A Pagination with what a test needs around it: the bound page and size written out, the snippets that a test cannot write in a script
   * (the total, the items as buttons or as links, the content of the go button), a form around it and a compact block.
   */
  let {
    current = $bindable(1),
    pageSize = $bindable(10),
    totalAs = false,
    itemAs = undefined,
    goAs = false,
    compact = false,
    onsubmit = undefined,
    showQuickJumper = false,
    ...rest
  }: PaginationProps & {
    totalAs?: boolean;
    itemAs?: 'button' | 'bare' | 'link' | 'zero';
    goAs?: boolean;
    compact?: boolean;
    onsubmit?: (event: SubmitEvent) => void;
  } = $props();

  const item = $derived(itemAs === 'link' ? linkItem : itemAs === 'button' ? buttonItem : itemAs === 'bare' ? bareItem : itemAs === 'zero' ? zeroItem : undefined);
</script>

{#snippet totalText(total: number, range: [number, number])}
  <b data-testid="total">{range[0]}-{range[1]} of {total}</b>
{/snippet}

{#snippet linkItem(info: PaginationItemInfo)}
  <a {...info.attributes} href="#page-{info.page}" data-type={info.type} data-active={info.active} data-disabled={info.disabled}>
    {@render info.content()}
  </a>
{/snippet}

{#snippet buttonItem(info: PaginationItemInfo)}
  <button {...info.attributes} type="button" data-type={info.type} data-page={info.page}>
    {#if info.type === 'prev'}Back{:else}{@render info.content()}{/if}
  </button>
{/snippet}

<!-- A button written without a type: it must not submit a form around it. -->
{#snippet bareItem(info: PaginationItemInfo)}
  <button {...info.attributes} data-type={info.type}>{@render info.content()}</button>
{/snippet}

{#snippet zeroItem(info: PaginationItemInfo)}
  <button {...info.attributes} type="button">{info.type === 'page' ? 0 : info.type}</button>
{/snippet}

{#snippet jumpText()}
  <em data-testid="go">Jump</em>
{/snippet}

{#snippet pagination()}
  <Pagination
    bind:current
    bind:pageSize
    showTotal={totalAs ? totalText : undefined}
    itemRender={item}
    showQuickJumper={goAs ? { goButton: jumpText } : showQuickJumper}
    {...rest}
  />
{/snippet}

<form {onsubmit}>
  {#if compact}
    <SpaceCompact size="large">{@render pagination()}</SpaceCompact>
  {:else}
    {@render pagination()}
  {/if}
</form>
<output data-testid="state">{current}/{pageSize}</output>
<button type="button" data-testid="outside">outside</button>
