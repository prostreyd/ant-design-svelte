<script lang="ts">
  import { Card, CardMeta } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">a text is cut, a long corner wraps</span>
    <Card
      title="The quarterly meeting of the gardeners"
      extra="Thursday, 14 May, from 18 to 20, in the greenhouse"
    >
      Bring seeds to exchange.
    </Card>
  </div>
  <div class="field">
    <span class="caption">a snippet is shown whole</span>
    <Card>
      {#snippet title()}
        <h3>The quarterly meeting of the gardeners of the old town</h3>
      {/snippet}
      <CardMeta description="In the greenhouse">
        {#snippet title()}
          <h4>Seeds, seedlings and what to plant before the first of June</h4>
        {/snippet}
      </CardMeta>
    </Card>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
