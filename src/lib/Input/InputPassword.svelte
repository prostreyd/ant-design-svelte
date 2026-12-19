<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { pick } from '../internal/config/merge.js';
  import type { InputFocusOptions, InputPasswordProps } from './types.js';
  import Input from './Input.svelte';
  import InputIcon from './InputIcon.svelte';

  let {
    value = $bindable(''),
    visible = $bindable(false),
    visibilityToggle = true,
    onvisiblechange,
    iconRender: iconRenderOwn = undefined,
    suffix = undefined,
    disabled: disabledProp = undefined,
    ...rest
  }: InputPasswordProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'input'));
  // The look of the `inputPassword` key of the providers above joins the field's own (ConfigProvider, Q10, C13).
  const look = $derived(config.current.components.inputPassword as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const iconRender = $derived(pick(iconRenderOwn, look?.iconRender as typeof iconRenderOwn, undefined));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  let inner: ReturnType<typeof Input> | undefined = $state();

  const toggleConfig = $derived(typeof visibilityToggle === 'object' ? visibilityToggle : undefined);
  const toggleShown = $derived(visibilityToggle !== false);

  function toggle(): void {
    const next = !visible;
    visible = next;
    onvisiblechange?.(next);
  }

  /** Moves focus to the input; `cursor` places the caret or selects the text. */
  export function focus(options?: InputFocusOptions): void {
    inner?.focus(options);
  }

  /** Removes focus from the input. */
  export function blur(): void {
    inner?.blur();
  }
</script>

{#snippet affix()}
  {#if typeof suffix === 'string'}{suffix}{:else if suffix}{@render suffix()}{/if}
  {#if toggleShown}
    <!-- A native button; a press does not take focus from the field. The name stays, `aria-pressed` follows the state. -->
    <button
      type="button"
      class="ads-input-password-toggle"
      aria-label={toggleConfig?.label ?? lang?.showPassword ?? 'Show password'}
      aria-pressed={visible}
      tabindex={toggleConfig?.tabIndex}
      {disabled}
      onmousedown={(event) => event.preventDefault()}
      onclick={toggle}
    >
      {#if iconRender}
        {@render iconRender(visible)}
      {:else}
        <InputIcon name={visible ? 'eye' : 'eye-off'} />
      {/if}
    </button>
  {/if}
{/snippet}

<Input
  bind:this={inner}
  bind:value
  {...rest}
  class={joinClass(look?.class, rest.class)}
  style={joinStyle(look?.style, rest.style)}
  classNames={joinClassNames(look?.classNames, rest.classNames)}
  styles={joinStyles(look?.styles, rest.styles)}
  {disabled}
  type={visible ? 'text' : 'password'}
  suffix={suffix || toggleShown ? affix : undefined}
/>

<style>
  .ads-input-password-toggle {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: var(--ads-input-icon-color);
    font: inherit;
    font-size: var(--ads-input-icon-size);
    line-height: 1;
    cursor: pointer;
    transition: color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-input-password-toggle:not(:first-child) {
    margin-inline-start: var(--ads-input-gap);
  }

  .ads-input-password-toggle:hover:not(:disabled) {
    color: var(--ads-input-icon-color-hover);
  }

  .ads-input-password-toggle:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-input-password-toggle:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-input-password-toggle {
      transition: none;
    }
  }
</style>
