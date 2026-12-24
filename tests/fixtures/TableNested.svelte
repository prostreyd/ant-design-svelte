<script lang="ts">
  /** A table with a table in its first, open row; both have a record with the key `2`. */
  import Table from '../../src/lib/Table/Table.svelte';

  let props: Record<string, unknown> = $props();
  let outer: { scrollTo(options: { key: string; align?: 'start' }): void } | undefined = $state();
  const columns = [{ title: 'Name', dataIndex: 'name' }];
  const records = Array.from({ length: 200 }, (_, index) => ({ key: String(index + 1), name: `Outer ${index + 1}` }));

  export function go(key: string): void {
    outer!.scrollTo({ key, align: 'start' });
  }
</script>

{#snippet inner()}
  <Table aria-label="Inner" dataSource={[{ key: '2', name: 'Inner 2' }]} {columns} pagination={false} rowSelection={{}} />
{/snippet}
<Table
  bind:this={outer}
  aria-label="Outer"
  dataSource={records}
  {columns}
  pagination={false}
  expandable={{ expandedRowRender: inner, defaultExpandedRowKeys: ['1'] }}
  {...props}
/>
