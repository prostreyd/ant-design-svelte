<script lang="ts">
  // A lab for panels inside a box that clips them (specs/popup.md, "Keeping a panel inside what its container shows").
  // Tests drive it through `window.__popupBoxLab.set({...})`. Opened at `/#popup-box`.
  import { Button, ConfigProvider, DateRangePicker, DatePicker, Dropdown, Popover, Select, Tooltip } from '$lib';
  import Popup from '$lib/internal/popup/Popup.svelte';
  import type { PopupPlacement } from '$lib/internal/popup/types';

  type Kind = 'none' | 'popup' | 'select' | 'tooltip' | 'popover' | 'dropdown' | 'date' | 'range';

  const long = 'A rather long text of the panel that is wider than the box it stands in';

  let cfg = $state({
    kind: 'none' as Kind,
    // The box is 260 x 160 px inside its border, in the middle of the window; the anchor stands `top` px below its start.
    box: '',
    middle: '',
    outer: '',
    top: 60,
    left: 16,
    height: 480,
    rtl: false,
    toBody: false,
    placement: 'bottomLeft' as PopupPlacement,
    autoAdjustOverflow: true,
    arrow: false,
    anchorWidth: 60,
    panelWidth: 100,
    panelHeight: 60,
    matchWidth: false as boolean | number,
    keepInNarrowWidth: false,
    keepInWidth: false,
    turnSide: false
  });
  let box = $state<HTMLElement>();
  let anchor = $state<HTMLElement | null>(null);

  (window as unknown as { __popupBoxLab: unknown }).__popupBoxLab = {
    set(patch: Partial<typeof cfg>) {
      Object.assign(cfg, patch);
    }
  };
</script>

<div data-testid="outer" style="position: absolute; left: 400px; top: 280px; {cfg.outer}">
  <div data-testid="middle" style={cfg.middle}>
    <div
      data-testid="box"
      dir={cfg.rtl ? 'rtl' : 'ltr'}
      style="position: relative; box-sizing: content-box; width: 260px; height: 160px; overflow: auto; border: 1px solid #888; {cfg.box}"
      bind:this={box}
    >
      <div style="box-sizing: border-box; height: {cfg.height}px; padding-top: {cfg.top}px; padding-inline-start: {cfg.left}px; padding-inline-end: 16px">
        {#if box}
          <ConfigProvider container={cfg.toBody ? undefined : box}>
            {#if cfg.kind === 'popup'}
              <button type="button" data-testid="anchor" style="display: block; box-sizing: border-box; width: {cfg.anchorWidth}px; height: 30px; margin: 0; padding: 0" bind:this={anchor}>A</button>
              <Popup
                open
                {anchor}
                placement={cfg.placement}
                autoAdjustOverflow={cfg.autoAdjustOverflow}
                arrow={cfg.arrow}
                matchWidth={cfg.matchWidth}
                keepInNarrowWidth={cfg.keepInNarrowWidth}
                keepInWidth={cfg.keepInWidth}
                turnSide={cfg.turnSide}
                class="box-frame"
              >
                <div style="width: {cfg.panelWidth}px; height: {cfg.panelHeight}px">Panel</div>
              </Popup>
            {:else if cfg.kind === 'select'}
              <Select open value="n" options={[{ label: 'North', value: 'n' }, { label: 'South', value: 's' }]} aria-label="Region" />
            {:else if cfg.kind === 'tooltip'}
              <Tooltip open title="Scroll to move the tip"><Button>Hint</Button></Tooltip>
            {:else if cfg.kind === 'popover'}
              <Popover open title="Title" content={long}><Button>Card</Button></Popover>
            {:else if cfg.kind === 'dropdown'}
              <Dropdown open menu={{ items: Array.from({ length: 12 }, (_, i) => ({ key: String(i), label: `Item ${i}` })) }}><Button>Menu</Button></Dropdown>
            {:else if cfg.kind === 'date'}
              <DatePicker open aria-label="Day" />
            {:else if cfg.kind === 'range'}
              <DateRangePicker open />
            {/if}
          </ConfigProvider>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
  }
  :global(.box-frame) {
    background: #fcc;
  }
</style>
