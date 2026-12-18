<script lang="ts">
  import { Card, CardMeta } from 'svelte-ant-design';
</script>

<div class="box">
  <Card
    title="Ticket"
    extra="Row 5, seat 12"
    actions={['Keep it until the end']}
    classNames={{ root: 'ticket' }}
    styles={{
      header: { background: 'var(--ads-color-bg-text-hover)' },
      title: { 'letter-spacing': '0.08em' },
      extra: { 'font-style': 'italic' },
      actions: { 'border-block-start-style': 'dashed' }
    }}
  >
    <CardMeta
      title="Evening of short films"
      description="Friday at 19:30"
      classNames={{ title: 'film' }}
      styles={{ description: { 'font-weight': 600 } }}
    />
  </Card>
</div>

<style>
  .box {
    width: 100%;
    max-width: 360px;
  }

  .box :global(.ticket) {
    border-style: dashed;
  }

  .box :global(.film) {
    font-family: Georgia, serif;
  }
</style>
