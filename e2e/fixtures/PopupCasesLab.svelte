<script lang="ts">
  // Popups in the surroundings of an application: a popup opened from a hover card, a theme that changes, a shadow root, a
  // drawing as the trigger, two triggers at once, an application that keeps a submenu open (e2e/popup-cases.spec.ts).
  import { mount, unmount } from 'svelte';
  import { ConfigProvider, DatePicker, Menu, Popconfirm, Popover, Select, Tag, Tooltip } from '$lib';
  import Popup from '$lib/internal/popup/Popup.svelte';
  import PopupShadowCase from './PopupShadowCase.svelte';

  const options = [{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Pear' }, { value: 'c', label: 'Plum' }];
  let fruit = $state<string | undefined>();

  let color = $state('#1677ff');
  const nextColor = () => (color = color === '#1677ff' ? '#d4380d' : '#1677ff');
  let box = $state<HTMLElement | null>(null);

  let log = $state<string[]>([]);

  let openKeys = $state<string[]>([]);
  let keep = $state(false);
  const items = [{ key: 'sub', label: 'Sub', children: [{ key: 'one', label: 'One' }] }, { key: 'two', label: 'Two' }];

  let editorAnchor = $state<HTMLElement | null>(null);
  let editorOpen = $state(false);

  /** Mounts the case in an open shadow root, with the styles of the page. */
  function inShadow(host: HTMLElement): () => void {
    const root = host.attachShadow({ mode: 'open' });
    for (const sheet of document.querySelectorAll('link[rel="stylesheet"], style')) root.append(sheet.cloneNode(true));
    const inside = document.createElement('div');
    root.append(inside);
    const app = mount(PopupShadowCase, { target: inside });
    return () => void unmount(app);
  }

  /** A web component of somebody else in a card: its button is in a shadow root of its own. */
  function webComponent(host: HTMLElement): void {
    const button = document.createElement('button');
    button.textContent = 'In a web component';
    host.attachShadow({ mode: 'open' }).append(button);
  }
</script>

<div style="display: flex; gap: 60px; padding: 20px 0 0 260px">
  <Popover title="Filter" placement="bottom">
    {#snippet content()}
      <div style="width: 200px">
        <input data-testid="plain" aria-label="Plain" />
        <Select {options} bind:value={fruit} aria-label="Fruit" style="width: 200px" />
        <DatePicker aria-label="Day" style="width: 200px" />
        <Popover trigger="click" title="Inner" placement="bottom">
          {#snippet content()}<button type="button" data-testid="inner-button">Inner button</button>{/snippet}
          <button type="button" data-testid="inner-open">More</button>
        </Popover>
      </div>
    {/snippet}
    <button type="button" data-testid="hover">Filter</button>
  </Popover>
  <Tooltip title="On a drawing"><svg data-testid="svg" style="flex: none" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg></Tooltip>
  <Popover trigger={['focus', 'click']} title="Both" content="Text" placement="bottom" onopenchange={(open) => log.push(String(open))}>
    <button type="button" data-testid="both">Focus and click</button>
  </Popover>
  <Popover trigger="click" title="Foreign" placement="bottom">
    {#snippet content()}<div data-testid="web-component" {@attach webComponent}></div>{/snippet}
    <button type="button" data-testid="foreign">Foreign</button>
  </Popover>
  <button type="button" data-testid="editor-open" bind:this={editorAnchor} onclick={() => (editorOpen = true)}>Editor</button>
</div>
<output data-testid="fruit">{fruit ?? 'none'}</output>
<output data-testid="log">{log.join(',')}</output>

<Popup bind:open={editorOpen} anchor={editorAnchor} placement="bottom" preventBlur>
  <div contenteditable="plaintext-only" data-testid="editor" style="width: 120px; background: #ddd">text</div>
</Popup>

<div style="position: relative; display: flex; gap: 60px; margin-top: 60px; padding: 40px 0 0 260px" bind:this={box}>
  <button type="button" data-testid="color" onclick={nextColor}>Color</button>
  <ConfigProvider theme={{ token: { colorPrimary: color } }}>
    <Popover trigger="click" placement="bottom" title="Settings" classNames={{ root: 'in-page' }}>
      {#snippet content()}<button type="button" data-testid="inside-color" onclick={nextColor}>Another color</button>{/snippet}
      <button type="button" data-testid="settings">Settings</button>
    </Popover>
    <Popover trigger="click" placement="bottom" title="Settings" container={() => box!} classNames={{ root: 'in-box' }}>
      {#snippet content()}<button type="button" data-testid="inside-color-box" onclick={nextColor}>Another color</button>{/snippet}
      <button type="button" data-testid="settings-box">In a box</button>
    </Popover>
    <Popconfirm title="Delete?"><button type="button" data-testid="confirm">Delete</button></Popconfirm>
    <Tooltip title="Tip" zIndex={5000} trigger="click"><button type="button" data-testid="tip">Tip</button></Tooltip>
  </ConfigProvider>
  <!-- A light color: the text on it is dark, on the blue of the default theme it is not. -->
  <ConfigProvider theme={{ token: { colorPrimary: '#ffe58f' } }}>
    <Tag variant="solid" color="var(--ads-color-primary)" data-testid="tag-outside">Tag</Tag>
    <Popover trigger="click" placement="bottom" title="Light">
      {#snippet content()}<Tag variant="solid" color="var(--ads-color-primary)" data-testid="tag">Tag</Tag>{/snippet}
      <button type="button" data-testid="light">Light</button>
    </Popover>
  </ConfigProvider>
</div>

<div style="display: flex; gap: 60px; margin-top: 60px; padding-left: 20px">
  <div style="width: 200px">
    <Menu mode="vertical" {items} triggerSubMenuAction="click" bind:openKeys={() => openKeys, (next) => { if (!keep) openKeys = next; }} />
  </div>
  <button type="button" data-testid="keep-open" onclick={() => { openKeys = ['sub']; keep = true; }}>Open and keep</button>
  <output data-testid="keys">{openKeys.join(',')}</output>
  <div data-testid="shadow-host" {@attach inShadow}></div>
</div>
