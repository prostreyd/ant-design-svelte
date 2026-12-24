<script lang="ts">
  import { Button } from 'svelte-ant-design';
</script>

<!-- The text has a color of its own at rest and under the pointer; the border does not change. -->
<Button
  style="--ads-button-color: var(--ads-button-purple-text); --ads-button-color-hover: var(--ads-button-magenta-text)"
>
  Add to favorites
</Button>

<!-- Set on a parent, it reaches every button inside. A disabled one stays gray. -->
<div class="toolbar">
  <Button type="text">Reply</Button>
  <Button type="text">Forward</Button>
  <Button type="text" disabled>Undo</Button>
</div>

<style>
  .toolbar {
    --ads-button-color: var(--ads-button-green-text);
  }
</style>
