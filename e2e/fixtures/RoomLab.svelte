<script lang="ts">
  /* Components with no room where they were asked to be (`/#room`): tips and cards, a bar in a flex row, a row of pages. */
  import { Menu, Pagination, Popconfirm, Popover, Tooltip } from '$lib';

  const LONG = 'A long explanation of this control with many words in it, which goes on for several lines, one after another.';
  const items = ['Home', 'Products', 'Prices', 'Contacts', 'News'].map((label) => ({ key: label, label }));
  const PAGE = 'A rather long name of a page in this section';
  const sections = [
    { key: 'section', label: 'Section', children: [{ key: 'first', label: PAGE }, { key: 'nested', label: 'Nested', children: [{ key: 'deep', label: PAGE }] }] },
    { key: 'last', label: 'Last' }
  ];
</script>

{#snippet total(count: number)}Total {count} items{/snippet}
{#snippet card()}<div style="width: 260px">{LONG}</div>{/snippet}

<div style="display: flex; justify-content: center; padding-top: 220px">
  <div style="display: grid; gap: 220px">
    <Tooltip title={LONG} placement="right" trigger="click"><button type="button">tip</button></Tooltip>
    <Popover content={card} placement="left" trigger="click"><button type="button">card</button></Popover>
    <Popconfirm title={LONG} description={LONG} placement="right"><button type="button">ask</button></Popconfirm>
  </div>
</div>
<div style="padding-top: 200px"><Tooltip title={LONG} placement="bottomRight" trigger="click"><button type="button">edge</button></Tooltip></div>

<div data-testid="row" style="display: flex; margin-top: 200px">
  <b data-testid="before">Logo</b>
  <Menu aria-label="Bar" mode="horizontal" {items} />
  <button type="button" data-testid="after" style="white-space: nowrap">Sign in</button>
</div>
<div style="display: inline-block; max-width: 100%"><Menu aria-label="Shrunk" mode="horizontal" {items} /></div>

<div data-testid="pages">
  <Pagination aria-label="Digits" total={9999990} current={999996} showSizeChanger={false} />
  <Pagination aria-label="Large" size="large" align="end" total={9999990} current={999996} showSizeChanger={false} />
  <Pagination aria-label="Options" total={99990} current={5000} showSizeChanger showQuickJumper showTotal={total} />
  <Pagination aria-label="Short" total={50} showSizeChanger={false} />
</div>

<!-- Vertical menus: as wide as the page, 200 px wide, and collapsed. -->
<div style="margin-top: 200px"><Menu aria-label="Wide" items={sections} /></div>
<div style="width: 200px; margin-top: 200px"><Menu aria-label="Side" items={sections} /></div>
<div style="margin: 200px auto; width: 80px"><Menu aria-label="Folded" mode="inline" inlineCollapsed items={[{ key: 'tip', label: 'Tip', title: LONG }]} /></div>
