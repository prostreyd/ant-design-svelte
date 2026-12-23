<script lang="ts">
  import { flushSync, type ComponentProps } from 'svelte';
  import { Alert, AlertErrorBoundary, Button } from '$lib';

  // The lab of the Alert (specs/alert.md): the test hands over the props, the width and direction of the host, the actions
  // (none, a small button, a default one, two of them) and what the alert stands in; `failure` draws an
  // AlertErrorBoundary whose content throws an error with this message and stack. A new scene draws a new alert.
  type Lab = {
    props: ComponentProps<typeof Alert>;
    actions?: 'small' | 'default' | 'two';
    width?: number;
    dir?: 'ltr' | 'rtl';
    place?: 'block' | 'flex' | 'column';
    failure?: { message: string; stack: string; title?: string };
  };

  let lab = $state.raw<Lab>({ props: {} });
  let log = $state<string[]>([]);
  let scene = $state(0);

  const api = {
    set(next: Lab) {
      lab = next;
      log = [];
      scene += 1;
      flushSync();
    }
  };
  function fail(failure: { message: string; stack: string }): string {
    throw Object.assign(new Error(failure.message), { stack: failure.stack });
  }
  (window as unknown as { __alertLab: typeof api }).__alertLab = api;
  document.body.style.background = 'var(--ads-color-bg-container)';
</script>

{#snippet action()}
  <Button size={lab.actions === 'default' ? 'medium' : 'small'} data-testid="action">Undo</Button>
  {#if lab.actions === 'two'}<Button size="small">Details</Button>{/if}
{/snippet}

<div data-testid="host" class="host {lab.place ?? 'block'}" dir={lab.dir} style:width="{lab.width ?? 400}px">
  {#key scene}
    {#if lab.failure}
      <AlertErrorBoundary title={lab.failure.title}>{fail(lab.failure)}</AlertErrorBoundary>
    {:else}
      <Alert
        data-testid="alert"
        action={lab.actions ? action : undefined}
        onclose={() => log.push('close')}
        onafterclose={() => log.push('after')}
        {...lab.props}
      />
    {/if}
  {/key}
  <p data-testid="after">After</p>
</div>
<output data-testid="log">{log.join(' ')}</output>

<style>
  .host {
    margin: 24px;
  }

  .flex {
    display: flex;
  }

  .column {
    display: flex;
    flex-direction: column;
    height: 60px;
  }

  p {
    margin: 0;
  }
</style>
