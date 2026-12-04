<script lang="ts">
  import { flushSync, type ComponentProps } from 'svelte';
  import { Button, Empty, Select } from '$lib';

  // The lab of the Empty (specs/empty.md): the test hands over the props, what the footer holds, whether the picture is a
  // snippet, and the width and direction of the host. `before` and `after` are neighbors whose position must not move.
  type Lab = {
    props: ComponentProps<typeof Empty>;
    footer?: 'button' | 'nothing';
    custom?: boolean;
    width?: number;
    dir?: 'ltr' | 'rtl';
    /** Without the Select below, for a test that reads the whole page. */
    bare?: boolean;
  };

  let lab = $state<Lab>({ props: {} });

  const api = {
    set(next: Lab) {
      lab = next;
      flushSync();
    }
  };
  (window as unknown as { __emptyLab: typeof api }).__emptyLab = api;
  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

{#snippet actions()}<Button type="primary">Create</Button>{/snippet}
{#snippet nothing()}{#if lab.footer !== 'nothing'}<span>never</span>{/if}{/snippet}
{#snippet star()}<span data-testid="custom">★</span>{/snippet}

<div data-testid="host" class="host" dir={lab.dir} style:width={lab.width ? `${lab.width}px` : undefined}>
  <p data-testid="before">Before</p>
  <Empty
    data-testid="empty"
    {...lab.props}
    image={lab.custom ? star : lab.props.image}
    children={lab.footer === 'button' ? actions : lab.footer === 'nothing' ? nothing : undefined}
  />
  <p data-testid="after">After</p>
</div>

{#if !lab.bare}
  <div class="selects">
    <Select aria-label="Nothing to choose" data-testid="select" options={[]} style="width: 220px" />
  </div>
{/if}

<style>
  .host {
    width: 400px;
  }

  .selects {
    margin-top: 24px;
  }
</style>
