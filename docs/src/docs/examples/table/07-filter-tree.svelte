<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Fruit {
    key: string;
    name: string;
    color: string;
  }

  const dataSource: Fruit[] = [
    { key: '1', name: 'Banana', color: 'Yellow' },
    { key: '2', name: 'Lemon', color: 'Yellow' },
    { key: '3', name: 'Cherry', color: 'Red' },
    { key: '4', name: 'Plum', color: 'Purple' }
  ];

  const columns: TableColumnsType<Fruit> = [
    { title: 'Fruit', dataIndex: 'name' },
    {
      title: 'Color',
      dataIndex: 'color',
      filterMode: 'tree',
      filterSearch: true,
      filters: [
        {
          text: 'Warm',
          value: 'warm',
          children: [
            { text: 'Yellow', value: 'Yellow' },
            { text: 'Red', value: 'Red' }
          ]
        },
        { text: 'Purple', value: 'Purple' }
      ],
      onFilter: (value, record) => record.color === value
    }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">filterMode tree, filterSearch</span>
    <Table aria-label="Fruits" {dataSource} {columns} pagination={false} />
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
