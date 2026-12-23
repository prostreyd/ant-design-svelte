<script lang="ts">
  import { Button, TimePicker } from 'svelte-ant-design';

  let open = $state(false);
  let opened = $state(0);
  let box = $state<HTMLDivElement>();
</script>

<div class="stack">
  <div class="field">
    <span class="caption">open held by the page</span>
    <TimePicker aria-label="Controlled panel" bind:open onopenchange={(next) => next && opened++} />
    <Button onclick={() => (open = true)}>Open the panel</Button>
    <span role="status">Opened by the field {opened} {opened === 1 ? 'time' : 'times'}</span>
  </div>
  <div class="field">
    <span class="caption">placement="topRight"</span>
    <TimePicker aria-label="Above the field" placement="topRight" />
  </div>
  <div class="field">
    <span class="caption">container: the panel is drawn inside the box</span>
    <div class="box" bind:this={box}>
      <TimePicker aria-label="Inside the box" container={() => box ?? document.body} />
    </div>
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

  .box {
    position: relative;
    justify-self: stretch;
    padding: 12px;
    border: 1px dashed var(--ads-color-border);
  }
</style>
