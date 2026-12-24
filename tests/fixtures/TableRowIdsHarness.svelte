<script lang="ts">
  // Rows whose ids need a separator: the content of an open row, and two rows with one key.
  import Table from '../../src/lib/Table/Table.svelte';

  const dataSource = [
    { key: 'ann', name: 'Ann' },
    { key: 'twin', name: 'Ben' },
    { key: 'twin', name: 'Cid' }
  ];
</script>

<Table {dataSource} columns={[{ title: 'Name', dataIndex: 'name' }]} expandable={{ expandedRowRender: details, defaultExpandedRowKeys: ['ann'] }} />

{#snippet details({ record }: { record: { name: string } })}About {record.name}{/snippet}
