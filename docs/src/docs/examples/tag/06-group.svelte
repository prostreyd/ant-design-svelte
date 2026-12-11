<script lang="ts">
  import { CheckableTagGroup } from 'svelte-ant-design';

  const options = ['Movies', 'Books', 'Music', 'Sports'];
  // Each group has its own value.
  let one = $state<string | number | Array<string | number> | null>('Books');
  let many = $state<string | number | Array<string | number> | null>(['Movies', 'Music']);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">One value</span>
    <CheckableTagGroup aria-label="Favorite" {options} bind:value={one} />
    <span class="status" role="status">value: {JSON.stringify(one)}</span>
  </div>
  <div class="field">
    <span class="caption">multiple</span>
    <CheckableTagGroup aria-label="Interests" {options} multiple bind:value={many} />
    <span class="status" role="status">value: {JSON.stringify(many)}</span>
  </div>
  <div class="field">
    <span class="caption">disabled</span>
    <CheckableTagGroup aria-label="Locked" {options} value="Music" disabled />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 20px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
  }

  .caption,
  .status {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
