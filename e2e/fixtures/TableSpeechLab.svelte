<script lang="ts">
  /** A small Table for the screen-reader test (screen-reader/table.spec.ts): sorting, a filter, selection and expansion. */
  import Table from '$lib/Table/Table.svelte';

  interface Person {
    key: string;
    name: string;
    age: number;
    city: string;
  }

  const dataSource: Person[] = [
    { key: 'ann', name: 'Ann Lee', age: 34, city: 'Oslo' },
    { key: 'bob', name: 'Bob Stone', age: 27, city: 'Rome' },
    { key: 'cid', name: 'Cid Moss', age: 41, city: 'Oslo' }
  ];
</script>

{#snippet details({ record }: { record: Person })}<p>{record.name} works in {record.city}.</p>{/snippet}

<main class="lab">
  <h1>Table speech lab</h1>
  <Table
    {dataSource}
    title="Staff"
    pagination={false}
    rowSelection={{}}
    expandable={{ expandedRowRender: details }}
    columns={[
      { title: 'Name', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
      { title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age },
      {
        title: 'City',
        dataIndex: 'city',
        filters: [
          { text: 'Oslo', value: 'Oslo' },
          { text: 'Rome', value: 'Rome' }
        ],
        onFilter: (value, record) => record.city === value
      }
    ]}
  />
</main>

<style>
  .lab {
    max-width: 900px;
    padding: 24px;
    margin: 0 auto;
    font-family: var(--ads-font-family);
    color: var(--ads-color-text);
  }
</style>
