<script lang="ts">
  import { Table, TableSummary, TableSummaryCell, TableSummaryRow } from 'svelte-ant-design';

  interface Row {
    key: string;
    name: string;
    borrow: number;
    repayment: number;
  }

  const dataSource: Row[] = [
    { key: '1', name: 'John Brown', borrow: 10, repayment: 33 },
    { key: '2', name: 'Jim Green', borrow: 100, repayment: 0 },
    { key: '3', name: 'Joe Black', borrow: 10, repayment: 10 },
    { key: '4', name: 'Jim Red', borrow: 75, repayment: 45 }
  ];
</script>

{#snippet total(data: readonly Row[])}
  {@const borrow = data.reduce((sum, row) => sum + row.borrow, 0)}
  {@const repayment = data.reduce((sum, row) => sum + row.repayment, 0)}
  <TableSummary>
    <TableSummaryRow>
      <TableSummaryCell index={0}>Total</TableSummaryCell>
      <TableSummaryCell index={1}>{borrow}</TableSummaryCell>
      <TableSummaryCell index={2}>{repayment}</TableSummaryCell>
    </TableSummaryRow>
    <TableSummaryRow>
      <TableSummaryCell index={0}>Balance</TableSummaryCell>
      <TableSummaryCell index={1} colSpan={2}>{borrow - repayment}</TableSummaryCell>
    </TableSummaryRow>
  </TableSummary>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">summary with TableSummary, TableSummaryRow, TableSummaryCell</span>
    <Table
      aria-label="Loans"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Borrow', dataIndex: 'borrow' },
        { title: 'Repayment', dataIndex: 'repayment' }
      ]}
      summary={total}
      pagination={false}
      bordered
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
