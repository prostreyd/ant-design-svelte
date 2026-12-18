<script lang="ts">
  import { RadioGroup, SkeletonAvatar, SkeletonButton, SkeletonInput, Switch } from 'svelte-ant-design';
  import type { SkeletonAvatarShape, SkeletonButtonShape, SkeletonSize } from 'svelte-ant-design';

  let active = $state(false);
  let block = $state(false);
  let size = $state<SkeletonSize>('medium');
  let buttonShape = $state<SkeletonButtonShape>('default');
  let avatarShape = $state<SkeletonAvatarShape>('circle');
</script>

<!-- One set of settings for all the shapes: they are shown side by side. -->
<div class="stack">
  <div class="field">
    <span class="caption">SkeletonButton</span>
    <div class="shape">
      <SkeletonButton {active} {size} {block} shape={buttonShape} />
    </div>
  </div>
  <div class="field">
    <span class="caption">SkeletonAvatar</span>
    <div class="shape">
      <SkeletonAvatar {active} {size} shape={avatarShape} />
    </div>
  </div>
  <div class="field">
    <span class="caption">SkeletonInput</span>
    <div class="shape">
      <SkeletonInput {active} {size} {block} />
    </div>
  </div>
  <div class="settings">
    <div class="field">
      <span class="caption">active</span>
      <Switch bind:checked={active} aria-label="Active" />
    </div>
    <div class="field">
      <span class="caption">block, of the button and the input</span>
      <Switch bind:checked={block} aria-label="Block" />
    </div>
    <div class="field">
      <span class="caption">size</span>
      <RadioGroup bind:value={size} options={['large', 'medium', 'small']} aria-label="Size" />
    </div>
    <div class="field">
      <span class="caption">shape of the button</span>
      <RadioGroup
        bind:value={buttonShape}
        options={['default', 'square', 'round', 'circle']}
        aria-label="Shape of the button"
      />
    </div>
    <div class="field">
      <span class="caption">shape of the avatar</span>
      <RadioGroup
        bind:value={avatarShape}
        options={['circle', 'square']}
        aria-label="Shape of the avatar"
      />
    </div>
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

  /* The room of the largest shape: a change of the size moves nothing under it. */
  .shape {
    width: 100%;
    height: 40px;
  }

  .settings {
    display: grid;
    gap: 12px;
    padding-block-start: 16px;
    border-block-start: 1px solid var(--ads-color-border-secondary);
  }
</style>
