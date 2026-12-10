<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Person {
    key: string;
    name: string;
    age: number;
    city: string;
  }

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', age: 32, city: 'New York' },
    { key: '2', name: 'Jim Green', age: 42, city: 'London' },
    { key: '3', name: 'Joe Black', age: 32, city: 'Sydney' },
    { key: '4', name: 'Jim Red', age: 32, city: 'London' }
  ];

  const columns: TableColumnsType<Person> = [
    {
      title: 'Name',
      dataIndex: 'name',
      sorter: (a, b) => a.name.length - b.name.length,
      filters: [
        { text: 'Joe', value: 'Joe' },
        { text: 'Jim', value: 'Jim' }
      ],
      onFilter: (value, record) => record.name.startsWith(String(value))
    },
    { title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age, defaultSortOrder: 'descend' },
    {
      title: 'City',
      dataIndex: 'city',
      filters: [
        { text: 'London', value: 'London' },
        { text: 'New York', value: 'New York' },
        { text: 'Sydney', value: 'Sydney' }
      ],
      filterSearch: true,
      onFilter: (value, record) => record.city === value
    }
  ];

  let said = $state('');
</script>

<div class="stack">
  <div class="field">
    <Table
      aria-label="People to sort and filter"
      {dataSource}
      {columns}
      onchange={(_, filters, sorter, extra) => (said = `${extra.action}: ${JSON.stringify(filters)} ${JSON.stringify(Array.isArray(sorter) ? sorter.map((s) => s.order) : sorter.order)}`)}
    />
    <span class="output" role="status">{said}</span>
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


  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
</style>
