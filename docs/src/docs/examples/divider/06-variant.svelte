<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">variant="solid" (the default)</span>
    <Divider variant="solid">Solid</Divider>
  </div>
  <div class="field">
    <span class="caption">variant="dashed"</span>
    <Divider variant="dashed">Dashed</Divider>
  </div>
  <div class="field">
    <span class="caption">variant="dotted"</span>
    <Divider variant="dotted">Dotted</Divider>
  </div>
  <div class="field">
    <span class="caption">variant="dotted", vertical</span>
    <p>
      <a href="#api">Reply</a>
      <Divider vertical variant="dotted" />
      <a href="#api">Report</a>
    </p>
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
