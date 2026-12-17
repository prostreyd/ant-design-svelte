<script lang="ts">
  import { SkeletonImage, SkeletonNode } from 'svelte-ant-design';
  import { DotChartOutlined } from 'svelte-ant-design/icons';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">SkeletonImage</span>
    <SkeletonImage active />
  </div>
  <div class="field">
    <span class="caption">SkeletonNode with a size of its own</span>
    <SkeletonNode active style="width: 160px; height: 64px" />
  </div>
  <div class="field">
    <span class="caption">SkeletonNode with an icon</span>
    <SkeletonNode>
      <DotChartOutlined style="font-size: 40px" />
    </SkeletonNode>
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
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
