<script lang="ts">
  import { Input, TabPane, Tabs } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">by default a panel keeps its state</span>
    <Tabs aria-label="Kept panels">
      <TabPane key="a" label="Draft">
        <Input placeholder="Type and change the tab" aria-label="Draft" />
      </TabPane>
      <TabPane key="b" label="Help">The text of the draft is still there.</TabPane>
    </Tabs>
  </div>
  <div class="field">
    <span class="caption">destroyOnHidden, and a panel that fades in</span>
    <Tabs destroyOnHidden animated aria-label="Removed panels">
      <TabPane key="a" label="Draft">
        <Input placeholder="Type and change the tab" aria-label="Lost draft" />
      </TabPane>
      <TabPane key="b" label="Help">The text of the draft is gone.</TabPane>
    </Tabs>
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
