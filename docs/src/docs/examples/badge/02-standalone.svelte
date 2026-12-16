<script lang="ts">
  import { Badge, Switch } from 'svelte-ant-design';

  let shown = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">In a line of text</span>
    <span>Messages <Badge count={25} /> and drafts <Badge count={4} color="gold" /></span>
  </div>
  <div class="field">
    <span class="caption">Shown by the switch</span>
    <div class="row">
      <Switch bind:checked={shown} aria-label="Show the numbers" />
      <Badge count={shown ? 11 : 0} showZero color="#faad14" />
      <Badge count={shown ? 25 : 0} />
      <Badge count={shown ? 109 : 0} color="#52c41a" />
    </div>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 24px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 14px;
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
    max-width: 100%;
  }
</style>
