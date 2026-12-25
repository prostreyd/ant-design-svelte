# Table

Rows of records in columns. Rows can be sorted, filtered, split into pages, selected and expanded; the header and columns can
stay while the body scrolls, and a virtual table keeps only the rows in view in the page.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  type Person = { key: string; name: string; age: number };

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', age: 32 },
    { key: '2', name: 'Jim Green', age: 42 }
  ];
  const columns: TableColumnsType<Person> = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age }
  ];
</script>

<Table aria-label="People" {dataSource} {columns} />
```

Name the table with `aria-label`, or with `title`.

- A cell is drawn by a `render` snippet, by the text of `customRender`, or by the table-wide `bodyCell` snippet.
- Columns can be written as markup: `TableColumn` and `TableColumnGroup`.
- `rowSelection`, `expandable` and `pagination` are objects, as in Ant Design. A value given there (`selectedRowKeys`,
  `expandedRowKeys`, `current`, a column's `sortOrder` and `filteredValue`) is the starting one and is followed when it
  changes; the callbacks report the user's changes. The `default…` names are accepted too.
- The same value given again refuses nothing. To refuse a change, take it and then give the old value back:
  `page = next; await tick(); page = 1`.
- `pagination.total` counts only when it is larger than the data: then the data is the page a server gave.
- `null` in `dataSource`, `loading` or `error` is as not given.
- With `checkStrictly: false` and a filter, a press selects the records in sight only; what is hidden stays as it was.
- The rows of `TableSummary fixed="top"` stand under the header, those of `fixed` at the bottom, while the body scrolls (`scroll.y`).
- `scroll.y` keeps the header above a body that scrolls; `fixed` keeps columns at an edge; `sticky` keeps the header at the top
  of the page, or of the box that scrolls; `virtual` with a numeric `scroll.y` draws only the rows in view.
- `resizable` columns change their width with the pointer or, focused, with the arrows. With `scroll.x` a narrow screen does not
  squeeze them; a width you saved and give back is squeezed too.
- With a summary fixed at the bottom, or a sticky table in an open row, give a wide `sticky` table `scroll.x`: else the page
  scrolls sideways.
- The level of a record of tree data is not told to a screen reader.

The full API is on the page of the component and in [`specs/table.md`](../../../specs/table.md).

Checked with Orca and Firefox by an automated test (`screen-reader/table.spec.ts`); not checked with NVDA, JAWS or VoiceOver,
and not on a real phone.
