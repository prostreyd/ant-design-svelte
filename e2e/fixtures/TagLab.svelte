<script lang="ts">
  import { CheckableTag, CheckableTagGroup, Tag } from '$lib';

  // The lab of the Tag (specs/tag.md): fixed scenes the tests find by `data-testid`. `before` and `after` are neighbors
  // whose position must not move when a tag changes its state.
  let happy = $state(false);
  let sad = $state(false);
  let group = $state<string | number | Array<string | number> | null>(['Books']);
  let closes = $state(0);
  // The theme of one block: nothing on `<html>` changes.
  let brand = $state<'light' | 'dark'>('light');

  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

{#snippet star()}<svg data-testid="star" viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="currentColor" /></svg>{/snippet}

<main style="display: grid; gap: 12px; padding: 16px; justify-items: start; font-family: var(--ads-font-family)">
  <div style="display: flex; gap: 8px; align-items: center">
    <Tag data-testid="plain">Tag 1</Tag>
    <Tag data-testid="closable" closable onclose={() => closes++}>Closable</Tag>
    <span data-testid="after-closable">after</span>
    <output data-testid="closes">{closes}</output>
  </div>
  <div style="display: flex; gap: 8px; align-items: center">
    <Tag data-testid="icon" icon={star}>Twitter</Tag>
    <Tag data-testid="red" color="red">red</Tag>
    <Tag data-testid="red-solid" color="red" variant="solid">red</Tag>
    <Tag data-testid="red-outlined" color="red" variant="outlined" closable>red</Tag>
    <Tag data-testid="success" color="success">success</Tag>
    <Tag data-testid="custom" color="hsl(20, 100%, 50%)">#f50</Tag>
    <Tag data-testid="custom-solid" color="hsl(20, 100%, 50%)" variant="solid">#f50</Tag>
    <Tag data-testid="custom-dark-solid" color="rgb(20, 20, 120)" variant="solid" closable>dark</Tag>
    <Tag data-testid="disabled" disabled closable>Disabled</Tag>
  </div>
  <div style="display: flex; gap: 8px; align-items: center">
    <Tag data-testid="link" href="#tag">Link</Tag>
    <Tag data-testid="link-closable" href="#tag" closable>Link</Tag>
  </div>
  <div data-testid="narrow" style="width: 120px; border: 1px dashed gray">
    <Tag data-testid="long" closable>A very long tag text that does not fit</Tag>
  </div>
  <div style="display: flex; gap: 8px; align-items: center">
    <span data-testid="before">before</span>
    <CheckableTag data-testid="happy" bind:checked={happy}>Happy</CheckableTag>
    <CheckableTag data-testid="sad" bind:checked={sad}>Sad, very sad</CheckableTag>
    <CheckableTag data-testid="chk-disabled" disabled>Off</CheckableTag>
    <span data-testid="after">after</span>
  </div>
  <CheckableTagGroup
    data-testid="group"
    aria-label="Categories"
    options={['Movies', 'Books', 'Music']}
    multiple
    bind:value={group}
  />
  <output data-testid="group-value">{JSON.stringify(group)}</output>
  <div style="display: flex; gap: 8px; align-items: center">
    <Tag data-testid="ring-default" variant="solid" closable>default</Tag>
    <Tag data-testid="ring-blue" color="blue" variant="solid" closable>blue</Tag>
    <Tag data-testid="ring-processing" color="processing" variant="solid" closable>processing</Tag>
    <Tag data-testid="ring-red" color="red" variant="solid" closable>red</Tag>
    <Tag data-testid="ring-yellow" color="yellow" variant="solid" closable>yellow</Tag>
    <Tag data-testid="ring-custom" color="#1677ff" variant="solid" closable>#1677ff</Tag>
    <CheckableTag data-testid="chk-disabled-checked" checked disabled>Off</CheckableTag>
  </div>
  <div style="display: flex; gap: 8px; align-items: center; --brand: light-dark(#1a1a6e, #ffe58f)" style:color-scheme={brand}>
    <Tag data-testid="oklch-light" color="oklch(0.9 0.15 95)" variant="solid" closable>oklch</Tag>
    <Tag data-testid="oklch-dark" color="oklch(0.4 0.15 260)" variant="solid" closable>oklch</Tag>
    <Tag data-testid="oklch-filled" color="oklch(0.6 0.2 30)">oklch</Tag>
    <Tag data-testid="mix" color="color-mix(in oklab, gold, white)" variant="solid">mix</Tag>
    <Tag data-testid="brand" color="var(--brand)" variant="solid" closable>brand</Tag>
    <Tag data-testid="brand-filled" color="var(--brand)">brand</Tag>
    <button data-testid="brand-theme" onclick={() => (brand = brand === 'light' ? 'dark' : 'light')}>theme</button>
  </div>
  <div data-testid="row" style="display: flex; gap: 8px; width: 280px; border: 1px dashed gray">
    <span>Topic</span>
    <Tag data-testid="row-long" closable style="min-width: 0">A very long tag text that does not fit beside the word</Tag>
  </div>
</main>
