<script lang="ts">
  // One component of the library, alone, inside a ConfigProvider, inside a Form, or inside a SpaceCompact, so that a test
  // compares what a provider gives with what the component's own prop gives (specs/config-provider.md, C1, C7, C8).
  import type { Component } from 'svelte';
  import ConfigProvider from '../../src/lib/ConfigProvider/ConfigProvider.svelte';
  import Form from '../../src/lib/Form/Form.svelte';
  import SpaceCompact from '../../src/lib/Space/SpaceCompact.svelte';

  let {
    component,
    props = {},
    outer = undefined,
    config = undefined,
    form = undefined,
    compact = undefined
  }: {
    component: Component<Record<string, unknown>>;
    props?: Record<string, unknown>;
    outer?: Record<string, unknown>;
    config?: Record<string, unknown>;
    form?: Record<string, unknown>;
    compact?: Record<string, unknown>;
  } = $props();

  const Shown = $derived(component);
</script>

{#snippet bare()}
  <Shown {...props} />
{/snippet}

{#snippet inCompact()}
  {#if compact}
    <SpaceCompact {...compact}>{@render bare()}</SpaceCompact>
  {:else}
    {@render bare()}
  {/if}
{/snippet}

{#snippet inForm()}
  {#if form}
    <Form {...form}>{@render inCompact()}</Form>
  {:else}
    {@render inCompact()}
  {/if}
{/snippet}

{#snippet inProvider()}
  {#if config}
    <ConfigProvider {...config}>{@render inForm()}</ConfigProvider>
  {:else}
    {@render inForm()}
  {/if}
{/snippet}

<div data-testid="host">
  {#if outer}
    <ConfigProvider {...outer}>{@render inProvider()}</ConfigProvider>
  {:else}
    {@render inProvider()}
  {/if}
</div>
