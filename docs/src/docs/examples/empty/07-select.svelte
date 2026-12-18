<script lang="ts">
  import { Select } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">A Select with no options shows the simple Empty</span>
    <Select
      aria-label="Nothing to choose"
      placeholder="Open me"
      options={[]}
      style="width: 220px"
    />
  </div>

  <div class="field">
    <span class="caption">notFoundContent replaces it</span>
    <Select
      aria-label="Own empty text"
      placeholder="Open me"
      options={[]}
      notFoundContent="Nobody here"
      style="width: 220px"
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    justify-items: center;
    gap: 8px;
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    text-align: center;
  }
</style>
