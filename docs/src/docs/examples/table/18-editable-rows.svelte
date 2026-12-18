<script lang="ts">
  import { tick } from 'svelte';
  import { Input, Popconfirm, Table, type TableColumnsType } from 'svelte-ant-design';

  interface Person {
    key: number;
    name: string;
    age: string;
    address: string;
  }

  type Field = 'name' | 'age' | 'address';

  let rows = $state<Person[]>(
    Array.from({ length: 12 }, (_, index) => ({
      key: index,
      name: `Edward ${index}`,
      age: String(32 + (index % 7)),
      address: `London Park no. ${index}`
    }))
  );
  let editingKey = $state<number | null>(null);
  let draft = $state<Record<Field, string>>({ name: '', age: '', address: '' });
  let wrong = $state<Field[]>([]);
  let said = $state('');
  let area: HTMLDivElement;

  const LABELS: Record<Field, string> = { name: 'Name', age: 'Age', address: 'Address' };

  /** What is wrong with a value, or an empty string. */
  function problem(name: Field, value: string): string {
    if (value.trim() === '') return `${LABELS[name]} is required`;
    if (name === 'age' && !/^\d{1,3}$/.test(value.trim())) return 'Age is a whole number';
    return '';
  }

  const find = (selector: string) => area.querySelector<HTMLElement>(selector);

  async function edit(record: Person) {
    editingKey = record.key;
    draft = { name: record.name, age: record.age, address: record.address };
    wrong = [];
    await tick();
    find('[data-field="name"] input')?.focus();
  }

  /** Puts the focus back on the Edit of the row. */
  async function close(key: number) {
    editingKey = null;
    wrong = [];
    await tick();
    find(`[data-edit="${key}"]`)?.focus();
  }

  function save() {
    if (editingKey === null) return;
    const fields: Field[] = ['name', 'age', 'address'];
    wrong = fields.filter((name) => problem(name, draft[name]) !== '');
    if (wrong.length > 0) {
      said = wrong.map((name) => problem(name, draft[name])).join('. ');
      find(`[data-field="${wrong[0]}"] input`)?.focus();
      return;
    }
    const key = editingKey;
    rows = rows.map((row) => (row.key === key ? { key, name: draft.name.trim(), age: draft.age.trim(), address: draft.address.trim() } : row));
    said = `Saved ${draft.name.trim()}`;
    close(key);
  }

  /** Discard was confirmed in the Popconfirm of Cancel. */
  function discard() {
    if (editingKey === null) return;
    said = 'Not saved';
    close(editingKey);
  }

  /** The field that "Keep editing" gives the focus back to: the one where Escape was pressed, else the first. */
  let returnTo: Field = 'name';

  /** Escape in a field asks too, as in React: it presses Cancel, so the question opens with the focus on "Keep editing". */
  function askToCancel(name: Field) {
    returnTo = name;
    find('[data-cancel]')?.click();
  }

  /** "Keep editing": back to the field, before the question would give the focus to Cancel. */
  function keepEditing() {
    find(`[data-field="${returnTo}"] input`)?.focus();
    returnTo = 'name';
  }

  /** Another page drops the changes without a question: the row is gone from view. */
  function drop() {
    if (editingKey === null) return;
    said = 'Not saved';
    editingKey = null;
    wrong = [];
  }

  const columns: TableColumnsType<Person> = [
    { title: 'Name', dataIndex: 'name', width: '25%', render: name },
    { title: 'Age', dataIndex: 'age', width: '15%', render: age },
    { title: 'Address', dataIndex: 'address', width: '38%', render: address },
    { title: 'Operation', key: 'operation', width: '22%', render: operation }
  ];
</script>

{#snippet cell(record: Person, name: Field)}
  {#if editingKey === record.key}
    <div class="editor" data-field={name}>
      <Input
        bind:value={draft[name]}
        aria-label={LABELS[name]}
        inputmode={name === 'age' ? 'numeric' : undefined}
        status={wrong.includes(name) ? 'error' : undefined}
        oninput={() => (wrong = wrong.filter((other) => other !== name))}
        onpressenter={(event) => {
          // Otherwise the browser hands the rest of this Enter to the Edit that gets the focus, and the row opens again.
          event.preventDefault();
          save();
        }}
        onkeydown={(event) => {
          if (event.key === 'Escape') askToCancel(name);
        }}
      />
    </div>
  {:else}
    {record[name]}
  {/if}
{/snippet}

{#snippet name({ record }: { record: Person })}{@render cell(record, 'name')}{/snippet}
{#snippet age({ record }: { record: Person })}{@render cell(record, 'age')}{/snippet}
{#snippet address({ record }: { record: Person })}{@render cell(record, 'address')}{/snippet}
{#snippet operation({ record }: { record: Person })}
  {#if editingKey === record.key}
    <span class="links">
      <button
        type="button"
        class="link"
        aria-label="Save {record.name}"
        onclick={save}
      >
        Save
      </button>
      <!-- Cancel asks first; "Keep editing" leaves the row open and gives the focus back to the field. -->
      <Popconfirm
        title="Discard the changes to {record.name}?"
        okText="Discard"
        cancelText="Keep editing"
        onconfirm={discard}
        oncancel={keepEditing}
      >
        <button
          type="button"
          class="link"
          data-cancel
          aria-label="Cancel editing {record.name}"
        >
          Cancel
        </button>
      </Popconfirm>
    </span>
  {:else}
    <!-- One row at a time: the other Edits wait until it is saved or cancelled. -->
    <button
      type="button"
      class="link"
      data-edit={record.key}
      aria-label="Edit {record.name}"
      disabled={editingKey !== null}
      onclick={() => edit(record)}
    >
      Edit
    </button>
  {/if}
{/snippet}

<div class="stack" bind:this={area}>
  <div class="field">
    <span class="caption">Edit opens the row: Enter or Save keeps it, Escape or Cancel asks before dropping the changes; tableLayout fixed keeps the widths</span>
    <Table
      aria-label="Editable rows"
      dataSource={rows}
      {columns}
      bordered
      tableLayout="fixed"
      scroll={{ x: 600 }}
      pagination={{ pageSize: 5, onchange: drop }}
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

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* The field sits where the text was: its padding is taken out of the cell's, 4px short of the cell's edges. */
  .editor {
    margin-block: -5px;
    margin-inline: calc(4px - var(--ads-table-cell-padding-inline));
  }

  .links {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .link {
    padding: 0;
    color: var(--ads-color-link);
    font: inherit;
    cursor: pointer;
    background: none;
    border: 0;
  }

  .link:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }
</style>
