<script lang="ts">
  import { tick } from 'svelte';
  import { Button, Input, Popconfirm, Table, type TableColumnsType } from 'svelte-ant-design';

  interface Place {
    key: number;
    name: string;
    age: number;
    address: string;
  }

  type Editable = 'name' | 'address';

  let rows = $state<Place[]>([
    { key: 0, name: 'Edward King 0', age: 32, address: 'London, Park Lane no. 0' },
    { key: 1, name: 'Edward King 1', age: 32, address: 'London, Park Lane no. 1' }
  ]);
  let next = 2;
  let editing = $state<{ key: number; field: Editable } | null>(null);
  let draft = $state('');
  let empty = $state(false);
  let said = $state('');
  let area: HTMLDivElement;
  let field = $state<Input>();

  const cellOf = (key: number, field: Editable) => area.querySelector<HTMLElement>(`[data-cell="${key}-${field}"]`);

  async function start(record: Place, name: Editable) {
    editing = { key: record.key, field: name };
    draft = record[name];
    empty = false;
    await tick();
    field?.focus({ cursor: 'all' });
  }

  /** Puts the focus back on the cell that was edited. */
  async function finish(key: number, name: Editable) {
    editing = null;
    await tick();
    cellOf(key, name)?.focus();
  }

  function save(back: boolean) {
    if (!editing) return;
    const { key, field: name } = editing;
    const text = draft.trim();
    if (text === '') {
      // Enter keeps the field open with an error; leaving it keeps the old text.
      if (back) {
        empty = true;
        said = 'The cell cannot be empty';
      } else editing = null;
      return;
    }
    rows = rows.map((row) => (row.key === key ? { ...row, [name]: text } : row));
    said = `Saved ${name}: ${text}`;
    if (back) finish(key, name);
    else editing = null;
  }

  function cancel() {
    if (editing) finish(editing.key, editing.field);
  }

  function add() {
    const key = next++;
    rows = [...rows, { key, name: `Edward King ${key}`, age: 32, address: `London, Park Lane no. ${key}` }];
    said = `Added Edward King ${key}`;
  }

  /** Called when the deletion was confirmed in the Popconfirm of the row. */
  async function remove(record: Place) {
    const at = rows.findIndex((row) => row.key === record.key);
    rows = rows.filter((row) => row.key !== record.key);
    said = `Deleted ${record.name}`;
    await tick();
    // The focus goes to the Delete of the row that took the place, or to Add a row when none is left.
    const buttons = area.querySelectorAll<HTMLElement>('[data-delete]');
    (buttons[Math.min(at, buttons.length - 1)] ?? area.querySelector<HTMLElement>('[data-add]'))?.focus();
  }

  const columns: TableColumnsType<Place> = [
    { title: 'Name', dataIndex: 'name', width: '30%', render: name },
    { title: 'Age', dataIndex: 'age', width: '12%' },
    { title: 'Address', dataIndex: 'address', width: '40%', render: address },
    { title: 'Operation', key: 'operation', width: '18%', render: operation }
  ];
</script>

{#snippet cell(record: Place, name: Editable, label: string)}
  {#if editing?.key === record.key && editing.field === name}
    <div class="editor">
      <Input
        bind:this={field}
        bind:value={draft}
        aria-label={label}
        status={empty ? 'error' : undefined}
        oninput={() => (empty = false)}
        onpressenter={(event) => {
          // Otherwise the browser hands the rest of this Enter to the cell that gets the focus, and it opens again.
          event.preventDefault();
          save(true);
        }}
        onkeydown={(event) => {
          if (event.key === 'Escape') cancel();
        }}
        onblur={() => save(false)}
      />
    </div>
  {:else}
    <button
      type="button"
      class="value"
      data-cell="{record.key}-{name}"
      aria-label="Edit {label.toLowerCase()}: {record[name]}"
      onclick={() => start(record, name)}
    >
      {record[name]}
    </button>
  {/if}
{/snippet}

{#snippet name({ record }: { record: Place })}{@render cell(record, 'name', 'Name')}{/snippet}
{#snippet address({ record }: { record: Place })}{@render cell(record, 'address', 'Address')}{/snippet}
{#snippet operation({ record }: { record: Place })}
  <!-- As in React, a deletion is confirmed first. Cancel gives the focus back to Delete. -->
  <Popconfirm
    title="Delete {record.name}?"
    description="The row cannot be brought back."
    okText="Delete"
    okButtonProps={{ danger: true }}
    onconfirm={() => void remove(record)}
    oncancel={() => (said = `Kept ${record.name}`)}
  >
    <button type="button" class="link" data-delete aria-label="Delete {record.name}">Delete</button>
  </Popconfirm>
{/snippet}

<div class="stack" bind:this={area}>
  <div class="field">
    <span class="caption">a click on a name or an address edits it: Enter or leaving saves, Escape cancels</span>
    <div class="row">
      <Button type="primary" data-add onclick={add}>Add a row</Button>
    </div>
    <Table
      aria-label="Editable cells"
      dataSource={rows}
      {columns}
      bordered
      tableLayout="fixed"
      scroll={{ x: 560 }}
      pagination={false}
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* The value and the field have the same box, so a row keeps its height when a cell opens. They reach 4px short
     of the cell's edges, whatever its padding. */
  .stack {
    --edge: calc(var(--ads-table-cell-padding-inline) - 4px);
  }

  .value {
    display: block;
    box-sizing: border-box;
    width: calc(100% + 2 * var(--edge));
    min-height: 32px;
    margin-inline: calc(-1 * var(--edge));
    padding: 4px 11px;
    color: inherit;
    font: inherit;
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;
    background: none;
    border: var(--ads-border-width) solid transparent;
    border-radius: var(--ads-border-radius);
  }

  .value:hover {
    border-color: var(--ads-color-border);
  }

  .editor {
    margin-inline: calc(-1 * var(--edge));
  }

  .link {
    padding: 0;
    color: var(--ads-color-link);
    font: inherit;
    cursor: pointer;
    background: none;
    border: 0;
  }
</style>
