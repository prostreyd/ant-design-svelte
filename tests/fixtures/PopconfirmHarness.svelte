<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import Popconfirm from '$lib/Popconfirm/Popconfirm.svelte';
  import Popover from '$lib/Popover/Popover.svelte';

  interface Props extends Omit<ComponentProps<typeof Popconfirm>, 'children' | 'icon' | 'title' | 'description'> {
    title?: ComponentProps<typeof Popconfirm>['title'];
    description?: ComponentProps<typeof Popconfirm>['description'];
    /** `default` leaves `icon` out, `none` passes `null`, `custom` a snippet. */
    iconMode?: 'default' | 'none' | 'custom';
    /** Snippets for title, description and button texts instead of the given values. */
    snippets?: boolean;
    /** A Popover inside the description: it must stay a plain dialog. */
    nested?: boolean;
  }

  let {
    open = $bindable(false),
    iconMode = 'default',
    snippets = false,
    nested = false,
    title = 'Delete the row?',
    description,
    ...rest
  }: Props = $props();
</script>

{#snippet customIcon()}<b data-testid="custom-icon">!</b>{/snippet}
{#snippet richTitle()}<strong data-testid="rich-title">Rich</strong> question{/snippet}
{#snippet richDescription()}<em data-testid="rich-description">Rich</em> text{/snippet}
{#snippet richOk()}<span data-testid="rich-ok">Yes</span>{/snippet}
{#snippet richCancel()}<span data-testid="rich-cancel">No</span>{/snippet}
{#snippet nestedDescription()}
  <Popover title="Inner" content="Inner content" open>
    <button type="button" data-testid="inner-trigger">Inner</button>
  </Popover>
{/snippet}

<button type="button" data-testid="before">Before</button>
<button type="button" data-testid="toggle" onclick={() => (open = !open)}>Toggle</button>
<span data-testid="parent-open">{String(open)}</span>

{#if iconMode === 'none'}
  <Popconfirm bind:open icon={null} {title} {description} {...rest}>
    <button type="button" data-testid="trigger">Delete</button>
  </Popconfirm>
{:else if iconMode === 'custom'}
  <Popconfirm bind:open icon={customIcon} {title} {description} {...rest}>
    <button type="button" data-testid="trigger">Delete</button>
  </Popconfirm>
{:else if snippets}
  <Popconfirm bind:open title={richTitle} description={richDescription} okText={richOk} cancelText={richCancel} {...rest}>
    <button type="button" data-testid="trigger">Delete</button>
  </Popconfirm>
{:else if nested}
  <Popconfirm bind:open {title} description={nestedDescription} {...rest}>
    <button type="button" data-testid="trigger">Delete</button>
  </Popconfirm>
{:else}
  <Popconfirm bind:open {title} {description} {...rest}>
    <button type="button" data-testid="trigger">Delete</button>
  </Popconfirm>
{/if}
<button type="button" data-testid="after">After</button>
