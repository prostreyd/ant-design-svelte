<script lang="ts">
  import { flushSync, type ComponentProps } from 'svelte';
  import { Divider } from '$lib';

  // The lab of the Divider (specs/divider.md): the test hands over the props, the title as text, the width and direction
  // of the host, and the place the divider stands in: a block of its own, an item of a flex row, a line of a paragraph, an
  // item of a grid that starts its items, of a flex column that centers them, or of a row of actions (a flex row with the
  // default alignment). `emptyTitle` gives a title snippet that draws nothing.
  type Lab = {
    props: ComponentProps<typeof Divider>;
    title?: string;
    emptyTitle?: boolean;
    width?: number;
    dir?: 'ltr' | 'rtl';
    place?: 'block' | 'flex' | 'paragraph' | 'grid' | 'column' | 'toolbar';
  };

  let lab = $state<Lab>({ props: {} });
  const children = $derived(lab.emptyTitle ? nothing : lab.title === undefined ? undefined : title);

  const api = {
    set(next: Lab) {
      lab = next;
      flushSync();
    }
  };
  (window as unknown as { __dividerLab: typeof api }).__dividerLab = api;
  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

{#snippet title()}{lab.title}{/snippet}
{#snippet nothing()}{#if lab.title === 'never'}never{/if}{/snippet}

<div data-testid="host" class="host" dir={lab.dir} style:width={lab.width ? `${lab.width}px` : undefined}>
  {#if lab.place === 'paragraph'}
    <p data-testid="paragraph">
      <a href="#edit">Edit</a><Divider data-testid="divider" {...lab.props} /><a href="#delete">Delete</a>
    </p>
  {:else if lab.place === 'grid' || lab.place === 'column'}
    <div class={lab.place}>
      <span>Before</span>
      <Divider data-testid="divider" {...lab.props} {children} />
      <span>After</span>
    </div>
  {:else if lab.place === 'toolbar'}
    <div class="toolbar" data-testid="toolbar">
      <a href="#edit">Edit</a>
      <Divider data-testid="divider" {...lab.props} />
      <a href="#delete">Delete</a>
    </div>
  {:else if lab.place === 'flex'}
    <div class="row">
      <span>Before</span>
      <Divider data-testid="divider" {...lab.props} {children} />
      <span>After</span>
    </div>
  {:else}
    <p data-testid="before">Before</p>
    <Divider data-testid="divider" {...lab.props} {children} />
    <p data-testid="after">After</p>
  {/if}
</div>

<style>
  .host {
    width: 400px;
    font-size: 14px;
  }

  .host p {
    margin: 0;
  }

  .grid {
    display: grid;
    justify-items: start;
  }

  .column {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  /* A row of actions as an application writes it: a flex row, items stretched (the default). */
  .toolbar {
    display: flex;
    line-height: 32px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
</style>
