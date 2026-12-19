<script lang="ts">
  import { Button, ConfigProvider, MessageHost, ModalHost, message, modal } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';

  let answer = $state('');

  async function ask() {
    answer = (await modal.confirm({ title: 'Удалить черновик?', content: 'Его нельзя будет вернуть.' })) ? 'OK' : 'Cancel';
  }
</script>

<!-- The hosts stand inside the provider: the dialogs and messages of modal.* and message.* take its settings. -->
<ConfigProvider locale={ru} theme={{ token: { colorPrimary: '#722ed1' } }}>
  <ModalHost />
  <MessageHost />
  <div class="stack">
    <div class="field">
      <span class="caption">modal.confirm(): the buttons say ОК and Отмена</span>
      <Button onclick={ask}>Delete the draft</Button>
      {#if answer}
        <span role="status">Pressed: {answer}</span>
      {/if}
    </div>
    <div class="field">
      <span class="caption">message.success()</span>
      <Button onclick={() => message.success('Черновик сохранён')}>Save</Button>
    </div>
  </div>
</ConfigProvider>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
