<script lang="ts">
  import { DatePicker, Switch } from 'svelte-ant-design';

  const days = (count: number) => Array.from({ length: count }, (_, index) => new Date(2026, 0, 5 + index * 2));

  let dates = $state<Date[]>(days(2));
  let sorted = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">multiple, order={sorted}</span>
    <label class="row"><Switch
      bind:checked={sorted}
      aria-label="Keep the dates sorted"
    /> order</label>
    <DatePicker aria-label="Training days" multiple order={sorted} bind:value={dates} />
    <span role="status">{dates.length} chosen</span>
  </div>
  <div class="field">
    <span class="caption">maxTagCount=2, maxTagPlaceholder</span>
    <DatePicker aria-label="Two tags" multiple maxTagCount={2} value={days(5)}>
      {#snippet maxTagPlaceholder(omitted)}and {omitted.length} more{/snippet}
    </DatePicker>
  </div>
  <div class="field">
    <span class="caption">maxTagCount="responsive": one row</span>
    <DatePicker aria-label="One row" multiple maxTagCount="responsive" value={days(8)} />
  </div>
  <div class="field">
    <span class="caption">tagRender</span>
    <DatePicker aria-label="Own tags" multiple format="D MMM" value={days(3)}>
      {#snippet tagRender({ label, closable, onclose })}
        <button
          type="button"
          class="chip"
          disabled={!closable}
          onclick={onclose}
          aria-label="Remove {label}"
        >
          {label} ×
        </button>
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
    width: min(300px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .chip {
    margin-inline-end: 4px;
    padding: 0 6px;
    border: 1px solid var(--ads-color-primary);
    border-radius: 10px;
    background: none;
    color: var(--ads-color-text);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }
</style>
