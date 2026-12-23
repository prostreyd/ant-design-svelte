<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="page">
    <Alert banner title="Maintenance tonight from 23:00 to 23:30" closable />
    <p>Orders</p>
  </div>
  <div class="page">
    <Alert banner type="info" showIcon={false} title="Free delivery until Sunday" />
    <p>Catalog</p>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .page {
    overflow: hidden;
    border: 1px solid var(--ads-color-border);
    border-radius: 8px;
  }

  p {
    margin: 0;
    padding: 16px 12px;
  }
</style>
