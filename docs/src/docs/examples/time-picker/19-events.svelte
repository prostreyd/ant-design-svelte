<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  let log = $state<string[]>([]);
  const note = (line: string) => (log = [line, ...log].slice(0, 4));
</script>

<div class="stack">
  <div class="field">
    <TimePicker
      aria-label="Watched time"
      onchange={(_, text) => note(`onchange: ${text || 'empty'}`)}
      onclear={() => note('onclear')}
      onfocus={() => note('onfocus')}
      onblur={() => note('onblur')}
    />
    <ul class="log" aria-live="polite">
      {#each log as line, index (index)}
        <li>{line}</li>
      {/each}
    </ul>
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

  .log {
    min-height: 5.5em;
    margin: 0;
    padding-inline-start: 18px;
  }
</style>
