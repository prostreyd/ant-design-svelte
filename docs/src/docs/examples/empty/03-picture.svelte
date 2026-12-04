<script lang="ts">
  import { Empty } from 'svelte-ant-design';
  import { SmileOutlined } from 'svelte-ant-design/icons';

  // A picture of one's own as the address of an image. Here the image is written into the address itself.
  const box = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" fill="none" stroke="#8c8c8c" stroke-width="3" stroke-linejoin="round"><path d="M20 38h80v50H20zM12 20h96v18H12zM48 54h24"/></svg>'
  )}`;
</script>

<div class="stack">
  <div class="field">
    <span class="caption">image: the address of an image</span>
    <Empty image={box} description="The box is empty" />
  </div>

  <div class="field">
    <span class="caption">image: a snippet, here an icon</span>
    <Empty description="Nothing to be glad about yet">
      {#snippet image()}
        <SmileOutlined label="" style="font-size: 64px" />
      {/snippet}
    </Empty>
  </div>

  <div class="field">
    <span class="caption">image={'{false}'}: no picture</span>
    <Empty image={false} description="Only the text" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    text-align: center;
  }
</style>
