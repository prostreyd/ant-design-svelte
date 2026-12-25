<script lang="ts">
  /* The Table where its parts meet (`/?case=<name>#table-edge`), one case at a time: what stays over the rows, a table inside an
     open row, little room, a dialog that opens with an animation, the direction of writing. `rtl` in the address turns the page,
     `size` sets the size of the cases with resizable columns. */
  import { Button, Modal, Table, TableSummary, TableSummaryCell, TableSummaryRow, Tag, TypographyLink, TypographyText } from '$lib';
  import type { TableColumnsType, TableProps } from '$lib/Table/types';

  const query = new URLSearchParams(location.search);
  const which = query.get('case') ?? '';
  if (query.has('rtl')) document.documentElement.dir = 'rtl';

  const size = (query.get('size') ?? 'large') as TableProps<Row>['size'];

  type Row = { key: number; name: string; age: number; city: string };
  const make = (length: number): Row[] =>
    Array.from({ length }, (_, index) => ({ key: index, name: `Row ${index}`, age: length - index, city: `City ${index}` }));
  const LONG = 'The registered name of the company as it stands in the state register';
  const plain: TableColumnsType<Row> = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' }
  ];
  const wide: TableColumnsType<Row> = [
    { title: 'Name', dataIndex: 'name', width: 90, fixed: 'start' },
    { title: 'Age', dataIndex: 'age', width: 70, fixed: 'start' },
    ...Array.from({ length: 8 }, (_, index) => ({ title: `Column ${index}`, key: index, dataIndex: 'city', width: 180, render: link })),
    { title: 'Last', key: 'last', dataIndex: 'city', width: 90, fixed: 'end' }
  ];
  const eight: TableColumnsType<Row> = Array.from({ length: 8 }, (_, index) => ({ title: `Column${index}`, key: index, dataIndex: 'city' }));
  const filters = [{ text: 'One', value: 'Row 1' }];
  const sized: TableColumnsType<Row> = [
    { title: 'Name', dataIndex: 'name', width: 200, resizable: true },
    { title: 'Age', dataIndex: 'age', width: 200, resizable: true, filters },
    { title: 'City', dataIndex: 'city', width: 200 }
  ];
  const byAge = (a: Row, b: Row) => a.age - b.age;

  let open = $state(false);
  let emptyText = $state('Own text');
  let table: { scrollTo(options: object): void } | undefined = $state();
  Object.assign(window, { scrollTable: (options: object) => table!.scrollTo(options) });

  /** The props of the cases that are one table. */
  const cases: Record<string, TableProps<Row>> = {
    'scroll-y': { dataSource: make(40), columns: plain, rowSelection: {}, scroll: { y: 300 } },
    'scroll-x': { dataSource: make(5), columns: wide, scroll: { x: 1700 } },
    sticky: { dataSource: make(40), columns: plain, rowSelection: {}, sticky: { offsetHeader: 40 } },
    virtual: { dataSource: make(200), columns: plain, rowSelection: {}, scroll: { y: 300 }, virtual: true },
    force: { dataSource: make(200), columns: plain, scroll: { y: 300 }, virtual: true, expandable: { expandedRowRender: details, forceRender: true } },
    'summary-bottom': { dataSource: make(40), columns: plain, rowSelection: {}, scroll: { y: 300 }, summary: summaryBottom },
    'summary-both': { dataSource: make(40), columns: plain, rowSelection: {}, scroll: { y: 300 }, summary: summaryBoth, virtual: query.has('virtual') },
    'nested-look': { dataSource: make(3), columns: wide, scroll: { x: 1700 }, title: 'Outer', bordered: true, rowSelection: { defaultSelectedRowKeys: [0] }, expandable: { expandedRowRender: innerFixed, defaultExpandedRowKeys: [0] } },
    'nested-sticky': { dataSource: make(30), columns: wide, scroll: { x: 1700 }, sticky: true, expandable: { expandedRowRender: innerLong, defaultExpandedRowKeys: [0] } },
    'nested-offset': { dataSource: make(30), columns: plain, sticky: { offsetHeader: 64 }, expandable: { expandedRowRender: innerScroll, defaultExpandedRowKeys: [0] } },
    empty: { dataSource: [], columns: wide, scroll: { x: 1700 } },
    error: { dataSource: [], columns: wide, scroll: { x: 1700 }, error: 'The server did not answer' },
    'empty-text': { dataSource: [], columns: plain, locale: { emptyText: 'Nobody matches your search' } },
    ellipsis: {
      dataSource: make(3),
      columns: [
        { title: LONG, dataIndex: 'name', ellipsis: true, width: 160, sorter: byAge },
        { title: LONG, key: 'filter', dataIndex: 'city', ellipsis: true, width: 160, filters },
        { title: LONG, key: 'both', dataIndex: 'city', ellipsis: true, width: 160, sorter: byAge, filters },
        { title: LONG, key: 'plain', dataIndex: 'city', ellipsis: true, width: 160, resizable: true },
        { title: 'Age', dataIndex: 'age' }
      ]
    },
    'resize-last': { dataSource: make(3), columns: [plain[0], { title: 'Age', dataIndex: 'age', width: 200, resizable: true }] },
    'filter-long': { dataSource: make(3), columns: [{ title: 'Name', dataIndex: 'name', filters: [{ text: LONG, value: 1 }, { text: 'Short', value: 2 }] }] },
    icons: { dataSource: make(3), columns: [{ title: 'Name', dataIndex: 'name', sorter: byAge, filters }, { title: 'Age', dataIndex: 'age' }] },
    'sort-icon': { dataSource: make(3), columns: [{ title: 'Name', dataIndex: 'name', sorter: byAge, sortIcon }, { title: 'Age', dataIndex: 'age', sorter: byAge }] },
    boxes: { dataSource: make(3), columns: plain, rowSelection: { selections: true } },
    squeezed: { dataSource: make(4), columns: [{ title: 'Name', dataIndex: 'name', width: 200, resizable: true }, { title: 'Age', dataIndex: 'age', width: 200, resizable: true }, { title: 'City', dataIndex: 'city' }] },
    'resize-fixed': { dataSource: make(4), columns: [{ title: 'Name', dataIndex: 'name', width: 150, resizable: true, fixed: 'start' }, { title: 'Age', dataIndex: 'age', width: 120, fixed: 'start' }, { title: 'City', dataIndex: 'city' }], scroll: { x: 1800 } },
    'sticky-wide': { dataSource: make(40), columns: eight, sticky: true },
    'resize-sticky': { dataSource: make(40), columns: sized, size, sticky: true },
    'resize-y': { dataSource: make(40), columns: sized, size, scroll: { y: 300 } },
    'sticky-total': { dataSource: make(40), columns: eight, sticky: true, summary: summaryBottom },
    'sticky-inner': { dataSource: make(20), columns: plain, sticky: true, expandable: { expandedRowRender: innerWide, defaultExpandedRowKeys: [0] } },
    links: { dataSource: make(3), columns: [{ title: 'Name', dataIndex: 'name' }, { title: 'Links', key: 'links', render: links }], rowSelection: { defaultSelectedRowKeys: [0] } },
    radios: { dataSource: make(3), columns: plain, rowSelection: { type: 'radio' } }
  };
