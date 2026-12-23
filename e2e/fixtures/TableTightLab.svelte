<script lang="ts">
  /* Tables with texts longer than their room and sizes that are none (`/#table-tight`). */
  import { Table } from '$lib';

  const WORD = 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerkbauunterbeamtengesellschaft'.repeat(2);
  const LONG = 'A very long text of a button that goes on, word after word';
  const rows = [
    { key: '1', name: 'Ann', city: 'Oslo' },
    { key: '2', name: 'Bob', city: 'Rome' }
  ];
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      filters: [{ text: 'Ann', value: 'Ann' }],
      onFilter: (value: unknown, record: { name: string }) => record.name === value
    },
    { title: 'City', dataIndex: 'city' }
  ];
</script>

{#snippet word()}{WORD}{/snippet}

<section data-testid="word">
  <Table {columns} dataSource={rows} title={word} footer={word} pagination={false} locale={{ filterConfirm: LONG, filterReset: LONG }} />
</section>
<section data-testid="none">
  <Table {columns} dataSource={rows} pagination={false} scroll={{ x: 0, y: 0 }} />
</section>
