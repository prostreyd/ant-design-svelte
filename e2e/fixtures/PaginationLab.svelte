<script lang="ts">
  import { onMount } from 'svelte';
  import { Pagination, type PaginationItemInfo, type PaginationProps } from '$lib';

  // The lab of the Pagination (specs/pagination.md). `window.__paginationLab` gives the tests the props (`set`) and a log of what the
  // callbacks said; the items can be links (`links`) or a total can be drawn (`total` of the lab, not of the component: `showTotalText`).
  let props = $state<PaginationProps>({ total: 500 });
  let current = $state(1);
  let pageSize = $state(10);
  let links = $state(false);
  let showTotalText = $state(false);
  let words = $state(false);
  let rtl = $state(false);
  let log = $state<string[]>([]);
  let submits = $state(0);

  onMount(() => {
    (window as unknown as { __paginationLab: unknown }).__paginationLab = {
      set(patch: Record<string, unknown>) {
        const { current: nextCurrent, pageSize: nextSize, links: nextLinks, showTotalText: nextTotal, rtl: nextRtl, words: nextWords, ...rest } = patch;
        if (nextCurrent !== undefined) current = nextCurrent as number;
        if (nextSize !== undefined) pageSize = nextSize as number;
        if (nextLinks !== undefined) links = nextLinks as boolean;
        if (nextTotal !== undefined) showTotalText = nextTotal as boolean;
        if (nextRtl !== undefined) rtl = nextRtl as boolean;
        if (nextWords !== undefined) words = nextWords as boolean;
        props = { ...props, ...(rest as PaginationProps) };
      },
      log: () => [...log],
      clear: () => (log = []),
      submits: () => submits
    };
  });
</script>

{#snippet total(count: number, range: [number, number])}
  {range[0]}-{range[1]} of <b>{count}</b> items
{/snippet}

<!-- Words and markup of one's own inside a control. -->
{#snippet worded(item: PaginationItemInfo)}
  <button {...item.attributes} type="button">
    {#if item.type === 'prev'}Previous{:else if item.type === 'next'}Go <b>on</b>{:else}{@render item.content()}{/if}
  </button>
{/snippet}

{#snippet link(item: PaginationItemInfo)}
  <a {...item.attributes} href="#page-{item.page}">{@render item.content()}</a>
{/snippet}

<main dir={rtl ? 'rtl' : 'ltr'} style="padding: 24px; font-family: var(--ads-font-family)">
  <h1>Pagination lab</h1>
  <button type="button" data-testid="before">Before</button>
  <form
    onsubmit={(event) => {
      event.preventDefault();
      submits++;
    }}
    style="margin-block: 16px"
  >
    <div data-testid="box">
      <Pagination
        {...props}
        bind:current
        bind:pageSize
        itemRender={links ? link : words ? worded : undefined}
        showTotal={showTotalText ? total : undefined}
        onchange={(page, size, info) => (log = [...log, `change ${page} ${size}${info ? ` ${info.recommendPage}` : ''}`])}
        onshowsizechange={(page, size) => (log = [...log, `size ${page} ${size}`])}
      />
    </div>
  </form>
  <button type="button" data-testid="after">After</button>
  <p data-testid="state">{current}/{pageSize}</p>
</main>
