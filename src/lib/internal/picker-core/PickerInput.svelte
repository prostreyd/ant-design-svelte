<script lang="ts">
  /* An input of a picker field: it takes the font and the line of the frame around it (PickerField). */
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { classList } from '../semantic.js';

  type Props = HTMLInputAttributes & {
    element?: HTMLInputElement;
    /**
     * The value as it is chosen, said as the description of the input. Orca does not say the text of an editable combo box when
     * it takes the focus, so the value is also given as a description (specs/date-picker.md, D10).
     */
    description?: string;
  };

  let { element = $bindable(), class: customClass, description = '', 'aria-describedby': describedby, ...rest }: Props = $props();

  const uid = $props.id();
  const descriptionId = `${uid}-value`;
  const describedBy = $derived([describedby, description ? descriptionId : undefined].filter(Boolean).join(' ') || undefined);
</script>

<input {...rest} aria-describedby={describedBy} class={classList('ads-picker-input', customClass as string | undefined)} bind:this={element} />{#if description}<span hidden id={descriptionId}>{description}</span>{/if}

<style>
  .ads-picker-input {
    flex: 1 1 auto;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: calc(var(--_fs) * var(--_lh));
    margin: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    text-overflow: ellipsis;
    cursor: inherit;
  }

  .ads-picker-input::placeholder {
    color: var(--ads-input-placeholder);
    opacity: 1;
  }

  /* A placeholder is bright enough to read (the dark theme, tokens-accessible.css); a disabled field greys it like its
     text, so that it does not look usable. */
  .ads-picker-input:disabled::placeholder {
    color: var(--ads-color-text-disabled);
  }

  /* Also one end of a range whose other end can be used. */
  .ads-picker-input:disabled {
    color: var(--ads-color-text-disabled);
    -webkit-text-fill-color: currentColor;
  }

  @media (forced-colors: active) {
    .ads-picker-input:disabled {
      color: GrayText;
    }
  }
</style>
