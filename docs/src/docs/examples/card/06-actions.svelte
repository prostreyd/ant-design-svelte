<script lang="ts">
  import { Button, Card } from 'svelte-ant-design';

  const messages = [
    { title: 'Leave request', text: 'Peter asks for five days in May.', actions: ['Approve', 'Refuse'] },
    { title: 'New invoice', text: 'Paper for the office, 42 euros.', actions: ['Pay'] }
  ];
  let last = $state('');
</script>

<div class="field">
  {#each messages as message (message.title)}
    {#snippet action(index: number)}
      <Button
        type="text"
        block
        onclick={() => (last = `${message.title}: ${message.actions[index]}`)}
      >
        {message.actions[index]}
      </Button>
    {/snippet}
    <Card
      size="small"
      title={message.title}
      actions={message.actions.map(() => action)}
    >
      {message.text}
    </Card>
  {/each}
  <span role="status">{last}</span>
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    width: 100%;
    max-width: 360px;
  }

  [role='status'] {
    min-height: 22px;
  }
</style>
