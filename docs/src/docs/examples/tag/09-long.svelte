<script lang="ts">
  import { Tag } from 'svelte-ant-design';

  const text = 'A tag with a long text that does not fit in its box';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">In a box 160 px wide</span>
    <div class="box">
      <Tag title={text}>{text}</Tag>
    </div>
  </div>
  <div class="field">
    <span class="caption">closable, in the same box</span>
    <div class="box">
      <Tag title={text} closable color="blue">{text}</Tag>
    </div>
  </div>
  <div class="field">
    <span class="caption">min-width: 0, beside a word in a row</span>
    <div class="box row">
      <span>Topic</span>
      <Tag title={text} closable style="min-width: 0">{text}</Tag>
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

  .box {
    box-sizing: border-box;
    width: 160px;
    max-width: 100%;
    padding: 8px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 6px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
</style>
