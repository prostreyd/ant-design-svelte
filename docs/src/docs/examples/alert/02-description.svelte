<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <Alert
    type="error"
    showIcon
    title="The card was declined"
    description="Your bank did not approve the payment. Try another card, or call the bank and pay again."
  />
  <Alert title="Your address is saved">
    {#snippet description()}
      We use it for the next order too. You can change it in
      <a href="#examples">your profile</a>.
    {/snippet}
  </Alert>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  a {
    text-decoration: underline;
  }
</style>
