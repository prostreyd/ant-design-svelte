<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { localeSection } from '../internal/config/locale.js';
  import type { Snippet } from 'svelte';
  import { untrack } from 'svelte';
  import Col from '../Grid/Col.svelte';
  import Row from '../Grid/Row.svelte';
  import Tooltip from '../Tooltip/Tooltip.svelte';
  import { isProduction } from '../internal/env.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { setFieldStatus } from '../internal/status/context.js';
  import FeedbackIcon from './FeedbackIcon.svelte';
  import { getFormContext, type FormContext } from './context.js';
  import { itemColumns, staysBeside } from './layout.js';
  import { clone, lookupRules, pathId, pathKey, pathText, toPath } from './path.js';
  import { createForm, type FieldEntry } from './store.svelte.js';
  import type {
    FormField,
    FormItemLayout,
    FormItemProps,
    FormLabelAlign,
    FormNamePathPart,
    FormRule,
    FormRuleConfig,
    FormTooltipConfig,
    FormValidateStatus,
    FormValidateTrigger
  } from './types.js';

  const ITEM_LAYOUTS = ['horizontal', 'vertical'] as const satisfies readonly FormItemLayout[];

  const LABEL_ALIGNS = ['start', 'end'] as const satisfies readonly FormLabelAlign[];
  const STATUSES = ['success', 'warning', 'error', 'validating'] as const satisfies readonly FormValidateStatus[];

  // Between the text of a label and its `(optional)`: the compiler drops a space at the start of a block.
  const SPACE = ' ';

  const isGiven = (value: unknown): boolean => value !== undefined && value !== null && value !== '';

  const uid = $props.id();

  let {
    name,
    label,
    rules,
    required,
    help,
    extra,
    tooltip,
    hasFeedback = false,
    validateStatus,
    validateFirst = false,
    validateTrigger,
    validateDebounce,
    dependencies,
    initialValue,
    hidden = false,
    preserve,
    messageVariables,
    colon,
    labelAlign,
    labelWrap,
    labelCol,
    wrapperCol,
    layout,
    htmlFor,
    class: customClass,
    style,
    children,
    ...rest
  }: FormItemProps = $props();

  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'form'));

  // An item outside a `Form` is a plain row: it has the defaults and a store of its own.
  const standalone = {
    form: createForm(),
    id: uid,
    name: undefined,
    layout: 'horizontal',
    labelCol: undefined,
    wrapperCol: undefined,
    labelAlign: 'end',
    labelWrap: false,
    colon: true,
    requiredMark: true,
    validateTrigger: ['change'],
    rules: undefined,
    preserve: true,
    disabled: undefined,
    size: undefined,
    variant: undefined,
    tooltip: undefined,
    classNames: {},
    styles: {},
    feedbackIcons: {}
  } satisfies FormContext;
  const ctx: FormContext = getFormContext() ?? standalone;

  // A name given as a new list with the same steps is the same name: the field must not leave and come back.
  const nameKey = $derived(name === undefined ? undefined : pathKey(toPath(name)));
  const path = $derived.by(() => {
    if (nameKey === undefined) return undefined;
    const steps = untrack(() => toPath(name!));
    // An empty path is not a field but all the values: the control would show them and store nothing.
    if (steps.length === 0 && !isProduction()) throw new RangeError('FormItem name must have at least one step. Leave it out for an item without a field.');
    return steps;
  });
  const itemLayout = $derived(
    layout === undefined ? ctx.layout : resolveOption('FormItem', 'layout', layout, ITEM_LAYOUTS, 'horizontal')
  );

  // ---- ids ------------------------------------------------------------------------------------------------------
  // `<form name>_<field name>`, as the ids of Ant Design; a form without a name uses its own unique id instead, so two
  // forms with the same field names never share ids.
  const controlId = $derived(
    path ? `${ctx.name ?? ctx.id}_${pathId(path)}` : `${uid}`
  );
  const helpId = $derived(`${controlId}_help`);
  const extraId = $derived(`${controlId}_extra`);
  const labelId = $derived(`${controlId}_label`);

  // ---- rules and the state of the field -------------------------------------------------------------------------
  const triggers = $derived(
    validateTrigger === undefined
      ? ctx.validateTrigger
      : ((Array.isArray(validateTrigger) ? [...validateTrigger] : [validateTrigger]) as FormValidateTrigger[])
  );

  // The rules of the form for this name come first, then the item's own.
  function currentRules(): FormRuleConfig[] {
    const own = path ? lookupRules<FormRule>(ctx.rules, path) : [];
    return [...own, ...(rules ?? [])].map((rule) => (typeof rule === 'function' ? rule(ctx.form) : rule));
  }

  const isRequired = $derived(required ?? currentRules().some((rule) => rule.required === true));
  const labelText = $derived(typeof label === 'string' ? label : undefined);

  const meta = $derived(path ? ctx.form.fieldMeta(path) : { touched: false, validating: false, validated: false, errors: [] as string[], warnings: [] as string[] });

  const givenStatus = $derived(
    validateStatus ? resolveOption<FormValidateStatus | ''>('FormItem', 'validateStatus', validateStatus, STATUSES, '') : ''
  );
  const status = $derived.by((): FormValidateStatus | undefined => {
    if (givenStatus) return givenStatus;
    if (meta.validating) return 'validating';
    if (meta.errors.length > 0) return 'error';
    if (meta.warnings.length > 0) return 'warning';
    if (hasFeedback && meta.validated) return 'success';
    return undefined;
  });
  const controlStatus = $derived(status === 'error' || status === 'warning' ? status : undefined);
  // The fields of the library inside take it by themselves (specs/form.md, S1); any other control gets it from `field.status`.
  setFieldStatus({
    get current() {
      return controlStatus;
    }
  });

  // ---- the messages ---------------------------------------------------------------------------------------------
  type Message = { key: string; kind: 'error' | 'warning' | 'help'; content: string | Snippet };

  const messages = $derived.by((): Message[] => {
    if (help === false) return [];
    if (help !== undefined && isGiven(help)) {
      const kind = status === 'error' ? 'error' : status === 'warning' ? 'warning' : 'help';
      return [{ key: 'help', kind, content: help }];
    }
    const seen: Record<string, number> = {};
    const list: Message[] = [];
    for (const [kind, texts] of [['error', meta.errors], ['warning', meta.warnings]] as const) {
      for (const text of texts) {
        const id = `${kind}\u0000${text}`;
        const count = seen[id] ?? 0;
        seen[id] = count + 1;
        list.push({ key: `${id}\u0000${count}`, kind, content: text });
      }
    }
    return list;
  });
  const hasMessages = $derived(messages.length > 0);
  const hasExtra = $derived(isGiven(extra));
  const describedBy = $derived([hasMessages ? helpId : '', hasExtra ? extraId : ''].filter(Boolean).join(' '));

  // ---- what the control gets ------------------------------------------------------------------------------------
  const attrs = $derived.by(() => {
    const result: Record<string, string> = { id: controlId };
    if (describedBy) result['aria-describedby'] = describedBy;
    if (controlStatus === 'error') result['aria-invalid'] = 'true';
    if (isRequired) result['aria-required'] = 'true';
    if (label !== undefined && label !== null) result['aria-labelledby'] = labelId;
    return result;
  });

  function makeEntry(fieldPath: FormNamePathPart[]): FieldEntry {
    return {
      id: Symbol('field'),
      path: () => fieldPath,
      rules: () => currentRules(),
      triggers: () => triggers,
      validateFirst: () => validateFirst,
      debounce: () => validateDebounce,
      dependencies: () => (dependencies ?? []).map(toPath),
      variables: () => ({ name: labelText ?? pathText(fieldPath), ...(messageVariables ?? {}) }),
      preserve: () => preserve ?? ctx.preserve,
      composing: () => composing,
      controlId: () => controlId,
      container: () => content,
      hidden: () => hidden
    };
  }

  const entry = $derived(path ? makeEntry(path) : undefined);

  const feedbackShown = $derived(hasFeedback !== false && status !== undefined);

  const field: FormField = {
    get value() {
      return path ? ctx.form.valueAt(path) : undefined;
    },
    set value(next: unknown) {
      if (entry) ctx.form.userChange(entry, next);
    },
    get status() {
      return controlStatus;
    },
    get attrs() {
      return attrs;
    },
    get errors() {
      return meta.errors;
    },
    get warnings() {
      return meta.warnings;
    },
    get validating() {
      return meta.validating;
    },
    get touched() {
      return meta.touched;
    },
    get disabled() {
      return ctx.disabled;
    },
    get size() {
      return ctx.size;
    },
    get variant() {
      return ctx.variant;
    },
    get feedback() {
      return feedbackShown ? feedbackSnippet : undefined;
    }
  };

  // The value the item starts with, before the first render, so a server render shows it.
  let rendered = untrack(() => {
    if (!path) return undefined;
    if (initialValue !== undefined) ctx.form.setItemInitial(path, initialValue);
    return { value: clone(ctx.form.valueAt(path)) };
  });

  const warned: Record<string, true> = Object.create(null);
  $effect(() => {
    const store = ctx.form;
    const mine = entry;
    const fieldPath = path;
    if (!mine || !fieldPath) return;
    untrack(() => {
      if (initialValue !== undefined) store.setItemInitial(fieldPath, initialValue);
      if (!isProduction() && store.valueAt(fieldPath) === undefined && !warned[pathKey(fieldPath)]) {
        warned[pathKey(fieldPath)] = true;
        console.warn(
          `FormItem "${pathText(fieldPath)}": the field has no initial value. A control that binds it with a default of its ` +
            'own (Input, Switch, Checkbox) throws props_invalid_value. Give it one in `initialValues` of the Form, or `initialValue` on the item.'
        );
      }
    });
    const first = rendered;
    rendered = undefined;
    return store.register(mine, first);
  });

  // With a `model` on the form, a value that was changed from outside (a control that binds the model, code that assigns to
  // it) is a user change; the store tells it from its own writes.
  $effect(() => {
    if (entry) ctx.form.observe(entry);
  });

  // ---- the control box: IME and blur ----------------------------------------------------------------------------
  let content = $state<HTMLElement | null>(null);
  let composing = false;

  function compositionEnd(): void {
    composing = false;
    if (entry) ctx.form.compositionEnd(entry);
  }

  function focusOut(event: FocusEvent): void {
    // Focus that moves inside the control box (a clear button, a stepper) is not the control losing focus.
    const next = event.relatedTarget as Node | null;
    if (next && content?.contains(next)) return;
    if (entry) ctx.form.blur(entry);
  }

  // ---- the label and its tooltip --------------------------------------------------------------------------------
  const hasLabelColumn = $derived(label !== undefined);
  const effectiveColon = $derived((colon ?? ctx.colon) && itemLayout === 'horizontal' && ctx.layout !== 'inline');
  const effectiveAlign = $derived(
    itemLayout === 'vertical'
      ? 'start'
      : labelAlign === undefined
        ? ctx.labelAlign
        : resolveOption('FormItem', 'labelAlign', labelAlign, LABEL_ALIGNS, 'end')
  );
  const effectiveWrap = $derived(labelWrap ?? ctx.labelWrap);
  const requiredMark = $derived(ctx.requiredMark);
  const markSnippet = $derived(typeof requiredMark === 'function' ? requiredMark : undefined);
  const showStar = $derived(requiredMark === true && isRequired);
  const showOptional = $derived(requiredMark === 'optional' && !isRequired);

  const tooltipConfig = $derived.by((): FormTooltipConfig | undefined => {
    if (tooltip === undefined) return undefined;
    const own = typeof tooltip === 'string' || typeof tooltip === 'function' ? { title: tooltip } : tooltip;
    const merged = { ...(ctx.tooltip ?? {}), ...own };
    // Without a text the icon would open nothing.
    return isGiven(merged.title) ? merged : undefined;
  });

  const ownLabelCol = $derived(labelCol ?? ctx.labelCol);
  const ownWrapperCol = $derived(wrapperCol ?? ctx.wrapperCol);
  const columns = $derived(itemColumns(ctx.layout === 'inline' ? 'inline' : itemLayout, ownLabelCol, ownWrapperCol));
  const rowLayout = $derived(ctx.layout === 'inline' ? 'inline' : itemLayout);

  const rootClasses = $derived(
    classList(
      'ads-form-item',
      `ads-form-item-${rowLayout}`,
      rowLayout === 'horizontal' && staysBeside(ownLabelCol, ownWrapperCol) && 'ads-form-item-beside',
      config.current.componentSize === 'large' && 'ads-form-item-large',
      hidden && 'ads-form-item-hidden',
      status && `ads-form-item-has-${status}`,
      hasMessages && 'ads-form-item-with-help',
      ctx.classNames.root,
      customClass
    )
  );
  const rootStyle = $derived(styleText(ctx.styles.root, style));

  function iconFor(shown: FormValidateStatus): Snippet | undefined {
    const own = typeof hasFeedback === 'object' ? hasFeedback.icons[shown] : undefined;
    return own ?? ctx.feedbackIcons[shown];
  }
