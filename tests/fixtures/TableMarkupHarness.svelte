<script lang="ts">
  /** A table written with column markup, a group and a fixed summary, as an application writes it. */
  import Table from '../../src/lib/Table/Table.svelte';
  import TableColumn from '../../src/lib/Table/TableColumn.svelte';
  import TableColumnGroup from '../../src/lib/Table/TableColumnGroup.svelte';
  import TableSummary from '../../src/lib/Table/TableSummary.svelte';
  import TableSummaryCell from '../../src/lib/Table/TableSummaryCell.svelte';
  import TableSummaryRow from '../../src/lib/Table/TableSummaryRow.svelte';

  let {
    showAge = true,
    columns = undefined,
    fixed = true
  }: { showAge?: boolean; columns?: never; fixed?: boolean | 'top' | 'bottom' } = $props();

  const dataSource = [
    { key: '1', name: 'Ann', age: 30, city: 'Oslo' },
    { key: '2', name: 'Bob', age: 40, city: 'Rome' }
  ];
</script>

{#snippet total(data: readonly { age: number }[])}
  <TableSummary {fixed}>
    <TableSummaryRow>
      <TableSummaryCell index={0}>Total</TableSummaryCell>
      <TableSummaryCell index={1} colSpan={2}>{data.reduce((sum, record) => sum + record.age, 0)}</TableSummaryCell>
    </TableSummaryRow>
  </TableSummary>
{/snippet}

<Table {dataSource} {columns} pagination={false} summary={total} aria-label="People">
  <TableColumn title="Name" dataIndex="name" fixed />
  <TableColumnGroup title="Details">
    {#if showAge}<TableColumn title="Age" dataIndex="age" />{/if}
    <TableColumn title="City" dataIndex="city" />
  </TableColumnGroup>
</Table>
