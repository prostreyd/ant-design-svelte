<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">A heading title</span>
    <Divider>Sign in</Divider>
  </div>
  <div class="field">
    <span class="caption">plain: body text</span>
    <Divider plain>or continue with</Divider>
  </div>
  <div class="field">
    <span class="caption">plain, titlePlacement="start"</span>
    <Divider plain titlePlacement="start">Comments from earlier versions</Divider>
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
</style>
