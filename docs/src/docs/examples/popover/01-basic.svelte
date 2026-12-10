<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

{#snippet content()}
  <p class="line">Content of the card.</p>
  <p class="line">It can hold <a href="#basic">links</a> and buttons.</p>
{/snippet}

<!-- The child is one element. Hover it, or press Tab to focus it: both show the card, and the next Tab goes into it. -->
<Popover title="Title" {content}>
  <Button type="primary">Hover me</Button>
</Popover>

<style>
  .line {
    margin: 0;
  }
</style>
