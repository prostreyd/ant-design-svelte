<script lang="ts">
  /*
   * The lab of a press on the box of a field (specs/input.md, "A press on the box focuses the field"): the box draws
   * the border and the padding around the native `<input>` or `<textarea>`. Each case is a `[data-case]` row.
   */
  import Input from '$lib/Input/Input.svelte';
  import InputPassword from '$lib/Input/InputPassword.svelte';
  import InputSearch from '$lib/Input/InputSearch.svelte';
  import InputTextArea from '$lib/Input/InputTextArea.svelte';
  import InputOTP from '$lib/Input/InputOTP.svelte';

  const text = 'Some text';
  let values = $state({
    plain: text,
    large: text,
    small: text,
    clear: text,
    prefix: text,
    suffix: text,
    count: text,
    addon: text,
    disabled: text,
    readonly: text,
    button: text,
    password: text,
    search: text,
    area: text
  });
  let suffixPresses = $state(0);
</script>

{#snippet icon()}<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style="display:block"
    ><circle cx="7" cy="7" r="6" fill="currentColor" /></svg
  >{/snippet}
{#snippet action()}<button type="button" data-testid="suffix-button" onclick={() => suffixPresses++}>Go</button>{/snippet}

<main class="lab">
  <div data-case="plain"><Input aria-label="Plain" bind:value={values.plain} /></div>
  <div data-case="large"><Input aria-label="Large" size="large" bind:value={values.large} /></div>
  <div data-case="small"><Input aria-label="Small" size="small" bind:value={values.small} /></div>
  <div data-case="clear"><Input aria-label="Clear" size="large" allowClear bind:value={values.clear} /></div>
  <div data-case="prefix"><Input aria-label="Prefix" prefix={icon} bind:value={values.prefix} /></div>
  <div data-case="suffix"><Input aria-label="Suffix" suffix={icon} bind:value={values.suffix} /></div>
  <div data-case="count"><Input aria-label="Count" showCount bind:value={values.count} /></div>
  <div data-case="addon"><Input aria-label="Addon" addonBefore="https://" bind:value={values.addon} /></div>
  <div data-case="disabled"><Input aria-label="Disabled" disabled bind:value={values.disabled} /></div>
  <div data-case="readonly"><Input aria-label="Read-only" readonly bind:value={values.readonly} /></div>
  <div data-case="button"><Input aria-label="With a button" suffix={action} bind:value={values.button} /></div>
  <div data-case="password"><InputPassword aria-label="Password" bind:value={values.password} /></div>
  <div data-case="search"><InputSearch aria-label="Search" allowClear bind:value={values.search} /></div>
  <div data-case="textarea"><InputTextArea aria-label="Area" showCount allowClear bind:value={values.area} /></div>
  <div data-case="otp"><InputOTP aria-label="Code" /></div>
  <output data-testid="suffix-presses">{suffixPresses}</output>
</main>

<style>
  .lab {
    display: grid;
    gap: 20px;
    padding: 24px;
    max-width: 520px;
  }
</style>
