<script lang="ts">
  import { Tabs, type TabItem, type TabsEditHandler } from 'svelte-ant-design';

  let count = 2;
  let items = $state<TabItem[]>([
    { key: 'home', label: 'Home', children: 'This tab cannot be closed.', closable: false },
    { key: '1', label: 'File 1', children: 'Text of file 1.' },
    { key: '2', label: 'File 2', children: 'Text of file 2.' }
  ]);
  let activeKey = $state('home');

  const onedit: TabsEditHandler = (target, action) => {
    if (action === 'add') {
      activeKey = String(++count);
      items = [...items, { key: activeKey, label: `File ${count}`, children: `Text of file ${count}.` }];
    } else {
      items = items.filter((item) => item.key !== target);
    }
  };
</script>

<Tabs type="editable-card" {items} bind:activeKey {onedit} aria-label="Files" />
