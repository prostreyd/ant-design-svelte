<script lang="ts">
  // The Select with the props and in the surroundings that a test sets: alone, with an input in its panel, with options of a markup of their own, in a Form, in a Modal or a Drawer,
  // in places that take the width of their content.
  import type { Snippet } from 'svelte';
  import { Drawer, Form, FormItem, Input, Modal, Select, type SelectOptionItem, type SelectProps, type SelectValue } from '$lib';

  type Scene = 'field' | 'panel' | 'described' | 'form' | 'modal' | 'drawer' | 'places';

  let scene = $state<Scene>('field');
  let props = $state.raw<SelectProps>({ options: ['Alpha', 'Beta', 'Delta'] });
  let value = $state.raw<SelectValue | SelectValue[] | null | undefined>(undefined);
  let width = $state('260px');
  let blurs = $state(0);
  const model = $state<{ letter?: SelectValue }>({});

  // Lets a test set the state of the page.
  (window as unknown as { __selectCases: unknown }).__selectCases = {
    set(patch: { scene?: Scene; props?: SelectProps; value?: SelectValue | SelectValue[]; width?: string }) {
      if (patch.scene) scene = patch.scene;
      if (patch.props) props = patch.props;
      if ('value' in patch) value = patch.value;
      if (patch.width) width = patch.width;
    }
  };
</script>

{#snippet withInput(list: Snippet)}
  {@render list()}
  <input aria-label="New item" />
{/snippet}

{#snippet described(option: SelectOptionItem)}
  {option.label} <span style="color: #8c8c8c">described</span> <span style="background: #fff7e6; color: #d46b08">new</span>
{/snippet}

{#snippet three()}
  {#each ['first', 'second', 'third'] as name (name)}
    <div style="width: 200px; margin-block-end: 8px"><Select data-testid={name} aria-label={name} {...props} /></div>
  {/each}
{/snippet}

{#snippet field()}
  <Select aria-label="Letter" {...props} {value} />
{/snippet}

<main style="padding: 24px; width: {width}; font-family: var(--ads-font-family)">
  {#if scene === 'form'}
    <Form {model}>
      <FormItem name="letter" label="Letter">
        {#snippet children(field)}
          <Select data-testid="field" options={['Alpha', 'Beta']} bind:value={field.value} {...field.attrs} />
        {/snippet}
      </FormItem>
    </Form>
  {:else if scene === 'modal'}
    <Modal open title="Modal">{@render three()}</Modal>
  {:else if scene === 'drawer'}
    <Drawer open title="Drawer">{@render three()}</Drawer>
  {:else if scene === 'places'}
    <div data-testid="grows" style="display: flex"><span>Label</span><div style="flex: 1">{@render field()}</div></div>
    <div data-testid="column" style="display: grid; grid-template-columns: 1fr 1fr">{@render field()}<span>Next</span></div>
    <table style="width: 100%"><tbody><tr><td>Label</td><td data-testid="cell">{@render field()}</td></tr></tbody></table>
    <div data-testid="filters" style="display: flex; gap: 8px"><div>{@render field()}</div><Input aria-label="Name" /></div>
    <div data-testid="content"><Select aria-label="Letter" {...props} {value} style="width: auto" /></div>
  {:else}
    <!-- Above the field, where the list does not cover it. -->
    <button type="button">Before</button>
    <Select
      data-testid="field"
      aria-label="Letter"
      {...props}
      popupRender={scene === 'panel' ? withInput : undefined}
      optionRender={scene === 'described' ? described : undefined}
      onblur={() => blurs++}
      bind:value
    />
    <output data-testid="value">{JSON.stringify(value ?? null)}</output>
    <output data-testid="blurs">{blurs}</output>
  {/if}
</main>
