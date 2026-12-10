<script lang="ts">
  import { Table, TableColumn, TableColumnGroup } from 'svelte-ant-design';

  const dataSource = [
    { key: '1', first: 'John', last: 'Brown', age: 32, city: 'New York' },
    { key: '2', first: 'Jim', last: 'Green', age: 42, city: 'London' },
    { key: '3', first: 'Joe', last: 'Black', age: 32, city: 'Sydney' }
  ];
</script>

<div class="stack">
  <div class="field">
    <Table aria-label="People by name" {dataSource} pagination={false}>
      <TableColumnGroup title="Name">
        <TableColumn title="First name" dataIndex="first" />
        <TableColumn title="Last name" dataIndex="last" />
      </TableColumnGroup>
      <TableColumn title="Age" dataIndex="age" />
      <TableColumn title="City" dataIndex="city" />
    </Table>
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

</style>
