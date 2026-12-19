<script lang="ts">
  import { flushSync } from 'svelte';
  import {
    Button,
    ConfigProvider,
    DatePicker,
    Drawer,
    Input,
    InputTextArea,
    Menu,
    Modal,
    Select,
    Tooltip,
    message,
    modal,
    notification
  } from '$lib';
  import type { ConfigProviderProps } from '$lib';

  // The lab of ConfigProvider (specs/config-provider.md): the test hands over the props of the provider and what is open
  // inside it. `layout` puts the provider between a flex row or a grid and its items, so that a test can see the wrapper
  // has no box. The static calls are made with no host mounted: their layers stand on the body (Q9).
  type Lab = {
    props: ConfigProviderProps;
    provider: boolean;
    layout: 'flex' | 'grid';
    tooltip: boolean;
    modal: boolean;
    drawer: boolean;
    /** The dark palette set on the page (`data-theme` on `<html>`). */
    pageDark: boolean;
    /** Empty fields that show their placeholder (a disabled provider greys them). */
    fields: boolean;
    /** A horizontal Menu too narrow for its items: the rest go under the overflow item. */
    menu: boolean;
  };

  let lab = $state<Lab>({ props: {}, provider: true, layout: 'flex', tooltip: false, modal: false, drawer: false, pageDark: false, fields: false, menu: false });

  const api = {
    set(next: Partial<Lab>) {
      lab = { props: {}, provider: true, layout: 'flex', tooltip: false, modal: false, drawer: false, pageDark: false, fields: false, menu: false, ...next };
      if (lab.pageDark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      flushSync();
    },
    // Nothing is returned: a handle of a message and the answer of a dialog are promises the test must not wait for.
    message: (text: string) => void message.info(text),
    notification: (title: string) => void notification.open({ title }),
    confirm: (title: string) => void modal.confirm({ title })
  };
  (window as unknown as { __configLab: typeof api }).__configLab = api;
</script>

{#snippet items()}
  <span data-testid="a" style="inline-size: 60px; block-size: 20px; background: #eee">A</span>
  <span data-testid="b" style="inline-size: 80px; block-size: 20px; background: #ddd">B</span>
  <Tooltip title="Tip" open={lab.tooltip}>
    <button type="button" data-testid="anchor">Anchor</button>
  </Tooltip>
  <Modal open={lab.modal} title="Dialog">Body</Modal>
  <Drawer open={lab.drawer} title="Panel">Body</Drawer>
  <Button type="primary" data-testid="primary">Save</Button>
  <!-- A token derived from another one in tokens.css (`var(--ads-color-primary-text)`), and the page background. -->
  <span data-testid="derived" style="color: var(--ads-card-actions-color-hover); background: var(--ads-color-bg-container)">D</span>
  {#if lab.fields}
    <Input placeholder="Name" aria-label="Name" />
    <InputTextArea placeholder="Note" aria-label="Note" />
    <Select placeholder="State" options={[]} aria-label="State" />
    <DatePicker placeholder="Day" />
  {/if}
  {#if lab.menu}
    <div style="inline-size: 200px">
      <Menu
        mode="horizontal"
        items={['News', 'Prices', 'Stores', 'Delivery', 'Contacts'].map((label) => ({ key: label, label }))}
        aria-label="Site"
      />
    </div>
  {/if}
{/snippet}

<div
  data-testid="row"
  style={lab.layout === 'flex'
    ? 'display: flex; gap: 12px; align-items: start'
    : 'display: grid; grid-template-columns: 100px 120px 1fr; gap: 12px'}
>
  {#if lab.provider}
    <ConfigProvider {...lab.props}>{@render items()}</ConfigProvider>
    <span data-testid="outside" style="color: var(--ads-card-actions-color-hover); background: var(--ads-color-bg-container)">O</span>
  {:else}
    {@render items()}
  {/if}
</div>
