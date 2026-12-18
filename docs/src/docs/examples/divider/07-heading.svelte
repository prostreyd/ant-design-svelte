<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<!-- A titled line has no role, so a heading and a link in its title keep theirs. -->
<div class="stack">
  <div class="field">
    <span class="caption">A heading element with a link in the title</span>
    <Divider titlePlacement="start">
      <h3 class="title">Returns <a href="#api">(policy)</a></h3>
    </Divider>
    <p>You can return an item within 30 days of delivery.</p>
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

  .title {
    margin: 0;
    font-size: inherit;
    font-weight: inherit;
  }

  p {
    margin: 0;
  }
</style>
