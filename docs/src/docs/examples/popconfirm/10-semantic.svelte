<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';
</script>

<!-- Classes and inline styles for the seven parts. Property names are kebab-case; a token set on root reaches the arrow. -->
<div class="field">
  <span class="caption">classNames, styles</span>
  <Popconfirm
    title="Delete the task?"
    description="It cannot be undone."
    classNames={{ root: 'my-confirm', arrow: 'my-confirm-arrow' }}
    styles={{
      // A light card in both themes: its text color is set with it, or the dark theme would draw light text on it.
      root: { '--ads-popover-bg': '#fff7e6', '--ads-popover-color': 'rgba(0, 0, 0, 0.88)' },
      container: { 'border-inline-start': '3px solid #fa8c16' },
      icon: { color: '#fa541c' },
      title: { color: '#ad4e00' },
      content: { 'font-style': 'italic' },
      buttons: { 'justify-content': 'center' }
    }}
  >
    <Button>Styled</Button>
  </Popconfirm>
</div>

<style>
  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
