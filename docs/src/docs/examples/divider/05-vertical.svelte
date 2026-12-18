<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">vertical, between links</span>
    <p>
      <a href="#api">Edit</a>
      <Divider vertical />
      <a href="#api">Duplicate</a>
      <Divider vertical />
      <a href="#api">Archive</a>
    </p>
  </div>
  <div class="field">
    <span class="caption">orientation="vertical", inside a sentence</span>
    <p>Updated 2 hours ago <Divider orientation="vertical" /> 14 comments <Divider orientation="vertical" /> 3 min read</p>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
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
  }

  p {
    margin: 0;
  }
</style>
