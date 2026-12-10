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
  const layout = $derived(table?.cell(index, colSpan) ?? { class: undefined, style: undefined });
</script>

<td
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
  style={styleText(layout.style, style)}>{@render children?.()}</td
>
