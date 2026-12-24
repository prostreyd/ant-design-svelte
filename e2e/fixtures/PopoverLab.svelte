<script lang="ts">
  import { onMount } from 'svelte';
  import { Button, Popover, Select, Tooltip, type PopoverPlacement, type PopoverTrigger } from '$lib';

  // The lab of the Popover (specs/popover.md). `window.__popoverLab.set(patch)` changes the state of the page.
  let state = $state({
    open: false,
    placement: 'top' as PopoverPlacement,
    arrow: true as boolean | { pointAtCenter: boolean },
    title: 'Title' as string | undefined,
    color: undefined as string | undefined,
    trigger: ['hover', 'focus'] as PopoverTrigger[],
    rtl: false,
    wide: false
  });
  let clickOpen = $state(false);
  let closed = $state(0);

  onMount(() => {
    (window as unknown as { __popoverLab: unknown }).__popoverLab = {
      set(patch: Partial<typeof state>) {
        Object.assign(state, patch);
      }
    };
  });
</script>

{#snippet links()}
  <p style="margin: 0 0 8px">Content of the card.</p>
  <a href="#popover" data-testid="first">First link</a>
  <Button size="small" data-testid="last" onclick={() => (clickOpen = false)}>Close</Button>
{/snippet}

{#snippet wideText()}
  <div style="width: 600px">A very wide content block that is wider than a narrow phone can show at once.</div>
{/snippet}

{#snippet withAutofocus()}
  <a href="#popover">Link</a> <input data-testid="auto" aria-label="Search" autofocus />
{/snippet}

{#snippet withSelect()}
  <Select options={['Apple', 'Pear']} aria-label="Fruit" data-testid="fruit" style="width: 160px" />
{/snippet}

<main dir={state.rtl ? 'rtl' : 'ltr'} style="padding: 160px 120px 60px; display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap">
  <Button data-testid="before">Before</Button>
  <Popover
    bind:open={state.open}
    title={state.title}
    content={state.wide ? wideText : links}
    placement={state.placement}
    arrow={state.arrow}
    color={state.color}
    trigger={state.trigger}
  >
    <Button data-testid="main">Short</Button>
  </Popover>
  <Button data-testid="neighbor">Neighbor</Button>

  <Popover title="Click card" content={links} trigger="click" bind:open={clickOpen} onopenchange={(next) => !next && closed++}>
    <Button data-testid="click">Click me</Button>
  </Popover>
  <Button data-testid="after-click">After click</Button>

  <Popover title="Text only" content="Nothing to operate here." trigger="click">
    <Button data-testid="text-click">Text card</Button>
  </Popover>

  <Popover title="Pick" content={withSelect} trigger="click">
    <Button data-testid="select-click">With a select</Button>
  </Popover>

  <Tooltip title="Tip on the same button">
    <Popover title="Under a tooltip" content="Both find the button." trigger="click">
      <Button data-testid="stacked">Stacked</Button>
    </Popover>
  </Tooltip>

  <!-- As narrow as the stand on a phone: a field is wider in some fonts, and the page would scroll sideways. -->
  <input data-testid="typing" aria-label="Another field" style="box-sizing: border-box; width: 80px" />
  <Popover title="Filter" content={withAutofocus} trigger={['hover', 'click']}>
    <Button data-testid="auto-hover">Filter</Button>
  </Popover>
  <Popover title="Filter" content={withAutofocus} trigger="click">
    <Button data-testid="auto-click">Filter by a click</Button>
  </Popover>

  <span data-testid="closed">{closed}</span>
</main>