</script>

{#snippet feedbackSnippet()}
  <!-- Only handed out while there is a status (`feedbackShown`). -->
  {@const shown = status as FormValidateStatus}
  {@const custom = iconFor(shown)}
  {#if custom}
    {@render custom()}
  {:else}
    <FeedbackIcon status={shown} />
  {/if}
{/snippet}

{#snippet labelContent()}
  {#if typeof label === 'function'}
    {@render label()}
  {:else if label !== null && label !== undefined}
    {label}
  {/if}
{/snippet}

{#snippet colonMark()}
  {#if rowLayout === 'inline' || itemLayout !== 'vertical'}
    <span class="ads-form-item-colon" aria-hidden="true">{effectiveColon ? ':' : '\u00a0'}</span>
  {/if}
{/snippet}

{#snippet textOrSnippet(value: string | Snippet)}
  {#if typeof value === 'function'}
    {@render value()}
  {:else}
    {value}
  {/if}
{/snippet}

<div {...rest} class={rootClasses} style={rootStyle}>
  <Row
    class="ads-form-item-row"
    wrap={rowLayout === 'horizontal'}
    align={rowLayout === 'vertical' ? 'stretch' : undefined}
    style={rowLayout === 'vertical' ? 'flex-direction: column' : undefined}
  >
    {#if hasLabelColumn}
      <Col {...columns.label} class="ads-form-item-label-col">
        <div
          class={classList(
            'ads-form-item-label-box',
            `ads-form-item-label-${effectiveAlign}`,
            effectiveWrap && 'ads-form-item-label-wrap'
          )}
        >
          <label
            id={labelId}
            for={htmlFor === null ? undefined : (htmlFor ?? controlId)}
            class={classList(
              'ads-form-item-label',
              showStar && 'ads-form-item-label-required',
              itemLayout !== 'vertical' && 'ads-form-item-label-after',
              effectiveColon && 'ads-form-item-label-colon',
              effectiveWrap && !tooltipConfig && rowLayout !== 'vertical' && 'ads-form-item-label-lines',
              ctx.classNames.label
            )}
            style={styleText(ctx.styles.label)}
          >
            {#if markSnippet}
              <span class="ads-form-item-label-text">{@render markSnippet({ label: label as string | Snippet | null, required: isRequired })}</span>
            {:else}
              {#if showStar}<span class="ads-form-item-mark" aria-hidden="true">*</span>{/if}<span class="ads-form-item-label-text">{@render labelContent()}</span>{#if showOptional}{SPACE}<span class="ads-form-item-optional">{lang?.optional ?? '(optional)'}</span>{/if}
            {/if}<!-- With a tooltip the colon stands after its icon, outside the label. -->{#if !tooltipConfig}{@render colonMark()}{/if}
          </label>
          {#if tooltipConfig}
            {@const { icon, iconLabel, ...tooltipProps } = tooltipConfig}
            <Tooltip {...tooltipProps}>
              <button type="button" class={classList('ads-form-item-tooltip', typeof icon === 'string' && 'ads-form-item-tooltip-own')} aria-label={iconLabel ?? lang?.tooltip ?? 'More information'}>
                {#if typeof icon === 'function'}
                  {@render icon()}
                {:else if typeof icon === 'string'}
                  <span class="ads-form-item-tooltip-text">{icon}</span>
                {:else}
                  <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" focusable="false">
                    <circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.3" />
                    <path d="M6.2 6.3a1.9 1.9 0 1 1 2.7 1.7c-.6.3-.9.7-.9 1.3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
                    <circle cx="8" cy="11.5" r=".8" fill="currentColor" />
                  </svg>
                {/if}
              </button>
            </Tooltip>
            {@render colonMark()}
          {/if}
        </div>
      </Col>
    {/if}
    <!-- In an inline item the column of the control may become narrower than its content. -->
    <Col {...columns.control} style={rowLayout === 'inline' ? 'min-width: 0' : undefined}>
      <div
        bind:this={content}
        class={classList('ads-form-item-content', ctx.classNames.content)}
        style={styleText(ctx.styles.content)}
        oncompositionstart={() => (composing = true)}
        oncompositionend={compositionEnd}
        onfocusout={focusOut}
      >
        {@render children?.(field)}
      </div>
      <div class={classList('ads-form-item-additional', (hasMessages || hasExtra) && 'ads-form-item-additional-on')}>
        <div
          id={helpId}
          class={classList('ads-form-item-help', ctx.classNames.help)}
          style={styleText(ctx.styles.help)}
        >
          {#each messages as message (message.key)}
            <div
              class={classList(
                'ads-form-item-help-item',
                `ads-form-item-help-item-${message.kind}`,
                ctx.classNames.helpItem
              )}
              style={styleText(ctx.styles.helpItem)}
            >
              {@render textOrSnippet(message.content)}
            </div>
          {/each}
        </div>
        {#if hasExtra && extra !== undefined}
          <div
            id={extraId}
            class={classList('ads-form-item-extra', ctx.classNames.extra)}
            style={styleText(ctx.styles.extra)}
          >
            {@render textOrSnippet(extra)}
          </div>
        {/if}
      </div>
    </Col>
  </Row>
</div>

<style>
  .ads-form-item {
    --_mb: var(--ads-form-item-margin-bottom);
    /* The label stands on the line of its control, so both boxes are as high as a control of the form. */
    --_height: var(--ads-control-height);
    --_message-height: 24px;
    box-sizing: border-box;
    margin: 0 0 var(--_mb);
    padding: 0;
    color: var(--ads-color-text);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
    vertical-align: top;
    /* A message stands in the margin: scrolling to the item (`scrollToField`) shows it too. */
    scroll-margin-block-end: var(--_mb);
  }

  .ads-form-item-large {
    --_height: var(--ads-control-height-lg);
  }

  .ads-form-item-hidden {
    display: none;
  }

  .ads-form-item-inline {
    --_mb: 0px;
    display: flex;
    flex: 0 1 auto;
    min-width: 0;
    margin-inline-end: 16px;
  }

  .ads-form-item-inline > :global(.ads-form-item-row) {
    min-width: 0;
  }

  /*
   * A label longer than the form would take the room of the control down to nothing: both shrink in proportion to their
   * widths. Bounded by the item, it takes at most about two thirds of a phone beside a field.
   */
  .ads-form-item-inline > :global(.ads-form-item-row > .ads-form-item-label-col) {
    min-width: 0;
    max-width: calc(100% - 16px);
  }

  /* The label column. */
  .ads-form-item-label-box {
    display: flex;
    align-items: center;
    min-height: var(--_height);
    box-sizing: border-box;
  }

  .ads-form-item-label-end {
    justify-content: flex-end;
    text-align: end;
  }

  .ads-form-item-label-start {
    justify-content: flex-start;
    text-align: start;
  }

  .ads-form-item-label {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: 0;
    max-width: 100%;
    min-height: var(--_height);
    color: var(--ads-form-label-color);
    font-size: var(--ads-form-label-font-size);
    white-space: nowrap;
    overflow: hidden;
  }

  /* The text alone gives way: the star, `(optional)`, the icon and the colon stay whole beside its ellipsis. */
  .ads-form-item-label-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* A label that wraps is a line of text, its marks go with the words (also below: vertical, inline on a phone). */
  .ads-form-item-label-wrap .ads-form-item-label {
    display: block;
    min-height: 0;
    white-space: normal;
    overflow: visible;
    overflow-wrap: anywhere;
  }

  /* Every line keeps the room before the control, not only the last one with its colon. */
  .ads-form-item-label-lines {
    padding-inline-end: 8px;
  }

  .ads-form-item-label-lines > .ads-form-item-colon {
    margin-inline-end: 0;
  }

  .ads-form-item-label-wrap .ads-form-item-label-text {
    overflow: visible;
  }

  /* In a line of text the space before it is the room. */
  .ads-form-item-label-wrap .ads-form-item-optional,
  .ads-form-item-vertical .ads-form-item-optional {
    margin-inline-start: 0;
  }

  /* An inline star has no line break after it: it never stands alone above a long word. */
  .ads-form-item-label-wrap .ads-form-item-mark,
  .ads-form-item-vertical .ads-form-item-mark {
    display: inline;
  }

  /*
   * The star and the colon are elements with `aria-hidden`, not generated content: generated content is part of the
   * accessible name of the control, and "star Username colon" is not its name. Without a colon (colon={false}, inline
   * layout) the room after the label is kept with a no-break space, so labels line up either way.
   */
  .ads-form-item-mark {
    display: inline-block;
    flex: none;
    margin-inline-end: 4px;
    color: var(--ads-form-required-mark-color);
    font-size: var(--ads-form-label-font-size);
    line-height: 1;
  }

  /* Outside the label (after a tooltip icon) the colon looks like the text it ends. */
  .ads-form-item-label-box > .ads-form-item-colon {
    color: var(--ads-form-label-color);
    font-size: var(--ads-form-label-font-size);
  }

  .ads-form-item-colon {
    position: relative;
    flex: none;
    margin-block: 0;
    margin-inline: 2px 8px;
  }

  .ads-form-item-optional {
    flex: none;
    white-space: nowrap;
    margin-inline-start: 4px;
    color: var(--ads-form-extra-color);
  }

  .ads-form-item-tooltip {
    display: inline-flex;
    flex: none;
    align-items: center;
    margin: 0;
    margin-inline-start: 4px;
    padding: 0;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: none;
    color: var(--ads-form-tooltip-icon-color);
    font: inherit;
    cursor: help;
  }

  /* A text in place of the icon. */
  .ads-form-item-tooltip-own {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 50%;
  }

  .ads-form-item-tooltip-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-form-item-tooltip:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  /* Vertical layout: the label sits above the control. */
  .ads-form-item-vertical .ads-form-item-label-box {
    min-height: 0;
    padding-block-end: 8px;
  }

  .ads-form-item-vertical .ads-form-item-label {
    display: block;
    min-height: 0;
    white-space: normal;
    overflow: visible;
    overflow-wrap: anywhere;
  }

  .ads-form-item-vertical .ads-form-item-label-text {
    overflow: visible;
  }

  /*
   * Below 576 px the horizontal layout stacks the label above the control (see layout.ts for the columns), unless `xs`
   * columns keep the two on one line.
   */
  @media (max-width: 575px) {
    .ads-form-item-horizontal:not(.ads-form-item-beside) .ads-form-item-label-box {
      justify-content: flex-start;
      min-height: 0;
      padding-block-end: 8px;
      text-align: start;
    }
  }

  .ads-form-item-inline .ads-form-item-label-box {
    padding-inline-end: 0;
  }

  /*
   * A screen narrower than 400 px: an inline item takes a line of its own and reads as a vertical one, its label above
   * its control (specs/form.md, FORM-3). The columns are those of the row, so the row turns into a column.
   */
  @media (max-width: 399.98px) {
    /* The margin is 20 px there, and a line of the smaller text fits it. */
    .ads-form-item {
      --_message-height: 20px;
    }

    .ads-form-item-help,
    .ads-form-item-extra {
      line-height: 20px;
    }

    .ads-form-item-inline {
      --_mb: var(--ads-form-item-margin-bottom);
      display: block;
      flex: 0 0 100%;
      margin-inline-end: 0;
    }

    .ads-form-item-inline > :global(.ads-form-item-row) {
      flex-direction: column;
      align-items: stretch;
    }

    .ads-form-item-inline > :global(.ads-form-item-row > .ads-form-item-label-col) {
      max-width: none;
    }

    .ads-form-item-inline .ads-form-item-label-box {
      justify-content: flex-start;
      min-height: 0;
      padding-block-end: 8px;
      text-align: start;
    }

    .ads-form-item-inline .ads-form-item-label {
      display: block;
      min-height: 0;
      white-space: normal;
      overflow: visible;
      overflow-wrap: anywhere;
    }

    .ads-form-item-inline .ads-form-item-label-text {
      overflow: visible;
    }

    .ads-form-item-inline .ads-form-item-optional {
      margin-inline-start: 0;
    }

    .ads-form-item-inline .ads-form-item-mark {
      display: inline;
    }
  }

  /* The control column. */
  .ads-form-item-content {
    position: relative;
    display: flex;
    align-items: center;
    min-height: var(--_height);
    min-width: 0;
  }

  /*
   * A wrapper alone in the box (a plain `div`, a Row, a nested item) takes its whole width, as a block does; a width it
   * has of its own stays. Text beside it, which `:only-child` does not see, stays on its line. An engine that does not
   * know `:has()` leaves it as wide as its content.
   */
  .ads-form-item-content:has(
      > :global(div:only-child:not([class^='ads-'], [class*=' ads-'], [style^='width'], [style*=' width'], [style*=';width']))
    ),
  .ads-form-item-content:has(> :global(.ads-row:only-child)),
  .ads-form-item-content:has(> :global(.ads-form-item:only-child)) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    grid-auto-columns: fit-content(50%);
  }

  /*
   * The messages and the extra hint live in the space of the item's bottom margin: while they are shown, a negative
   * margin takes the margin away, so one line of message changes neither the height of the item nor the position of the
   * items below it (a longer message pushes them down by the extra lines only).
   */
  .ads-form-item-additional-on {
    margin-bottom: calc(-1 * var(--_mb));
  }

  .ads-form-item-help {
    font-size: var(--ads-font-size);
    overflow-wrap: anywhere;
  }

  /*
   * A message does not widen an inline item, or the items after it would move aside: it breaks to the width of the control.
   * A control narrower than 120 px (a Switch) gives way to the message up to that width, and to a hint up to 240 px: a hint
   * stands there from the start, but a long one would take the room of the label. In a grid the limits count for the
   * width the item asks for, and a control that got less holds its texts.
   */
  .ads-form-item-inline .ads-form-item-additional-on {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  .ads-form-item-inline .ads-form-item-additional-on > * {
    min-width: 100%;
    max-width: 120px;
  }

  .ads-form-item-inline .ads-form-item-additional-on > .ads-form-item-extra {
    max-width: 240px;
  }

  .ads-form-item-additional-on > .ads-form-item-help:not(:empty) {
    min-height: var(--_message-height);
  }

  .ads-form-item-help-item {
    color: var(--ads-form-help-color);
    animation: ads-form-help-in var(--ads-motion-duration-fast) var(--ads-motion-ease);
  }

  .ads-form-item-help-item-error {
    color: var(--ads-form-error-text);
  }

  .ads-form-item-help-item-warning {
    color: var(--ads-form-warning-text);
  }

  .ads-form-item-extra {
    min-height: var(--_message-height);
    overflow-wrap: anywhere;
    color: var(--ads-form-extra-color);
  }

  @keyframes ads-form-help-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-form-item-help-item {
      animation: none;
    }
  }
</style>
