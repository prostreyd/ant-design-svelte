<script lang="ts">
  import { Empty } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <Empty />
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
</style>
