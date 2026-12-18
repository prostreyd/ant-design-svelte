<script lang="ts">
  import { Card } from 'svelte-ant-design';
</script>

<div class="page">
  <Card title="Storage" variant="borderless">12 of 50 GB are used.</Card>
</div>

<style>
  .page {
    box-sizing: border-box;
    width: 100%;
    padding: 24px;
    border-radius: 8px;
    background: var(--ads-color-bg-text-hover);
  }
</style>
