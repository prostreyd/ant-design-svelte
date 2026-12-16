<script lang="ts">
  import { Tag } from 'svelte-ant-design';
  import { StarOutlined } from 'svelte-ant-design/icons';
</script>

<div class="stack">
  <!-- classNames and styles address the parts; a style of the root comes after the color, so it can change it. -->
  <div class="field">
    <span class="caption">classNames, styles</span>
    <Tag
      closable
      color="geekblue"
      classNames={{ content: 'tag-name' }}
      styles={{ root: { 'border-radius': '11px' }, icon: { color: 'var(--ads-tag-gold-color)' }, close: { 'font-size': '12px' } }}
    >
      {#snippet icon()}
        <StarOutlined />
      {/snippet}
      Ant Design
    </Tag>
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

  /* The class of a part is set on an element of the Tag, so the rule reaches it through :global. */
  .stack :global(.tag-name) {
    font-weight: 600;
  }
</style>
