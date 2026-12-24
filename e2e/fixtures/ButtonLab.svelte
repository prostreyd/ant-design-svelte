<script lang="ts">
  import Button from '$lib/Button/Button.svelte';

  // The place of the spinner (specs/button.md, B3, B4): every size of the button with icons of several sizes.
  const SIZES = ['small', 'medium', 'large'] as const;
  const ICONS = [10, 12, 14, 16, 30];
  let loading = $state(false);
  let taps = $state(0);
  let field: ReturnType<typeof Button> | undefined = $state();
</script>

{#snippet custom()}<svg data-testid="custom-icon" width="20" height="20" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
{#snippet nothing()}{/snippet}

<button type="button" data-testid="toggle" onclick={() => (loading = !loading)}>toggle</button>
<button type="button" data-testid="focus" onclick={() => field?.focus()}>focus</button>

{#each ['ltr', 'rtl'] as const as dir (dir)}
  <div {dir}>
    {#each SIZES as size (size)}
      {#each ICONS as icon (icon)}
        {#snippet mark()}<svg width={icon} height={icon} viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
        <p>
          <Button {size} {loading} icon={mark} data-testid="case">Happy</Button>
          <Button {size} {loading} icon={mark} iconPlacement="end" data-testid="case">Sad</Button>
          <Button {size} loading={loading && { icon: custom }} icon={mark} data-testid="case">Happy</Button>
          <Button {size} {loading} icon={mark} shape="circle" aria-label="Round" data-testid="case" />
          <Button {size} data-testid="neighbor">Next</Button>
        </p>
      {/each}
    {/each}
  </div>
{/each}

{#each SIZES as size (size)}
  <p data-testid="line">
    Text <Button {size} {loading}>Happy</Button> <Button {size}>Next</Button>
    <Button {size} {loading} shape="circle" aria-label="Round">A</Button>
    <Button {size} {loading} href="#x">Link</Button>
  </p>
{/each}

<p>
  <Button loading icon={nothing} data-testid="empty-icon">Text</Button>
  <Button loading={{ icon: custom }} data-testid="custom">Text</Button>
  <Button bind:this={field} data-testid="field">Field</Button>
  <Button loading={taps > 0} onclick={() => taps++} data-testid="tap">Tap</Button>
  <output data-testid="taps">{taps}</output>
</p>
