<script lang="ts">
  /** The lab of the virtual list (specs/vlist.md), at `/#vlist`. */
  import VirtualList from '$lib/internal/vlist/VirtualList.svelte';

  interface Row {
    id: string;
    lines: number;
  }

  /** Every fifth row is three lines high, so the estimate is wrong for it. */
  const make = (count: number, prefix = 'row'): Row[] =>
    Array.from({ length: count }, (_, index) => ({ id: `${prefix} ${index}`, lines: index % 5 === 0 ? 3 : 1 }));

  let rows = $state.raw(make(10_000));
  let focused: string | undefined = $state();
  let list: VirtualList<Row> | undefined = $state();
  let virtual = $state(true);

  const grow = (id: string) => (rows = rows.map((row) => (row.id === id ? { ...row, lines: row.lines + 3 } : row)));
  let grown = $state('row 0');

  const wide = make(200, 'wide');
</script>

<div class="controls">
  <button data-testid="to-top" onclick={() => list!.scrollTo({ index: 5000, align: 'top' })}>row 5000 to the top</button>
  <button data-testid="to-bottom" onclick={() => list!.scrollTo({ key: 'row 7000', align: 'bottom' })}>row 7000 to the bottom</button>
  <button data-testid="to-near" onclick={() => list!.scrollTo({ key: 'row 3000' })}>show row 3000</button>
  <button data-testid="to-last" onclick={() => list!.scrollTo({ index: rows.length - 1 })}>the last row</button>
  <button data-testid="prepend" onclick={() => (rows = [...make(50, `new ${rows.length}`), ...rows])}>50 rows above</button>
  <input data-testid="grown" aria-label="Row to grow" bind:value={grown} />
  <button data-testid="grow" onclick={() => grow(grown)}>grow it</button>
</div>

<div data-testid="main" class="box">
  <VirtualList bind:this={list} items={rows} getKey={(row) => row.id} height={240} itemHeight={24} keep={focused ? [focused] : []}>
    {#snippet row(item)}
      <button class="row" style:height="{item.lines * 24}px" data-id={item.id} onfocus={() => (focused = item.id)}>{item.id}</button>
    {/snippet}
  </VirtualList>
</div>

<div data-testid="short" class="box">
  <VirtualList items={make(3, 'short')} getKey={(row) => row.id} height={240} itemHeight={24}>
    {#snippet row(item)}<div class="row" style="height: 24px">{item.id}</div>{/snippet}
  </VirtualList>
</div>

<div data-testid="wide" class="box">
  <VirtualList items={wide} getKey={(row) => row.id} height={120} itemHeight={24}>
    {#snippet row(item, index)}
      <div class="row nowrap">{index === 2 ? `${item.id} ${'a long title that does not wrap '.repeat(4)}` : item.id}</div>
    {/snippet}
  </VirtualList>
</div>

<button data-testid="toggle" onclick={() => (virtual = !virtual)}>virtual: {virtual}</button>
<div data-testid="switchable" class="box">
  <VirtualList items={make(200, 'all')} getKey={(row) => row.id} height={120} itemHeight={24} {virtual}>
    {#snippet row(item)}<div class="row" style="height: 24px">{item.id}</div>{/snippet}
  </VirtualList>
</div>

<div style="height: 1200px"></div>

<style>
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px;
  }

  .box {
    width: 280px;
    margin: 8px;
    border: 1px solid #d9d9d9;
  }

  .row {
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-height: 24px;
    margin: 0;
    padding: 0 8px;
    border: 0;
    background: #fff;
    color: #000;
    font: 14px/24px var(--ads-font-family);
    text-align: start;
  }

  .nowrap {
    white-space: nowrap;
  }
</style>
