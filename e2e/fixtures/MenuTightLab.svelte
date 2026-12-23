<script lang="ts">
  /* Menus and buttons with less room than their texts ask for (`/#menu-tight`). */
  import { Button, Menu, type MenuItems } from '$lib';

  const LONG = 'A very long text that does not fit in the menu of any phone and goes on, word after word';
  const WORD = 'W'.repeat(80);
  const rows: MenuItems = [
    { key: 'label', label: LONG },
    { key: 'extra', label: 'Label', extra: LONG },
    { key: 'icon', label: 'Label', icon: LONG },
    { key: 'sub', label: LONG, icon: WORD, children: [{ key: 'inner', label: LONG }, { key: 'inner-extra', label: 'Label', extra: WORD }] },
    { type: 'group', label: WORD, children: [{ key: 'grouped', label: 'Grouped' }] }
  ];
  const MANY: MenuItems = Array.from({ length: 60 }, (_, n) => ({ key: `row-${n}`, label: `Row ${n}` }));
  const short: MenuItems = [{ key: 'a', label: 'Alpha', icon: '✉' }, { key: 'b', label: 'Beta', extra: '⌘B' }];
</script>

<!-- Popups with more rows than the screen holds. -->
<div class="narrow" data-testid="tall" style="padding-top: 150px">
  <Menu aria-label="tall" triggerSubMenuAction="click" items={[{ key: 'many', label: 'Many', children: MANY }]} />
</div>
<div class="narrow" data-testid="tall-bar">
  <Menu aria-label="tall bar" mode="horizontal" triggerSubMenuAction="click" items={MANY} />
</div>

<!-- The tips of a collapsed menu. -->
<div data-testid="tips">
  <Menu aria-label="collapsed" mode="inline" inlineCollapsed items={[{ key: 'tip', label: 'Tip', icon: '✉', title: LONG }]} />
</div>

<div class="narrow" data-testid="menus">
  <Menu aria-label="inline" mode="inline" items={rows} openKeys={['sub']} />
  <Menu aria-label="vertical" items={rows} />
</div>

<div class="narrow" data-testid="popup">
  <Menu aria-label="popup" triggerSubMenuAction="click" items={[{ key: 'open', label: 'Open', children: rows }]} />
</div>

<div class="narrow" data-testid="bars">
  <Menu aria-label="bar label" mode="horizontal" items={[{ key: 'x', label: LONG }, ...short]} />
  <Menu aria-label="bar extra" mode="horizontal" items={[{ key: 'x', label: 'Label', extra: LONG }, ...short]} />
  <Menu aria-label="bar indicator" mode="horizontal" items={[...short, { key: 'x', label: LONG }]} overflowedIndicator={LONG} />
</div>

<div class="narrow" data-testid="indents">
  {#each [0, 1000, 100000] as inlineIndent (String(inlineIndent))}
    <Menu aria-label={`indent ${inlineIndent}`} mode="inline" {inlineIndent} items={short} />
  {/each}
</div>

<div class="narrow" data-testid="buttons">
  <div><Button>{LONG}</Button></div>
  <div><Button type="primary" href="#menu-tight">{WORD}</Button></div>
</div>

<style>
  .narrow {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 260px;
  }
</style>
