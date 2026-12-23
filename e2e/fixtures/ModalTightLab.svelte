<script lang="ts">
  /* Dialogs with texts longer than their room (`/#modal-tight`). */
  import { Modal, modal } from '$lib';

  const LONG = 'A very long text that does not fit in the dialog of any phone and goes on, word after word, to the next line';
  let open = $state(false);
</script>

<button type="button" onclick={() => (open = true)}>dialog</button>
<button
  type="button"
  onclick={() => modal.confirm({ title: LONG, content: LONG, icon: LONG, okText: LONG, cancelText: LONG, closable: true })}
>static</button>
<button type="button" onclick={() => modal.info({ content: LONG, closable: true })}>text</button>

<Modal bind:open title={LONG} okText={LONG} cancelText={LONG}>Text</Modal>
