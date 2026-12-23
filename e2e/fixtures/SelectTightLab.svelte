<script lang="ts">
  /* Select fields with less room than their parts ask for, with a status, and with a row that is full (`/#select-tight`). */
  import { Select } from '$lib';

  const LONG = 'A very long text that does not fit in the field of any phone and goes on and on';
  const FRUIT = ['Apple', 'Banana', 'Cherry'];
</script>

<div class="narrow" data-testid="long">
  <Select aria-label="prefix" options={FRUIT} value="Banana" prefix={LONG} />
  <Select aria-label="suffix" options={FRUIT} value="Banana" suffix={LONG} />
  <Select aria-label="both" options={FRUIT} value="Banana" prefix={LONG} suffix={LONG} allowClear />
  <Select aria-label="loading icon" options={FRUIT} value="Banana" loading loadingIcon={LONG} />
  <Select aria-label="clear icon" options={FRUIT} value="Banana" allowClear={{ clearIcon: LONG }} />
  <Select aria-label="remove icon" mode="multiple" options={FRUIT} value={['Apple', LONG]} removeIcon={LONG} />
  <Select aria-label="searching" showSearch options={FRUIT} value="Banana" prefix={LONG} suffix={LONG} />
  <Select aria-label="many" mode="multiple" options={FRUIT} value={['Apple']} prefix={LONG} suffix={LONG} />
</div>

<!-- Short parts in a field with little room: the value gives up its room first. -->
<div style="width: 130px" data-testid="short">
  <Select aria-label="short" options={[LONG]} value={LONG} prefix="kg" suffix="USD" />
</div>

<div class="narrow">
  <Select data-testid="typed" aria-label="Typed" mode="multiple" options={FRUIT} value={['Apple']} />
  <Select data-testid="mark" aria-label="Mark" options={FRUIT} value="Banana" menuItemSelectedIcon={LONG} />
  <Select data-testid="placeholder" aria-label="Placeholder" options={FRUIT} placeholder={LONG} />
</div>

<div class="narrow" data-testid="letters">
  {#each ['large', 'medium', 'small'] as const as size (size)}
    <Select aria-label={size} {size} mode="multiple" options={FRUIT} value={['gypsy quay']} />
  {/each}
</div>

<div class="narrow" data-testid="rows">
  <Select aria-label="one long tag" mode="multiple" options={[LONG]} value={[LONG]} />
</div>

<div class="narrow" data-testid="status">
  {#each ['outlined', 'filled', 'borderless', 'underlined'] as const as variant (variant)}
    <Select data-testid={`error-${variant}`} aria-label={`error ${variant}`} status="error" {variant} options={FRUIT} />
    <Select data-testid={`warning-${variant}`} aria-label={`warning ${variant}`} status="warning" {variant} options={FRUIT} />
  {/each}
</div>

<style>
  .narrow {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    width: 260px;
    margin: 8px;
  }
</style>
