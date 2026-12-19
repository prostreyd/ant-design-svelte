<script lang="ts">
  import { ConfigProvider, RadioGroup } from 'svelte-ant-design';
  import SizeNote from './size-note.part.svelte';

  let size = $state<'small' | 'medium' | 'large'>('large');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">componentSize of the provider</span>
    <RadioGroup
      bind:value={size}
      optionType="button"
      options={['small', 'medium', 'large']}
      aria-label="Size"
    />
  </div>
  <div class="field">
    <span class="caption">getConfig() in a component inside</span>
    <ConfigProvider componentSize={size} direction="ltr">
      <SizeNote />
    </ConfigProvider>
  </div>
  <div class="field">
    <span class="caption">The same component outside every provider</span>
    <SizeNote />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
