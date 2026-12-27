<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  import { tick } from 'svelte';
  import type { InputFocusOptions, InputOTPProps } from './types.js';
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { INPUT_SIZES, INPUT_VARIANTS, normalizeSize } from './field.js';
  import { setCompact } from '../internal/compact/context.js';
  import Input from './Input.svelte';

  let {
    value = $bindable(''),
    length = 6,
    mask = false,
    formatter,
    separator = undefined,
    disabled: disabledProp = undefined,
    size: sizeProp = undefined,
    variant: variantProp = undefined,
    status = undefined,
    autocomplete = 'one-time-code',
    onchange,
    oninput,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    'aria-required': required = undefined,
    ...rest
  }: InputOTPProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `otp` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.otp as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, INPUT_SIZES) ?? 'medium');
  const variant = $derived(
    variantProp ?? (preset?.variant as typeof variantProp) ?? fromList(config.current.variant, INPUT_VARIANTS) ?? 'outlined'
  );

  // The cells are not part of a compact block around them (specs/space.md, C10).
  setCompact(undefined);

  let group: HTMLElement | undefined = $state();
  let cells: Array<ReturnType<typeof Input> | undefined> = $state([]);
  // Whether an IME composition is open in a cell: its text is taken when the composition ends.
  let composing = false;
  // The cell that took the focus last.
  let used = 0;

  // A bad length is a mistake while developing; a production build falls back to the default.
  const count = $derived.by(() => {
    if (Number.isInteger(length) && length >= 1) return length;
    if (!isProduction()) throw new RangeError('InputOTP length must be a positive integer.');
    return 6;
  });

  // The mask character: `true` is a bullet, a string is its first character.
  const maskChar = $derived.by(() => {
    if (mask === true) return '•';
    if (typeof mask !== 'string' || mask === '') return undefined;
    if ([...mask].length > 1 && !isProduction()) {
      throw new RangeError('InputOTP mask must be a single character.');
    }
    return [...mask][0];
  });

  // The text as code points: one per cell, no gaps, never more than there are cells.
  const chars = $derived([...(value ?? '')].slice(0, count));
  // The last cell that can take focus: the first empty one, or the last one when all are filled.
  const lastOpen = $derived(Math.min(chars.length, count - 1));
  const shown = $derived([...(formatter ? formatter(chars.join('')) : chars.join(''))]);

  // A cell is as wide as the field is high, and has no inline padding (the character is centered). With less room the cells shrink together.
  // Beside a text as the separator they give up their room first, down to a character (or their share of what the gaps
  // leave), and only then the text is cut: a short one, as a dash, stays whole.
  const cellShrink = $derived(
    typeof separator === 'string' && separator !== ''
      ? `flex: 0 1000000 auto; min-width: min(1em, (100% - ${2 * (count - 1)} * var(--ads-input-otp-gap)) * 0.6 / ${count});`
      : 'flex: 0 1 auto; min-width: 0;'
  );
  const cellStyle = $derived(
    `${cellShrink} width: var(${
      { large: '--ads-control-height-lg', medium: '--ads-control-height', small: '--ads-control-height-sm' }[normalizeSize(size)]
    }); --_pi: 0px;`
  );

  /** The accessible name of a cell (English; the locale of ConfigProvider does not change it). */
  const cellLabel = (index: number): string => `Character ${index + 1} of ${count}`;

  function display(index: number): string {
    if (maskChar !== undefined) return index < chars.length ? maskChar : '';
    return shown[index] ?? '';
  }

  /** Puts `incoming` into the cells from `index`, replacing what is there; an empty text removes the character at `index`. */
  function apply(index: number, incoming: string): void {
    const next = [...chars];
    const added = [...incoming];
    const at = Math.min(index, next.length);
    if (added.length === 0) next.splice(at, 1);
    else next.splice(at, added.length, ...added);
    const text = next.slice(0, count).join('');
    const before = chars.join('');
    const replaced = chars.slice(at, at + added.length).join('');
    const changed = text !== before;
    value = text;
    if (changed) {
      oninput?.(Array.from({ length: count }, (_, i) => [...text][i] ?? ''));
      if ([...text].length === count) onchange?.(text);
    }
    // The parent kept the old text (a function binding): the focus stays for the next try. A parent that writes the code in
    // capitals keeps it too when the letter was there already; that letter was taken.
    const refused = changed && chars.join('') === before && sameText(incoming) !== sameText(replaced);
    focusCell(refused ? at : at + added.length);
  }

  /** A text without its letter case and its width (a full-width digit is the digit). */
  const sameText = (text: string): string => text.normalize('NFKC').toLowerCase();

  // After the render, so a cell whose character just changed is selected with its new text. Focus only moves inside the group: a code
  // typed before hydration is taken when the user may be in another field already.
  function focusCell(index: number): void {
    void tick().then(() => {
      if (group?.contains(document.activeElement)) cells[Math.max(0, Math.min(index, count - 1))]?.focus({ cursor: 'all' });
    });
  }

  function handleCellChange(index: number, raw: string): void {
    if (composing) return;
    // The text of the cell without the character it showed before the edit (a typed character lands next to it).
    const previous = display(index);
    let incoming = raw;
    if (previous !== '' && incoming.length > previous.length) {
      if (incoming.startsWith(previous)) incoming = incoming.slice(previous.length);
      else if (incoming.endsWith(previous)) incoming = incoming.slice(0, incoming.length - previous.length);
    }
    // Several characters at once are a whole code from the browser (autofill), not a key: cleaned as a pasted one.
    if ([...incoming].length > 1) {
      incoming = cleanCode(incoming);
      if (incoming === '') return;
    }
    apply(index, incoming);
  }

  /** A code is often copied as "123 456" or "123-456": the spaces and the hyphens are not a part of it. */
  const cleanCode = (text: string): string => text.replace(/[\s\-\u2010-\u2015\u2212]+/g, '');

  /**
   * The character the cell already shows, typed again: the text of the input did not change, so there is no `onchange`,
   * but the key was pressed and the focus goes on. Under a mask the shown character says nothing about the typed one.
   */
  function handleSameCharacter(index: number, text: string): void {
    if (composing || maskChar !== undefined || text === '' || text !== display(index)) return;
    focusCell(index + 1);
  }

  function handleCompositionEnd(index: number, event: CompositionEvent): void {
    composing = false;
    handleSameCharacter(index, (event.currentTarget as HTMLInputElement).value);
  }

  function handleKeydown(index: number, event: KeyboardEvent): void {
    // 229: the key belonged to an IME. Safari sends the key that ends a composition after it, no longer marked as composing.
    if (event.isComposing || event.keyCode === 229) return;
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (index < chars.length) apply(index, '');
      else if (index > 0) apply(index - 1, '');
    } else if (event.key === 'Delete') {
      event.preventDefault();
      if (index < chars.length) apply(index, '');
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const forward = (event.key === 'ArrowRight') !== rtl;
      focusCell(index + (forward ? 1 : -1));
    }
  }

  function handlePaste(index: number, event: ClipboardEvent): void {
    event.preventDefault();
    // Nothing to paste (an empty clipboard, no text in it, or only spaces) changes nothing: an empty text would remove a character.
    const pasted = cleanCode(event.clipboardData?.getData('text') ?? '');
    if (pasted !== '') apply(index, pasted);
  }

  // A cell past the first empty one cannot be filled (the text has no gaps): focus goes to the first empty cell. Such a cell is
  // no Tab stop either, or Tab would come back from it and never leave the group.
  function handleFocus(index: number, event: FocusEvent): void {
    used = index;
    if (index > lastOpen) focusCell(lastOpen);
    else (event.currentTarget as HTMLInputElement).select();
  }

  // The same for a code that gets shorter around the cell in use: an application empties a wrong one.
  $effect(() => {
    if (used > lastOpen) focusCell(lastOpen);
  });

  // The browser puts the caret where the mouse button is released, after `click` handlers too in some browsers: the character stays
  // selected only when that is prevented. The other buttons keep their own work (the middle one pastes on Linux), and a mouse
  // dragged out of a cell and released over another one leaves that one alone.
  function handleMouseup(event: MouseEvent): void {
    const cell = event.currentTarget as HTMLInputElement;
    if (event.button !== 0 || !cell.matches(':focus')) return;
    event.preventDefault();
    cell.select();
  }

  // The selected character would be dragged as a text: moved into another cell, it changes the code.
  function handleDragstart(event: DragEvent): void {
    event.preventDefault();
  }

  // A group is not labelable: a click on its `<label for>` would do nothing. It is heard on the label itself, so that a
  // `stopPropagation` around it does not matter. A link or a button inside the label keeps its click, a selected text its selection.
  function focusFromLabel(this: HTMLLabelElement, event: MouseEvent): void {
    const pressed = (event.target as Element).closest('a[href], button, input, select, textarea, [tabindex], label');
    if (event.defaultPrevented || pressed !== this) return;
    const selection = getSelection();
    if (selection && !selection.isCollapsed && selection.getRangeAt(0).intersectsNode(this)) return;
    focus();
  }

  function findLabel(event: MouseEvent): void {
    const label = rest.id && event.target instanceof Element ? event.target.closest('label') : null;
    if (label && label.htmlFor === rest.id) label.addEventListener('click', focusFromLabel, { once: true });
  }

  /** Moves focus to the first empty cell (the last one when all are filled). */
  export function focus(options?: InputFocusOptions): void {
    cells[lastOpen]?.focus(options);
  }

  /** Removes focus from the cell that has it. */
  export function blur(): void {
    for (const cell of cells) cell?.blur();
  }
