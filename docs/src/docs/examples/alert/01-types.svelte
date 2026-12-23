<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <Alert type="success" showIcon title="Your order is paid" />
  <Alert type="info" showIcon title="Delivery takes two to four days" />
  <Alert type="warning" showIcon title="Only two seats are left at this price" />
  <Alert type="error" showIcon title="The card was declined" />
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }
</style>
