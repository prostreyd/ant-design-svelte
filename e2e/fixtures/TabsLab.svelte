<script lang="ts">
  import { Tabs, type TabItem, type TabsProps } from '$lib';

  // The lab of Tabs (specs/tabs.md): fixed scenes the tests find by `data-testid`.
  const make = (count: number, each: (index: number) => Partial<TabItem> = () => ({})): TabItem[] =>
    Array.from({ length: count }, (_, index) => ({ key: `${index + 1}`, label: `Tab ${index + 1}`, children: `Content ${index + 1}`, ...each(index) }));
  const three = make(3);
  const many = make(20);
  const sizes = ['small', 'medium', 'large'] as const;
  const types = ['line', 'card'] as const;
  const sides = ['top', 'end', 'bottom', 'start'] as const;

  let scrolls = $state<string[]>([]);
  let files = $state(make(2));
  let next = 3;
  let active = $state('1');
  let shown = $state(false);
  let width = $state(400);
  let mixed = $state('b');
  let natural = $state(0);
  let unread = $state(0);
  let turned = $state(false);
  const edit: TabsProps['onedit'] = (target, action) => {
    if (action === 'remove') files = files.filter((file) => file.key !== target);
    else {
      active = `${next++}`;
      files = [...files, { key: active, label: `File ${active}`, children: `Text ${active}` }];
    }
  };

  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

<main>
  {#each types as type (type)}
    {#each sizes as size (size)}
      <div class="box"><Tabs data-testid="{type}-{size}" {type} {size} items={three} /></div>
    {/each}
    {#each sides as side (side)}
      <div class="box"><Tabs data-testid="{type}-{side}" {type} tabPlacement={side} items={three} /></div>
    {/each}
  {/each}
  <div class="box"><Tabs data-testid="centered" centered items={three} /></div>
  <div class="box"><Tabs data-testid="plain-bar" tabBarStyle="border-bottom: none; margin-bottom: 0" items={three} /></div>
  <div class="box">
    <Tabs
      data-testid="mixed"
      bind:activeKey={mixed}
      items={[
        { key: 'a', label: 'A', children: 'One' },
        { key: 'b', label: 'A much longer label', children: 'Two' },
        { key: 'c', label: 'C', children: 'Three', disabled: true }
      ]}
    />
  </div>
  <div class="box"><Tabs data-testid="still" animated={false} items={three} /></div>
  <div class="box"><Tabs data-testid="strip" indicator={{ size: (origin) => origin / 2, align: 'end' }} items={three} /></div>

  <div style="width: {width}px">
    <Tabs data-testid="many" items={many} ontabscroll={({ direction }) => scrolls.push(direction)} />
  </div>
  <output data-testid="scrolls">{scrolls[scrolls.length - 1]}</output>
  <button type="button" onclick={() => (width = 1600)}>widen</button>
  <div style="width: 400px"><Tabs data-testid="far" centered activeKey="15" items={many} /></div>
  <div dir="rtl" style="width: 400px"><Tabs data-testid="rtl" items={many} ontabscroll={({ direction }) => scrolls.push(`rtl ${direction}`)} /></div>
  <div style="width: 400px"><Tabs data-testid="column" tabPlacement="start" activeKey="9" items={many} style="height: 200px" ontabscroll={({ direction }) => scrolls.push(`column ${direction}`)} /></div>
  <div class="box"><Tabs data-testid="files" type="editable-card" bind:activeKey={active} items={files} onedit={edit} /></div>
  <div class="box"><Tabs data-testid="files-column" type="editable-card" tabPlacement="start" items={three} /></div>
  <div style="width: 400px"><Tabs data-testid="files-many" type="editable-card" items={many} /></div>
  <button type="button" onclick={() => (shown = true)}>show</button>
  <div style="width: 400px; display: {shown ? 'block' : 'none'}"><Tabs data-testid="late" activeKey="12" items={many} /></div>
  <!-- As wide as its tabs, with a fraction of a pixel (react-component/tabs issue 1027). -->
  <div style="display: flex">
    <div data-testid="natural" style="flex: none; zoom: 1.01" bind:clientWidth={natural}>
      <Tabs items={[{ key: 'a', label: 'Overview.' }, { key: 'b', label: 'Details, all' }, { key: 'c', label: 'Wide' }]} />
    </div>
  </div>
  <div style="display: flex; gap: 8px; width: 600px"><Tabs data-testid="in-row" centered items={three} /></div>
  <div style="display: flex; gap: 8px; width: 600px"><Tabs data-testid="beside" items={many} /><button type="button" style="flex: none">beside</button></div>
  <div style="width: 320px">
    <Tabs data-testid="long-extra" items={three} tabBarExtraContent={{ left: 'A text that is longer than the bar', right: 'Another text that is longer than the bar' }} />
  </div>
  <div class="box"><Tabs data-testid="huge-strip" items={three} indicator={{ size: 100000 }} /></div>
  <div style="width: 320px">
    <Tabs data-testid="long-icons" type="editable-card" items={three} addIcon="A text that is longer than the whole bar of this scene" removeIcon="A long text" />
  </div>
  <button type="button" onclick={() => unread++}>message</button>
  <div style="width: 400px">
    <Tabs data-testid="counter" items={many.map((tab) => (tab.key === '1' ? { ...tab, label: `Tab 1 (${unread})` } : { ...tab }))} />
  </div>
  <!-- A column of a page with no `min-width: 0`, in a box as wide as a phone. -->
  <div data-testid="page-column" style="display: flex; width: 340px">
    <div style="flex: none; width: 60px">side</div>
    <div style="flex: 1"><Tabs data-testid="in-column" items={many} /></div>
  </div>
  <div data-testid="page-grid" style="display: grid; width: 340px">
    <div><Tabs data-testid="in-grid" type="editable-card" items={many} /></div>
  </div>
  <button type="button" onclick={() => (turned = !turned)}>turn</button>
  <div style="width: 340px">
    <Tabs data-testid="turned" tabPlacement={turned ? 'start' : 'top'} activeKey="15" items={many} style="max-height: 220px" />
  </div>
  <div style="height: 1500px"></div>
</main>

<style>
  main {
    display: grid;
    gap: 24px;
    justify-items: start;
    padding: 16px;
  }

  .box {
    width: 600px;
  }
</style>
