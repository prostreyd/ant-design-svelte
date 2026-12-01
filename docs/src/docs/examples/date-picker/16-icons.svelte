<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">prefix and suffix</span>
    <DatePicker aria-label="Flight" prefix="From" suffix="✈" />
  </div>
  <div class="field">
    <span class="caption">suffix=null: no icon</span>
    <DatePicker aria-label="No icon" suffix={null} />
  </div>
  <div class="field">
    <span class="caption">prevIcon, nextIcon, superPrevIcon, superNextIcon</span>
    <DatePicker aria-label="Own arrows">
      {#snippet prevIcon()}‹{/snippet}
      {#snippet nextIcon()}›{/snippet}
      {#snippet superPrevIcon()}«{/snippet}
      {#snippet superNextIcon()}»{/snippet}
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
</style>
