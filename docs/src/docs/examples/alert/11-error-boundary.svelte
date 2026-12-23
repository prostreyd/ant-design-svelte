<script lang="ts">
  import { AlertErrorBoundary, Button } from 'svelte-ant-design';

  let answer = $state('{"orders": 48}');
  let drawAgain = $state<() => void>();

  function load() {
    answer = '{"orders": 48}';
    drawAgain?.();
    drawAgain = undefined;
  }

  let guests = $state<string[] | null>(['Anna', 'Omar']);

  function nameAll(list: string[] | null): string {
    if (!list) throw new Error('The guest list is empty');
    return list.join(', ');
  }
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Own texts; onerror gives a function that draws the content again</span>
    <AlertErrorBoundary
      title="The report could not be shown"
      description="The server sent something that is not a report."
      onerror={(_, reset) => (drawAgain = reset)}
    >
      <p>Orders today: {JSON.parse(answer).orders}</p>
    </AlertErrorBoundary>
    {#if drawAgain}
      <Button size="small" onclick={load}>Load again</Button>
    {:else}
      <Button size="small" onclick={() => (answer = 'Bad gateway')}>Break the report</Button>
    {/if}
  </div>
  <div class="field">
    <span class="caption">Without texts the title is the message of the error</span>
    <AlertErrorBoundary>
      <p>Guests: {nameAll(guests)}</p>
    </AlertErrorBoundary>
    <Button size="small" disabled={guests === null} onclick={() => (guests = null)}>
      Lose the list
    </Button>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .field > :global(.ads-alert) {
    justify-self: stretch;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  p {
    margin: 0;
  }
</style>
