<script lang="ts">
  /**
   * A cell of the summary (React `Table.Summary.Cell`). `index` is the column it starts at, counted among the columns that
   * are drawn (the selection and expand columns included): a fixed column keeps its place while the table scrolls.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLTdAttributes } from 'svelte/elements';
  import { classList, styleText } from '../internal/semantic.js';
  import { getSummaryPart, getSummaryTable } from './context.js';
  import type { TableAlign } from './types.js';

  let {
    index = 0,
    colSpan = 1,
    rowSpan = undefined,
    align = undefined,
    children,
    class: customClass = undefined,
    style = undefined,
    ...rest
  }: Omit<HTMLTdAttributes, 'children' | 'colspan' | 'rowspan' | 'align'> & {
    index?: number;
    colSpan?: number;
    rowSpan?: number;
    align?: TableAlign;
    children?: Snippet;
    class?: string;
    style?: string;
  } = $props();

  const table = getSummaryTable();
  const part = getSummaryPart();
  let cell: HTMLTableCellElement | undefined = $state();
  /** The rows of a fixed summary stack: the px between this cell and its edge. A cell over several rows ends in the last one. */
  const inset = $derived.by(() => {
    const row = cell?.parentElement;
    if (!table || !part?.fixed || !row) return undefined;
    const rows = [...row.parentElement!.children];
    const last = rows[Math.min(rows.length, rows.indexOf(row) + (rowSpan ?? 1)) - 1];
    return table.inset(part.fixed === 'bottom' ? last : row);
  });
  const layout = $derived(table?.cell(index, colSpan) ?? { class: undefined, style: undefined });
</script>

<td
  bind:this={cell}
  {...rest}
  colspan={colSpan !== 1 ? colSpan : undefined}
  rowspan={rowSpan}
  class={classList(
    'ads-table-cell',
    layout.class,
    part?.fixed && `ads-table-summary-fixed-${part.fixed}`,
    align && `ads-table-cell-align-${align}`,
    customClass
  )}
  style={styleText(layout.style, inset ? `--_summary-inset: ${inset}px` : undefined, style)}>{@render children?.()}</td
>
