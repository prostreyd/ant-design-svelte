<script lang="ts">
  import { onMount } from 'svelte';
  import { Button, Popconfirm, type PopoverPlacement } from '$lib';

  // The lab of the Popconfirm (specs/popconfirm.md). `window.__popconfirmLab.set(patch)` changes the state of the page;
  // `window.__popconfirmLab.settle(ok)` settles the Promise the async OK waits for.
  let state = $state({
    open: false,
    placement: 'top' as PopoverPlacement,
    description: 'It cannot be undone.' as string | undefined,
    showCancel: true,
    okLabel: 'OK',
    closeWhilePending: true
  });
  let answers = $state<string[]>([]);
  let asyncOpen = $state(false);
  let pending: { resolve: () => void; reject: () => void } | null = null;

  onMount(() => {
    (window as unknown as { __popconfirmLab: unknown }).__popconfirmLab = {
      set(patch: Partial<typeof state>) {
        Object.assign(state, patch);
      },
      settle(ok: boolean) {
        if (ok) pending?.resolve();
        else pending?.reject();
        pending = null;
      }
    };
  });

  function waitForTest(): Promise<void> {
    return new Promise<void>((resolve, reject) => (pending = { resolve, reject })).catch(() => {
      answers.push('rejected');
      throw new Error('rejected');
    });
  }
</script>

<main style="padding: 200px 120px 60px; display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap">
  <Button data-testid="before">Before</Button>
  <Popconfirm
    bind:open={state.open}
    title="Delete the task?"
    description={state.description}
    placement={state.placement}
    showCancel={state.showCancel}
    okText={state.okLabel}
    onconfirm={() => answers.push('ok')}
    oncancel={() => answers.push('cancel')}
  >
    <Button danger data-testid="main">Delete</Button>
  </Popconfirm>
  <Button data-testid="neighbor">Neighbor</Button>

  <Popconfirm title="Save the changes?" bind:open={asyncOpen} onconfirm={waitForTest} closeWhilePending={state.closeWhilePending}>
    <Button data-testid="async">Save</Button>
  </Popconfirm>
  <Button data-testid="after-async">After save</Button>

  <output data-testid="answers">{answers.join(',')}</output>
</main>
