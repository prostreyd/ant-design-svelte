<script lang="ts">
  import { Button, Popconfirm, Switch } from 'svelte-ant-design';

  let fails = $state(false);
  let keepOpen = $state(false);
  let said = $state('');

  // OK waits for this Promise: it loads meanwhile, a resolve closes the question, a reject keeps it open.
  function send(): Promise<void> {
    said = 'sending…';
    return new Promise((resolve, reject) =>
      setTimeout(() => {
        if (fails) {
          said = 'the server refused: try again or cancel';
          reject(new Error('refused'));
        } else {
          said = 'sent';
          resolve();
        }
      }, 1500)
    );
  }
</script>

<div class="field">
  <span class="caption">onconfirm returns a Promise; closeWhilePending</span>
  <label class="row"><Switch bind:checked={fails} /> The server refuses</label>
  <!-- closeWhilePending={false}: while OK waits, a press outside and Escape leave the question open; Cancel still closes it. -->
  <label class="row"><Switch bind:checked={keepOpen} /> Keep it open while waiting</label>
  <Popconfirm
    title="Send the report?"
    description="It goes to the whole team."
    onconfirm={send}
    oncancel={() => (said = 'not sent')}
    closeWhilePending={!keepOpen}
  >
    <Button type="primary">Send</Button>
  </Popconfirm>
  <span class="output" role="status">{said}</span>
</div>

<style>
  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