</script>

<svelte:document onclickcapture={findLabel} />

<!--
  A group of single-character inputs. The characters live in one string (`value`), and cell `i` shows the `i`-th
  character of it, so the cells never have gaps. Each cell is an `Input`, so the sizes, variants and statuses are
  those of the input. A group cannot be required, so `aria-required` (a `Form.Item` gives it) goes to the cells.
-->
<div
  {...rest}
  bind:this={group}
  role="group"
  class={classList('ads-input-otp', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  {#each { length: count }, index (index)}
    <Input
      bind:this={cells[index]}
      bind:value={() => display(index), () => {}}
      type="text"
      style={cellStyle}
      classNames={{ input: classNames?.input }}
      styles={{ input: { 'text-align': 'center', ...styles?.input } }}
      {size}
      {variant}
      {status}
      {disabled}
      {autocomplete}
      autocapitalize="off"
      spellcheck={false}
      aria-label={cellLabel(index)}
      aria-required={required}
      tabindex={index > lastOpen ? -1 : undefined}
      onchange={(next) => handleCellChange(index, next)}
      oninput={(event) => handleSameCharacter(index, event.currentTarget.value)}
      onkeydown={(event) => handleKeydown(index, event)}
      onpaste={(event) => handlePaste(index, event)}
      onfocus={(event) => handleFocus(index, event)}
      onmouseup={handleMouseup}
      ondragstart={handleDragstart}
      oncompositionstart={() => (composing = true)}
      oncompositionend={(event) => handleCompositionEnd(index, event)}
    />
    {#if separator && index < count - 1}
      <span
        class={classList('ads-input-otp-separator', typeof separator === 'string' && 'ads-input-otp-separator-shrink', classNames?.separator)}
        style={styleText(styles?.separator)}
        >{#if typeof separator === 'string'}<span class="ads-input-otp-separator-text">{separator}</span>{:else}{@render separator(index)}{/if}</span
      >
    {/if}
  {/each}
</div>

<style>
  .ads-input-otp {
    display: inline-flex;
    /* In a flex row the cells shrink too, instead of going past its end. */
    min-width: 0;
    max-width: 100%;
    align-items: center;
    gap: var(--ads-input-otp-gap);
    font-family: var(--ads-font-family);
  }

  .ads-input-otp-separator {
    display: inline-flex;
    flex: none;
    align-items: center;
    color: var(--ads-color-text);
  }

  /* A long text between the cells is cut, so that the cells keep room for a character. */
  .ads-input-otp-separator-shrink {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-input-otp-separator-text {
    min-width: 0;
    max-width: 3em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
