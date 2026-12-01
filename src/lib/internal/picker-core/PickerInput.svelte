<script lang="ts">
  /* An input of a picker field: it takes the font and the line of the frame around it (PickerField). */
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { classList } from '../semantic.js';

  type Props = HTMLInputAttributes & { element?: HTMLInputElement };

  let { element = $bindable(), class: customClass, ...rest }: Props = $props();
</script>

<input {...rest} class={classList('ads-picker-input', customClass as string | undefined)} bind:this={element} />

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

  .ads-picker-input:disabled {
    -webkit-text-fill-color: currentColor;
  }
</style>
