<script lang="ts">
  import { Tag } from 'svelte-ant-design';

  let last = $state('no tag closed yet');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Text</span>
    <Tag>Tag 1</Tag>
  </div>
  <div class="field">
    <span class="caption">href: a link</span>
    <Tag href="https://github.com/prostreyd/ant-design-svelte" target="_blank">Link</Tag>
  </div>
  <!-- The cross removes the tag; onClose hears it first. -->
  <div class="field">
    <span class="caption">closable</span>
    <Tag closable onClose={() => (last = 'onClose: Tag 2')}>Tag 2</Tag>
    <span class="status" role="status">{last}</span>
  </div>
  <!-- event.preventDefault() keeps the tag where it is. -->
  <div class="field">
    <span class="caption">closable, onClose calls preventDefault</span>
    <Tag closable onClose={(event) => event.preventDefault()}>Prevent Default</Tag>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 20px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
  }

  .caption,
  .status {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
