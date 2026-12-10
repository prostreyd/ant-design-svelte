<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import Popover from '$lib/Popover/Popover.svelte';
  import Tooltip from '$lib/Tooltip/Tooltip.svelte';

  interface Props extends Omit<ComponentProps<typeof Popover>, 'children' | 'anchor' | 'content'> {
    /** What the trigger is and what the card holds. */
    mode?: 'button' | 'checkbox' | 'span' | 'text' | 'anchor' | 'snippet' | 'veto' | 'stacked' | 'swap' | 'anchored-trigger' | 'span-anchor';
    /** What the content is: links and a button, text only, a field with `autofocus`, or a value given as is. */
    body?: 'controls' | 'text' | 'autofocus' | 'given';
    content?: ComponentProps<typeof Popover>['content'];
    /** Attributes written by the consumer's own markup on the trigger. */
    expanded?: 'true' | 'false';
  }

  let { open = $bindable(false), mode = 'button', body = 'controls', content, expanded, ...rest }: Props = $props();
  let anchorElement = $state<HTMLElement | null>(null);
  let labelElement = $state<HTMLElement | null>(null);
  let swapped = $state(false);
</script>

<button type="button" data-testid="before">Before</button>
<button type="button" data-testid="toggle" onclick={() => (open = !open)}>Toggle</button>
<button type="button" data-testid="swap" onclick={() => (swapped = true)}>Swap</button>
<span data-testid="parent-open">{String(open)}</span>
<button type="button" data-testid="outside" bind:this={anchorElement}>Outside</button>

{#snippet controls()}
  <a href="#one" data-testid="first">One</a>
  <button type="button" data-testid="last" onclick={() => (open = false)}>Close</button>
{/snippet}
{#snippet field()}
  <a href="#one" data-testid="first">One</a>
  <!-- svelte-ignore a11y_autofocus -->
  <input data-testid="field" aria-label="Field" autofocus />
{/snippet}
{#snippet richTitle()}<strong data-testid="rich">Rich</strong> title{/snippet}

{#snippet popover()}
  {@const given = body === 'given' ? content : body === 'text' ? 'Just text' : body === 'autofocus' ? field : controls}
  {#if mode === 'veto'}
    <Popover bind:open={() => open, () => {}} content={given} {...rest}>
      <button type="button" data-testid="trigger">Trigger</button>
    </Popover>
  {:else if mode === 'anchor'}
    <Popover bind:open content={given} anchor={anchorElement} {...rest} />
  {:else if mode === 'anchored-trigger'}
    <Popover bind:open content={given} anchor={anchorElement} {...rest}>
      <button type="button" data-testid="trigger">Trigger</button>
    </Popover>
  {:else if mode === 'span-anchor'}
    <span data-testid="label" bind:this={labelElement}>Label</span>
    <Popover bind:open content={given} anchor={labelElement} {...rest}>
      <button type="button" data-testid="trigger">Trigger</button>
    </Popover>
  {:else if mode === 'text'}
    <Popover bind:open content={given} {...rest}>Just text</Popover>
  {:else if mode === 'checkbox'}
    <Popover bind:open content={given} {...rest}>
      <label data-testid="trigger"><input type="checkbox" data-testid="box" /> Agree</label>
    </Popover>
  {:else if mode === 'span'}
    <Popover bind:open content={given} {...rest}>
      <span data-testid="trigger">Not focusable</span>
    </Popover>
  {:else if mode === 'snippet'}
    <Popover bind:open content={given} {...rest} title={richTitle}>
      <button type="button" data-testid="trigger">Trigger</button>
    </Popover>
  {:else if mode === 'stacked'}
    <Tooltip title="Tip" open>
      <Popover bind:open content={given} {...rest}>
        <button type="button" data-testid="trigger">Trigger</button>
      </Popover>
    </Tooltip>
  {:else}
    <Popover bind:open content={given} {...rest}>
      {#if swapped}
        <a href="#x" data-testid="trigger2">Second</a>
      {:else}
        <button type="button" data-testid="trigger" aria-expanded={expanded}>Trigger</button>
      {/if}
    </Popover>
  {/if}
{/snippet}

{@render popover()}
<button type="button" data-testid="after">After</button>
