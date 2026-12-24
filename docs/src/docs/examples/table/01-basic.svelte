<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Person {
    key: string;
    name: string;
    age: number;
    address: string;
    tags: string[];
  }

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', tags: ['nice', 'developer'] },
    { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', tags: ['loser'] },
    { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park', tags: ['cool', 'teacher'] }
  ];

  let said = $state('');
</script>

{#snippet name({ value }: { value: unknown })}
  <strong>{value}</strong>
{/snippet}
{#snippet action({ record }: { record: Person })}
  <button
    type="button"
    class="link"
    onclick={() => (said = `Invited ${record.name}`)}
  >
    Invite {record.name}
  </button>
{/snippet}

<div class="stack">
  <div class="field">
    <Table
      aria-label="People"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name', render: name },
        { title: 'Age', dataIndex: 'age' },
        { title: 'Address', dataIndex: 'address' },
        { title: 'Tags', key: 'tags', customRender: ({ record }) => record.tags.join(', ') },
        { title: 'Action', key: 'action', render: action }
      ] satisfies TableColumnsType<Person>}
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
  }

  .link {
    padding: 0;
    color: var(--ads-color-link);
    font: inherit;
    text-align: start;
    cursor: pointer;
    background: none;
    border: 0;
  }
</style>
