<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">cellRender: the full quarters are marked; extraFooter as a text</span>
    <TimePicker aria-label="Quarter" format="HH:mm" extraFooter="Times of the local zone">
      {#snippet cellRender({ column, value, text })}
        <span class:quarter={column === 'minute' && value % 15 === 0}>{text}</span>
      {/snippet}
    </TimePicker>
  </div>
  <div class="field">
    <span class="caption">extraFooter as a snippet</span>
    <TimePicker aria-label="With a note">
      {#snippet extraFooter()}
        <strong>Closed on Sundays</strong>
      {/snippet}
    </TimePicker>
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
    width: min(240px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .quarter {
    text-decoration: underline 2px var(--ads-color-primary);
    text-underline-offset: 3px;
  }
</style>
