<script lang="ts">
  import { Button, DatePicker, type PanelMode } from 'svelte-ant-design';

  let open = $state(false);
  let shownPeriod = $state(new Date(2026, 5, 1));
  let moved = $state('');
  let opened = $state(0);
  let box = $state<HTMLDivElement>();

  const describe = (value: Date, mode: PanelMode) => `${mode} panel, ${value.getFullYear()}-${value.getMonth() + 1}`;
</script>

<div class="stack">
  <div class="field">
    <span class="caption">open and pickerValue held by the page</span>
    <DatePicker
      aria-label="Controlled panel"
      bind:open
      bind:pickerValue={shownPeriod}
      onpanelchange={(value, mode) => (moved = describe(value, mode))}
      onopenchange={(next) => next && opened++}
    />
    <Button onclick={() => (open = true)}>Open the panel</Button>
    <span role="status">Opened {opened} {opened === 1 ? 'time' : 'times'}{moved ? `, moved to the ${moved}` : ''}</span>
  </div>
  <div class="field">
    <span class="caption">showWeek and placement="bottomRight"</span>
    <DatePicker aria-label="With week numbers" showWeek placement="bottomRight" />
  </div>
  <div class="field">
    <span class="caption">mode="year": the panel stays on the years</span>
    <DatePicker aria-label="Years only panel" mode="year" />
  </div>
  <div class="field">
    <span class="caption">container: the panel is drawn inside the box</span>
    <div class="box" bind:this={box}>
      <DatePicker aria-label="Inside the box" container={() => box ?? document.body} />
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
    width: min(280px, 100%);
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
