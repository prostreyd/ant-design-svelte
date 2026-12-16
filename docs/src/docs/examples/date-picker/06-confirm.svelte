<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  let value = $state<Date | null>(null);
  let confirmed = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">needConfirm, onok, extraFooter</span>
    <DatePicker
      aria-label="Delivery day"
      needConfirm
      extraFooter="Deliveries take two working days"
      bind:value
      onok={(date) => (confirmed = date.toDateString())}
    />
    {#if confirmed}
      <span role="status">Confirmed: {confirmed}</span>
    {/if}
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
    width: min(280px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
