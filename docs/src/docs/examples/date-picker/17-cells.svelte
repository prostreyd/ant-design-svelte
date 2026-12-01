<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const payday = (date: Date) => date.getDate() === 5 || date.getDate() === 20;
</script>

<div class="stack">
  <div class="field">
    <span class="caption">cellRender: the paydays are underlined</span>
    <DatePicker aria-label="Payday">
      {#snippet cellRender({ date, type, inView, text })}
        <span class:payday={type === 'date' && inView && payday(date)}>{text}</span>
      {/snippet}
    </DatePicker>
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

  .payday {
    text-decoration: underline 2px var(--ads-color-primary);
    text-underline-offset: 3px;
  }
</style>
