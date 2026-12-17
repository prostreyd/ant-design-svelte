<script lang="ts">
  import { TabPane, Tabs } from 'svelte-ant-design';
</script>

<Tabs
  classNames={{ content: 'my-panel' }}
  styles={{
    item: { 'font-weight': 600 },
    indicator: { height: '4px', 'border-radius': '2px' },
    body: { padding: '12px', border: '1px dashed var(--ads-color-border)', 'border-radius': '8px' }
  }}
  aria-label="Styled tabs"
>
  <TabPane key="a" label="First">Content of the first tab.</TabPane>
  <TabPane key="b" label="Second">Content of the second tab.</TabPane>
</Tabs>

<style>
  :global(.my-panel) {
    font-style: italic;
  }
</style>
