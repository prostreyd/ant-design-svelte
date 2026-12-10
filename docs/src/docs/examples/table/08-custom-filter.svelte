<script lang="ts">
  import { Button, Input, Table, type TableFilterDropdownProps } from 'svelte-ant-design';

  interface Person {
    key: string;
    name: string;
    city: string;
  }

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', city: 'New York' },
    { key: '2', name: 'Jim Green', city: 'London' },
    { key: '3', name: 'Joe Black', city: 'Sydney' },
    { key: '4', name: 'Jim Red', city: 'London' }
  ];
</script>

{#snippet search(panel: TableFilterDropdownProps<Person>)}
  <div class="panel">
    <Input
      aria-label="Search names"
      placeholder="Search names"
      value={String(panel.selectedKeys[0] ?? '')}
      oninput={(event) => panel.setSelectedKeys(event.currentTarget.value ? [event.currentTarget.value] : [])}
      onpressenter={() => panel.confirm()}
    />
    <div class="buttons">
      <Button size="small" onclick={() => panel.clearFilters()}>Reset</Button>
      <Button size="small" type="primary" onclick={() => panel.confirm()}>Search</Button>
    </div>
  </div>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">filterDropdown: a panel of your own</span>
    <Table
      aria-label="People to search"
      {dataSource}
      pagination={false}
      columns={[
        {
          title: 'Name',
          dataIndex: 'name',
          filterDropdown: search,
          onFilter: (value, record) => record.name.toLowerCase().includes(String(value).toLowerCase())
        },
        { title: 'City', dataIndex: 'city' }
      ]}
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

  /* The panel gets no padding from the table: without its own, the focus ring of the field touches the edge. */
  .panel {
    display: grid;
    gap: 8px;
    padding: 8px;
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
</style>