</script>

{#snippet sortIcon({ sortOrder }: { sortOrder: string | null })}<span id="own-icon">{sortOrder ?? 'none'}</span>{/snippet}
{#snippet link({ value }: { value: unknown })}<button type="button">{value}</button>{/snippet}
{#snippet links()}
  <a href="#own" style="color: #1677ff">own <b style="color: #cf1322">bold</b></a>
  <TypographyText type="secondary" copyable>text</TypographyText>
  <TypographyText code>code</TypographyText>
  <TypographyLink href="#ours">ours</TypographyLink>
  <Button type="link">action</Button>
  <Button type="primary" href="#button">button</Button>
  <Tag href="#tag">tag</Tag>
{/snippet}
{#snippet details({ record }: { record: Row })}Details of {record.name}{/snippet}
{#snippet innerFixed()}
  <Table aria-label="Inner" dataSource={make(2)} columns={[{ title: 'Name', dataIndex: 'name', width: 100, fixed: 'start' }, { title: 'City', dataIndex: 'city' }]} pagination={false} rowHoverable={false} />
{/snippet}
{#snippet innerLong()}<Table aria-label="Inner" dataSource={make(12)} columns={plain} pagination={false} />{/snippet}
{#snippet innerWide()}<Table aria-label="Inner" dataSource={make(30)} columns={eight} pagination={false} sticky />{/snippet}
{#snippet innerScroll()}<Table aria-label="Inner" dataSource={make(12)} columns={plain} scroll={{ y: 120 }} pagination={false} />{/snippet}
{#snippet rows(names: string[])}
  {#each names as name (name)}
    <TableSummaryRow>
      <TableSummaryCell index={0} colSpan={2}>{name}</TableSummaryCell>
      <TableSummaryCell index={2}>1</TableSummaryCell>
    </TableSummaryRow>
  {/each}
{/snippet}
{#snippet summaryBottom()}
  <TableSummary fixed>{@render rows(['Total', 'Balance'])}</TableSummary>
{/snippet}
{#snippet summaryBoth()}
  <TableSummary fixed="top">{@render rows(['First', 'Second'])}</TableSummary>
  <TableSummary fixed>{@render rows(['Total', 'Balance'])}</TableSummary>
{/snippet}

<div style="padding: 24px">
  <button type="button" id="before">Before</button>
  {#if which === 'modal'}
    <button type="button" onclick={() => (open = true)}>Open</button>
    <Modal bind:open title="Pick" width={800} footer={null}>
      <Table
        dataSource={make(30)}
        columns={[{ title: 'Person', fixed: 'start', children: [{ title: 'Name', dataIndex: 'name', width: 90.5 }, { title: 'Age', dataIndex: 'age', width: 70 }] }, ...wide.slice(2)]}
        scroll={{ x: 1700, y: 200 }}
        pagination={false}
      />
    </Modal>
  {:else if which === 'empty-flex'}
    <button type="button" onclick={() => (emptyText = LONG)}>Longer</button>
    <div style="display: flex">
      <Table aria-label="Outer" dataSource={[]} columns={[{ title: 'A', dataIndex: 'name' }]} locale={{ emptyText }} />
    </div>
  {:else if which === 'sticky-box'}
    <div id="box" style="height: 300px; overflow: auto; border: 8px solid; padding: 10px"><Table aria-label="Outer" pagination={false} {...cases['sticky-wide']} /></div>
  {:else}
    <Table bind:this={table} aria-label="Outer" pagination={false} {...cases[which]} />
  {/if}
</div>
