<script lang="ts">
  /* Dialogs with texts longer than their room (`/#modal-tight`). */
  import { Input, Modal, modal } from '$lib';

  const LONG = 'A very long text that does not fit in the dialog of any phone and goes on, word after word, to the next line';
  let open = $state(false);
  let untitled = $state<'text' | 'field' | 'short' | undefined>();
  let rtl = $state(false);
</script>

<button type="button" onclick={() => (open = true)}>dialog</button>
<button
  type="button"
  onclick={() => modal.confirm({ title: LONG, content: LONG, icon: LONG, okText: LONG, cancelText: LONG, closable: true })}
>static</button>
<button type="button" onclick={() => modal.info({ content: LONG, closable: true })}>text</button>

<Modal bind:open title={LONG} okText={LONG} cancelText={LONG}>Text</Modal>

<!-- No title: the content starts beside the close button. -->
<button type="button" onclick={() => (untitled = 'text')}>untitled text</button>
<button type="button" onclick={() => (untitled = 'field')}>untitled field</button>
<button type="button" onclick={() => (untitled = 'short')}>untitled short</button>
<button type="button" onclick={() => (rtl = !rtl)}>rtl</button>
<Modal bind:open={() => untitled !== undefined, () => (untitled = undefined)} aria-label="No title" styles={{ content: { direction: rtl ? 'rtl' : 'ltr' } }}>
  {#if untitled === 'field'}<Input aria-label="Name" />{:else if untitled === 'short'}<div>Delete the project?</div>{:else}<div data-testid="untitled">{LONG} {LONG}</div>{/if}
</Modal>
