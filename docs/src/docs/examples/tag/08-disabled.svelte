<script lang="ts">
  import { CheckableTag, Tag } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Tag</span>
    <div class="row">
      <Tag disabled>Basic</Tag>
      <Tag disabled closable>Closable</Tag>
      <Tag disabled color="red" variant="solid">Solid</Tag>
      <Tag disabled variant="outlined">Outlined</Tag>
    </div>
  </div>
  <div class="field">
    <span class="caption">Link</span>
    <Tag disabled href="https://github.com/prostreyd/ant-design-svelte">Link</Tag>
  </div>
  <div class="field">
    <span class="caption">CheckableTag</span>
    <div class="row">
      <CheckableTag disabled>Unchecked</CheckableTag>
      <CheckableTag disabled checked>Checked</CheckableTag>
    </div>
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
</style>
