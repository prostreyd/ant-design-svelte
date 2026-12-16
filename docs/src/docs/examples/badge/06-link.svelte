<script lang="ts">
  import { Badge, Button } from 'svelte-ant-design';

  let unread = $state(5);
</script>

<div class="stack">
  <!-- The title is read instead of the number: "Inbox 5 unread messages". -->
  <div class="field">
    <span class="caption">In a link, with a title</span>
    <a href="#example-link">
      <Badge count={5} title="5 unread messages">
        <span class="text">Inbox</span>
      </Badge>
    </a>
  </div>
  <div class="field">
    <span class="caption">In a link, title is null: no tooltip</span>
    <a href="#example-link">
      <Badge count={5} title={null}>
        <span class="text">Archive</span>
      </Badge>
    </a>
  </div>
  <div class="field">
    <span class="caption">On a button</span>
    <Badge count={unread}>
      <Button onclick={() => (unread = 0)}>Read all</Button>
    </Badge>
    <span class="status" role="status">unread: {unread}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 24px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 14px;
    max-width: 100%;
  }

  .caption,
  .status {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .text {
    display: inline-block;
    padding-inline-end: 12px;
    line-height: 22px;
  }
</style>
