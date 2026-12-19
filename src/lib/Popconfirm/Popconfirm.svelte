<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClassNames, joinStyles, type PresetLook } from '../internal/config/look.js';
  /**
   * Popconfirm: a question with OK and Cancel next to the control that starts an action (specs/popconfirm.md). It is a
   * Popover whose card is an alert dialog named by the question; a press opening moves focus to Cancel, the safe answer.
   */
  import Button from '../Button/Button.svelte';
  import Popover from '../Popover/Popover.svelte';
  import Icon from '../internal/icons/Icon.svelte';
  import { providePopupDialog } from '../internal/popup/dialog.js';
  import { classList, styleText } from '../internal/semantic.js';
  import type { PopconfirmButtonText, PopconfirmProps, PopconfirmText } from './types.js';

  const uid = $props.id();

  let {
    title,
    description,
    icon,
    okText: okTextOwn = undefined,
    cancelText: cancelTextOwn = undefined,
    okType = 'primary',
    okButtonProps,
    cancelButtonProps,
    showCancel = true,
    closeWhilePending = true,
    disabled = false,
    onconfirm,
    oncancel,
    children,
    open = $bindable(false),
    onopenchange,
    trigger = 'click',
    placement = 'top',
    mouseEnterDelay = 0.1,
    mouseLeaveDelay = 0.1,
    arrow = true,
    autoAdjustOverflow = true,
    color,
    zIndex,
    container,
    destroyOnHidden = false,
    anchor,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined
  }: PopconfirmProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'popconfirm'));
  const okText = $derived(pick(okTextOwn, lang?.okText, 'OK'));
  const cancelText = $derived(pick(cancelTextOwn, lang?.cancelText, 'Cancel'));
  // The look of the `popconfirm` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const look = $derived(config.current.components.popconfirm as PresetLook | undefined);
  const classNames = $derived(joinClassNames(look?.classNames, ownClassNames));
  const styles = $derived(joinStyles(look?.styles, ownStyles));

  const titleId = $derived(`ads-popconfirm-${uid}-title`);
  const descriptionId = $derived(`ads-popconfirm-${uid}-description`);

  const filled = (value: PopconfirmText | undefined) => value !== undefined && value !== null && value !== '';
  const hasTitle = $derived(filled(title));
  const hasDescription = $derived(filled(description));

  providePopupDialog({
    role: () => 'alertdialog',
    labelledby: () => (hasTitle ? titleId : undefined),
    describedby: () => (hasDescription ? descriptionId : undefined),
    disabled: () => disabled
  });

  // ---- Open and closed -------------------------------------------------------------------------------------

  /** Each opening and closing starts a new round: a Promise of an earlier round does not close a later opening. */
  let round = 0;
  let wasOpen = open;
  $effect.pre(() => {
    if (open !== wasOpen) {
      wasOpen = open;
      round += 1;
      okPending = false;
    }
  });

  /** Closes it on behalf of the user (OK, Cancel). */
  function close(): void {
    if (!open) return;
    open = false;
    onopenchange?.(false);
  }

  /**
   * A change asked by the Popover (the trigger, Escape, a press outside, Tab out). While OK waits, `closeWhilePending={false}`
   * refuses the closing; Cancel and the end of the wait still close it.
   */
  let refused = false;
  function requestOpen(next: boolean): void {
    refused = !next && okPending && !closeWhilePending;
    if (!refused) open = next;
  }

  /** Reports what the Popover changed, unless it was refused. */
  function reportOpen(next: boolean): void {
    if (refused) {
      refused = false;
      return;
    }
    onopenchange?.(next);
  }

  // ---- OK and Cancel ---------------------------------------------------------------------------------------

  /** OK waits for the Promise that `onconfirm` returned. */
  let okPending = $state(false);
  const okLoading = $derived(Boolean(okPending || okButtonProps?.loading));

  const isThenable = (value: unknown): value is PromiseLike<unknown> =>
    typeof value === 'object' && value !== null && typeof (value as { then?: unknown }).then === 'function';

  function handleOk(event: MouseEvent): void {
    // A second press while OK waits never gets here: a loading Button does not pass the click on. The consumer's own
    // `onclick` does not stop `onconfirm` (React #59294).
    okButtonProps?.onclick?.(event);
    const result = onconfirm?.(event);
    if (!isThenable(result)) {
      close();
      return;
    }
    const mine = round;
    okPending = true;
    Promise.resolve(result).then(
      () => {
        if (round !== mine) return;
        okPending = false;
        close();
      },
      () => {
        if (round === mine) okPending = false;
      }
    );
  }

  function handleCancel(event: MouseEvent): void {
    cancelButtonProps?.onclick?.(event);
    oncancel?.(event);
    close();
  }

  // ---- Parts -----------------------------------------------------------------------------------------------

  const popoverClassNames = $derived({
    root: classList('ads-popconfirm', classNames?.root),
    container: classNames?.container,
    arrow: classNames?.arrow
  });
  // The popconfirm layer (1060) sits between the dropdown and the tooltip layers: the root reads its own z-index token.
  const popoverStyles = $derived({
    root: { '--ads-popover-z-index': 'var(--ads-popconfirm-z-index)', ...styles?.root },
    container: styles?.container,
    arrow: styles?.arrow
  });
