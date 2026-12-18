<script lang="ts">
  import { Pagination, Switch } from 'svelte-ant-design';

  let many = $state(false);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">hideOnSinglePage: nothing is drawn while one page holds everything</span>
    <div class="row">
      <Switch bind:checked={many} aria-label="More than one page" />
      <span>{many ? '25 items' : '5 items'}</span>
    </div>
    <div class="slot">
      <Pagination
        hideOnSinglePage
        total={many ? 25 : 5}
        aria-label="Pagination that hides on one page"
      />
    </div>
  </div>

  <div class="field">
    <span class="caption">showTitle=&#123;false&#125;: no native tooltips</span>
    <Pagination showTitle={false} total={50} aria-label="Pagination without tooltips" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
    max-width: 100%;
  }

  .field {
    display: grid;
    /* The column is as wide as the field, so a row that does not wrap scrolls and the texts still wrap. */
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
    overflow-x: auto;
    padding: 4px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  /* Keeps the room of a row, so that nothing below moves. */
  .slot {
    min-height: 32px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
