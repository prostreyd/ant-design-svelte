<script lang="ts">
  /** The lab of the Table (specs/table.md): one table per mode, for the browser tests and the look. */
  import Table from '$lib/Table/Table.svelte';
  import TableColumn from '$lib/Table/TableColumn.svelte';
  import TableColumnGroup from '$lib/Table/TableColumnGroup.svelte';
  import TableSummary from '$lib/Table/TableSummary.svelte';
  import TableSummaryRow from '$lib/Table/TableSummaryRow.svelte';
  import TableSummaryCell from '$lib/Table/TableSummaryCell.svelte';
  import { SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE } from '$lib/Table/constants';
  import type { TableColumnsType, TableKey } from '$lib/Table/types';

  interface Person {
    key: string;
    name: string;
    age: number;
    city: string;
    tags?: string;
    children?: Person[];
  }

  const cities = ['London', 'Paris', 'Sydney', 'Berlin', 'Tokyo'];
  const people: Person[] = Array.from({ length: 23 }, (_, index) => ({
    key: String(index + 1),
    name: ['John Brown', 'Jim Green', 'Joe Black', 'Jim Red', 'Mary White'][index % 5] + (index >= 5 ? ` ${index}` : ''),
    age: 20 + ((index * 7) % 40),
    city: cities[index % 5]
  }));

  const basic: TableColumnsType<Person> = [
    { title: 'Name', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
    {
      title: 'Age',
      dataIndex: 'age',
      sorter: (a, b) => a.age - b.age,
      filters: [
        { text: 'Under 30', value: 'young' },
        { text: '30 and over', value: 'old' }
      ],
      onFilter: (value, record) => (value === 'young' ? record.age < 30 : record.age >= 30)
    },
    {
      title: 'City',
      dataIndex: 'city',
      filters: cities.map((city) => ({ text: city, value: city })),
      filterSearch: true,
      onFilter: (value, record) => record.city === value
    },
    {
      title: 'One city',
      key: 'one',
      dataIndex: 'city',
      filterMultiple: false,
      filters: cities.slice(0, 3).map((city) => ({ text: city, value: city })),
      onFilter: (value, record) => record.city === value
    }
  ];

  let selected: TableKey[] = $state([]);
  let lastChange = $state('');

  const wide: TableColumnsType<Person> = [
    { title: 'Name', dataIndex: 'name', width: 140, fixed: 'start' },
    { title: 'Age', dataIndex: 'age', width: 80, fixed: 'start' },
    ...Array.from({ length: 8 }, (_, index) => ({ title: `Column ${index + 1}`, key: `c${index}`, dataIndex: 'city', width: 150 })),
    { title: 'Action', key: 'action', width: 100, fixed: 'end', customRender: () => 'Edit' }
  ];

  const tree: Person[] = [
    {
      key: 't1',
      name: 'Parent A',
      age: 60,
      city: 'London',
      children: [
        { key: 't11', name: 'Child A1', age: 30, city: 'Paris' },
        { key: 't12', name: 'Child A2', age: 25, city: 'Paris', children: [{ key: 't121', name: 'Grandchild', age: 3, city: 'Tokyo' }] }
      ]
    },
    { key: 't2', name: 'Parent B', age: 50, city: 'Sydney' }
  ];

  const many = Array.from({ length: 10000 }, (_, index) => ({
    key: `v${index}`,
    name: `Row ${index}`,
    age: index % 90,
    city: cities[index % 5],
    tags: index % 7 === 0 ? 'A longer text that may wrap on a narrow column of the table' : ''
  }));

  let widths = $state<Record<string, number>>({ name: 160, age: 100 });
  const resizable = $derived<TableColumnsType<Person>>([
    { title: 'Name', dataIndex: 'name', width: widths.name, resizable: true, minWidth: 80, maxWidth: 400 },
    { title: 'Age', dataIndex: 'age', width: widths.age, resizable: true },
    { title: 'City', dataIndex: 'city' }
  ]);
</script>

<main class="lab">
  <section data-testid="basic">
    <h2>Sort, filter, select, pages</h2>
    <Table
      dataSource={people}
      columns={basic}
      title="People"
      rowSelection={{
        selectedRowKeys: selected,
        selections: [SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE],
        onchange: (keys) => (selected = keys)
      }}
      pagination={{ pageSize: 5 }}
      onchange={(_, filters, sorter, extra) => (lastChange = `${extra.action}:${JSON.stringify(filters)}`)}
    />
    <p role="status" data-testid="basic-status">{selected.length} selected; {lastChange}</p>
  </section>

  <section data-testid="fixed">
    <h2>Fixed columns and header</h2>
    <Table dataSource={people} columns={wide} scroll={{ x: 1500, y: 240 }} pagination={false} bordered />
  </section>

  <section data-testid="tree">
    <h2>Tree data</h2>
    <Table
      dataSource={tree}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' },
        { title: 'City', dataIndex: 'city' }
      ]}
      rowSelection={{ checkStrictly: false }}
      size="small"
    />
  </section>

  <section data-testid="expand">
    <h2>Expanded rows</h2>
    {#snippet details({ record }: { record: Person })}<p>{record.name} lives in {record.city}.</p>{/snippet}
    <Table
      dataSource={people.slice(0, 4)}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'City', dataIndex: 'city' }
      ]}
      expandable={{ expandedRowRender: details, showExpandAll: true }}
      size="middle"
    />
  </section>

  <section data-testid="virtual">
    <h2>Virtual, 10 000 rows</h2>
    <Table
      dataSource={many}
      columns={[
        { title: 'Name', dataIndex: 'name', width: 150, fixed: 'start' },
        { title: 'Age', dataIndex: 'age', width: 80, sorter: (a, b) => a.age - b.age },
        { title: 'City', dataIndex: 'city', width: 120 },
        { title: 'Note', dataIndex: 'tags' }
      ]}
      virtual
      scroll={{ y: 300 }}
      pagination={false}
      rowSelection={{}}
    />
  </section>

  <section data-testid="resize">
    <h2>Resizable columns</h2>
    <Table
      dataSource={people.slice(0, 3)}
      columns={resizable}
      pagination={false}
      bordered
      onresizecolumn={(width, column) => (widths = { ...widths, [String(column.dataIndex)]: width })}
    />
  </section>

  <section data-testid="markup">
    <h2>Columns as markup, groups and a summary</h2>
    {#snippet total(data: readonly Person[])}
      <TableSummary>
        <TableSummaryRow>
          <TableSummaryCell index={0}>Total</TableSummaryCell>
          <TableSummaryCell index={1}>{data.reduce((sum, record) => sum + record.age, 0)}</TableSummaryCell>
          <TableSummaryCell index={2}></TableSummaryCell>
        </TableSummaryRow>
      </TableSummary>
    {/snippet}
    <Table dataSource={people.slice(0, 4)} pagination={false} bordered summary={total}>
      <TableColumn title="Name" dataIndex="name" />
      <TableColumnGroup title="Details">
        <TableColumn title="Age" dataIndex="age" />
        <TableColumn title="City" dataIndex="city" />
      </TableColumnGroup>
    </Table>
  </section>

  <section data-testid="filters">
    <h2>Tree filter, own panel, ellipsis, title and footer</h2>
    {#snippet ownPanel(panel: import('$lib/Table/types').TableFilterDropdownProps<Person>)}
      <div class="own-panel">
        <input
          aria-label="Name contains"
          value={(panel.selectedKeys[0] as string) ?? ''}
          oninput={(event) => panel.setSelectedKeys(event.currentTarget.value ? [event.currentTarget.value] : [])}
          onkeydown={(event) => event.key === 'Enter' && panel.confirm()}
        />
        <button type="button" onclick={() => panel.confirm()}>Search</button>
        <button type="button" onclick={() => panel.clearFilters()}>Clear</button>
      </div>
    {/snippet}
    <Table
      dataSource={people.slice(0, 8)}
      title="Directory"
      footer="End of the list"
      pagination={false}
      columns={[
        {
          title: 'Name',
          dataIndex: 'name',
          width: 120,
          ellipsis: true,
          filterDropdown: ownPanel,
          onFilter: (value, record) => record.name.toLowerCase().includes(String(value).toLowerCase())
        },
        {
          title: 'City',
          dataIndex: 'city',
          filterMode: 'tree',
          filterSearch: true,
          filters: [
            { text: 'Europe', value: 'europe', children: [{ text: 'London', value: 'London' }, { text: 'Paris', value: 'Paris' }] },
            { text: 'Tokyo', value: 'Tokyo' }
          ],
          onFilter: (value, record) => record.city === value
        },
        { title: 'Age', dataIndex: 'age', align: 'right' }
      ]}
    />
  </section>

  <section data-testid="sticky">
    <h2>Header sticking to the page</h2>
    <Table
      dataSource={people}
      columns={wide.map((column, index) => (index === 2 ? { ...column, filters: [{ text: 'London', value: 'London' }] } : column))}
      scroll={{ x: 1500 }}
      sticky={{ offsetHeader: 0 }}
      pagination={false}
    />
  </section>

  <section data-testid="empty">
    <h2>Empty, loading</h2>
    <Table dataSource={[]} columns={[{ title: 'Name', dataIndex: 'name' }]} />
    <Table dataSource={people.slice(0, 2)} columns={[{ title: 'Name', dataIndex: 'name' }]} loading />
  </section>
</main>

<style>
  .lab {
    display: grid;
    gap: 32px;
    max-width: 1100px;
    padding: 24px;
    margin: 0 auto;
    font-family: var(--ads-font-family);
    color: var(--ads-color-text);
  }

  /* A table that scrolls sideways must not widen its grid cell. */
  section {
    min-width: 0;
  }

.own-panel {
    display: flex;
    gap: 8px;
    padding: 8px;
  }

  h2 {
    font-size: 16px;
    margin: 0 0 8px;
  }
</style>