</script>

{#snippet text(value: PopconfirmText | PopconfirmButtonText)}
  {#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
{/snippet}

{#snippet body()}
  <div class="ads-popconfirm-inner">
    <div class="ads-popconfirm-message">
      {#if icon !== null}
        <span class={classList('ads-popconfirm-icon', classNames?.icon)} style={styleText(styles?.icon)} aria-hidden="true">
          {#if icon}{@render icon()}{:else}<Icon name="warning" />{/if}
        </span>
      {/if}
      {#if hasTitle || hasDescription}
        <div class="ads-popconfirm-text">
          {#if hasTitle}
            <div class={classList('ads-popconfirm-title', classNames?.title)} style={styleText(styles?.title)} id={titleId}>
              {@render text(title as PopconfirmText)}
            </div>
          {/if}
          {#if hasDescription}
            <div
              class={classList('ads-popconfirm-description', classNames?.content)}
              style={styleText(styles?.content)}
              id={descriptionId}
            >
              {@render text(description as PopconfirmText)}
            </div>
          {/if}
        </div>
      {/if}
    </div>
    <div class={classList('ads-popconfirm-buttons', classNames?.buttons)} style={styleText(styles?.buttons)}>
      {#if showCancel}
        <Button size="small" {...cancelButtonProps} onclick={handleCancel} data-ads-popconfirm-cancel="">
          {@render text(cancelText)}
        </Button>
      {/if}
      <Button size="small" type={okType} {...okButtonProps} loading={okLoading} onclick={handleOk} data-ads-popconfirm-ok="">
        {@render text(okText)}
      </Button>
    </div>
  </div>
{/snippet}

<Popover
  bind:open={() => open, requestOpen}
  onopenchange={reportOpen}
  content={body}
  {trigger}
  {placement}
  {mouseEnterDelay}
  {mouseLeaveDelay}
  {arrow}
  {autoAdjustOverflow}
  {color}
  {zIndex}
  {container}
  {destroyOnHidden}
  {anchor}
  classNames={popoverClassNames}
  styles={popoverStyles}
>
  {@render children?.()}
</Popover>

<style>
  .ads-popconfirm-message {
    display: flex;
    gap: var(--ads-popconfirm-icon-gap);
    margin-bottom: var(--ads-popconfirm-gap);
    color: var(--ads-popover-color);
  }

  /* As tall as the first line of the title, so the mark stands in the middle of it. */
  .ads-popconfirm-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    height: 1.5714285714285714em;
    color: var(--ads-popconfirm-icon-color);
    font-size: var(--ads-font-size);
    line-height: 1;
  }

  .ads-popconfirm-text {
    display: flex;
    flex-direction: column;
    gap: var(--ads-popconfirm-description-gap);
    min-width: 0;
  }

  .ads-popconfirm-title {
    color: var(--ads-popover-title-color);
    font-weight: 600;
  }

  .ads-popconfirm-buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--ads-popconfirm-buttons-gap);
  }

  /* The system colors replace the warning color; said here too, for an engine that only matches the media query. */
  @media (forced-colors: active) {
    .ads-popconfirm-icon {
      color: CanvasText;
    }
  }
</style>
