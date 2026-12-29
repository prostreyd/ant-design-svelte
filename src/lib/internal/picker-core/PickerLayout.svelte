<script lang="ts" generics="Mode">
  /*
   * What a picker panel is made of (specs/date-picker.md, P7, P8): the quick choices beside, the calendars (and the time) of
   * the owner, and the foot with the owner's text and buttons.
   */
  import type { Snippet } from 'svelte';
  import { classList, styleText, type SemanticStyle } from '../semantic.js';

  interface Preset {
    label: string | Snippet;
    disabled: boolean;
    onpick: () => void;
  }

  interface Props {
    /** A panel that is closing takes no focus. */
    inert: boolean;
    presets: Preset[];
    extraFooter?: string | Snippet<[mode: Mode]>;
    /** What `extraFooter` is told: the panel shown. */
    mode: Mode;
    /** The buttons of the foot. */
    actions?: Snippet;
    classNames?: Partial<Record<'popup' | 'footer', string>>;
    styles?: Partial<Record<'popup' | 'footer', SemanticStyle>>;
    children: Snippet;
  }

  let { inert, presets, extraFooter: extra, mode, actions, classNames, styles, children }: Props = $props();

  // `null` is as not given.
  const extraFooter = $derived(extra ?? undefined);
</script>

<div class={classList('ads-picker-popup', classNames?.popup)} style={styleText(styles?.popup)} {inert}>
  {#if presets.length > 0}
    <!-- Out of the Tab order: Firefox would stop on a list that scrolls, before its buttons. -->
    <ul class="ads-picker-presets" tabindex="-1">
      {#each presets as preset, index (index)}
        <li>
          <!-- The column cuts a long name: the hint gives the whole one. -->
          <button
            type="button"
            class="ads-picker-preset"
            title={typeof preset.label === 'string' ? preset.label : undefined}
            disabled={preset.disabled}
            onclick={preset.onpick}
            >{#if typeof preset.label === 'string'}{preset.label}{:else}{@render preset.label()}{/if}</button
          >
        </li>
      {/each}
    </ul>
  {/if}
  <div class="ads-picker-main">
    <div class="ads-picker-body-row">{@render children()}</div>
    {#if extraFooter !== undefined || actions}
      <div class={classList('ads-picker-footer', classNames?.footer)} style={styleText(styles?.footer)}>
        {#if extraFooter !== undefined}
          <div class="ads-picker-extra">
            {#if typeof extraFooter === 'string'}{extraFooter}{:else}{@render extraFooter(mode)}{/if}
          </div>
        {/if}
        {#if actions}<div class="ads-picker-actions">{@render actions()}</div>{/if}
      </div>
    {/if}
  </div>
</div>

<style>
  .ads-picker-popup {
    display: flex;
    box-sizing: border-box;
    border-radius: var(--ads-picker-popup-radius);
    background: var(--ads-picker-popup-bg);
    box-shadow: var(--ads-picker-popup-shadow);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
  }

  .ads-picker-main {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .ads-picker-body-row {
    display: flex;
    align-items: stretch;
  }

  .ads-picker-presets {
    box-sizing: border-box;
    width: var(--ads-picker-presets-width);
    margin: 0;
    padding: 8px;
    border-inline-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
    list-style: none;
    /* As high as what stands beside it: a longer list scrolls. */
    contain: size;
    overflow-y: auto;
    overscroll-behavior: contain;
    outline: 0;
  }

  .ads-picker-preset {
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 4px 8px;
    overflow: hidden;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: transparent;
    color: var(--ads-color-text);
    font: inherit;
    text-align: start;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
  }

  .ads-picker-preset:hover:not(:disabled) {
    background: var(--ads-picker-cell-hover-bg);
  }

  .ads-picker-preset:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-picker-preset:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  .ads-picker-footer {
    box-sizing: border-box;
    min-width: 100%;
    border-block-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  /*
   * As wide as what is above it and its buttons, whatever its text asks for: the buttons of a narrow panel (the columns of a
   * time) widen it.
   */
  .ads-picker-extra {
    box-sizing: border-box;
    width: 0;
    min-width: 100%;
    padding: 8px 12px;
    overflow-wrap: anywhere;
  }

  .ads-picker-extra + .ads-picker-actions {
    border-block-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  .ads-picker-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: var(--ads-picker-actions-height);
    padding-inline: 12px;
  }

  /* Two buttons with long texts share the width of a calendar; each text ends with an ellipsis. */
  .ads-picker-actions > :global(.ads-btn) {
    max-width: calc((var(--ads-picker-panel-width) - 32px) / 2);
  }

  .ads-picker-actions > :global(.ads-btn > .ads-btn-content) {
    flex-shrink: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The panel of a phone is no wider than the screen: the presets go above and the parts stand in a column. */
  @media (max-width: 480px) {
    .ads-picker-popup {
      flex-direction: column;
    }

    .ads-picker-presets {
      display: flex;
      flex-wrap: wrap;
      width: var(--ads-picker-panel-width);
      /* Three rows and a part of the fourth. */
      max-height: 120px;
      contain: none;
      border-inline-end: 0;
      border-block-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
    }

    .ads-picker-presets > li {
      min-width: 0;
      max-width: 100%;
    }

    .ads-picker-preset {
      width: auto;
      max-width: 100%;
    }

    .ads-picker-body-row {
      flex-direction: column;
    }
  }

  @media (forced-colors: active) {
    .ads-picker-popup {
      border: 1px solid CanvasText;
    }
  }
</style>
