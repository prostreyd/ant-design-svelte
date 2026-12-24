<script lang="ts">
  /** A table with a summary of two rows at the top and two at the bottom; the first cell of the bottom ones spans both. */
  import Table from '../../src/lib/Table/Table.svelte';
  import TableSummary from '../../src/lib/Table/TableSummary.svelte';
  import TableSummaryCell from '../../src/lib/Table/TableSummaryCell.svelte';
  import TableSummaryRow from '../../src/lib/Table/TableSummaryRow.svelte';

  let { top = 'top', scroll = undefined }: { top?: 'top' | 'bottom'; scroll?: { y: number } } = $props();
</script>

{#snippet summary()}
  <TableSummary fixed={top}>
    <TableSummaryRow><TableSummaryCell>First</TableSummaryCell></TableSummaryRow>
    <TableSummaryRow><TableSummaryCell>Second</TableSummaryCell></TableSummaryRow>
  </TableSummary>
  <TableSummary fixed>
    <TableSummaryRow>
      <TableSummaryCell rowSpan={2}>Both</TableSummaryCell>
      <TableSummaryCell>Total</TableSummaryCell>
    </TableSummaryRow>
    <TableSummaryRow><TableSummaryCell>Balance</TableSummaryCell></TableSummaryRow>
  </TableSummary>
{/snippet}

<Table dataSource={[{ key: '1', name: 'Ann' }]} columns={[{ title: 'Name', dataIndex: 'name' }]} pagination={false} {scroll} {summary} />
