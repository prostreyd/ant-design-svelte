<script lang="ts" generics="Values extends object = Record<string, unknown>">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { untrack } from 'svelte';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { setFormContext } from './context.js';
  import { readConfig, setConfig } from '../internal/config/context.svelte.js';
  import { setFieldStatus } from '../internal/status/context.js';
  import { localeSection } from '../internal/config/locale.js';
  import { mergeConfig, pick } from '../internal/config/merge.js';
  import { watchPress } from '../internal/press.js';
  import { takeReset } from '../internal/reset.js';
  import { mergeMessages } from './messages.js';
  import { createForm, type FormHooks, type FormStore } from './store.svelte.js';
  import type { FormFinishFailedInfo, FormLabelAlign, FormLayout, FormProps, FormValidateMessages, FormValidateTrigger } from './types.js';

  const LAYOUTS = ['horizontal', 'vertical', 'inline'] as const satisfies readonly FormLayout[];

  const LABEL_ALIGNS = ['start', 'end'] as const satisfies readonly FormLabelAlign[];

  const uid = $props.id();

  let {
    form = $bindable(),
    model,
    rules,
    initialValues,
    name,
    layout = 'horizontal',
    labelCol,
    wrapperCol,
    labelAlign: labelAlignOwn = undefined,
    labelWrap = false,
    colon: colonOwn = undefined,
    requiredMark: requiredMarkOwn = undefined,
    validateTrigger = 'change',
    validateMessages,
    preserve = true,
    disabled,
    size,
    variant: variantOwn = undefined,
    tooltip: tooltipOwn = undefined,
    scrollToFirstError: scrollToFirstErrorOwn = undefined,
    feedbackIcons,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    onfinish,
    onfinishfailed,
    onvalueschange,
    onfieldschange,
    onreset,
    novalidate = true,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    children,
    ...rest
  }: FormProps<Values> = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The look of the `form` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.form as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const colon = $derived(pick(colonOwn, preset?.colon as typeof colonOwn, true));
  const labelAlign = $derived(pick(labelAlignOwn, preset?.labelAlign as typeof labelAlignOwn, 'end'));
  const effectiveAlign = $derived(resolveOption('Form', 'labelAlign', labelAlign, LABEL_ALIGNS, 'end'));
  const requiredMark = $derived(pick(requiredMarkOwn, preset?.requiredMark as typeof requiredMarkOwn, true));
  const scrollToFirstError = $derived(pick(scrollToFirstErrorOwn, preset?.scrollToFirstError as typeof scrollToFirstErrorOwn, { focus: true }));
  const tooltip = $derived(pick(tooltipOwn, preset?.tooltip as typeof tooltipOwn, undefined));
  const variant = $derived(pick(variantOwn, preset?.variant as typeof variantOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const style = $derived(joinStyle(preset?.style, ownStyle));

  // The fields inside take `disabled`, `size` and `variant` of the form when they set none of their own, as from a
  // ConfigProvider (specs/form.md, reserved; specs/config-provider.md, Q6). Unset, the providers above apply.
  const formConfig = $derived(
    mergeConfig(config.current, { componentDisabled: disabled, componentSize: size, variant })
  );
  setConfig({
    get current() {
      return formConfig;
    }
  });

  // The store is the consumer's (`createForm()`), or the form makes one and keeps it. It is kept here, not only in the
  // prop: a parent that passes its props as a spread and updates them takes a locally assigned prop back.
  let owned: FormStore<Values> | undefined;
  const store = $derived(form ?? (owned ??= createForm<Values>()));

  const effectiveLayout = $derived(resolveOption('Form', 'layout', layout, LAYOUTS, 'horizontal'));
  const triggers = $derived(
    (Array.isArray(validateTrigger) ? [...validateTrigger] : [validateTrigger]) as FormValidateTrigger[]
  );

  function isFailure(value: unknown): value is FormFinishFailedInfo<Values> {
    return typeof value === 'object' && value !== null && Array.isArray((value as FormFinishFailedInfo<Values>).errorFields);
  }

  /** A failed submit: scroll to the first invalid control that can be seen and, by default, focus it. */
  function showFirstError(info: FormFinishFailedInfo<Values>): void {
    const option = scrollToFirstError;
    if (option === false || info.outOfDate) return;
    // A failure always has a failing field, so there is a first one.
    store.scrollToField(store.firstShown(info.errorFields), option === true ? {} : option);
  }

  async function submit(): Promise<void> {
    let values: Values;
    try {
      values = await store.validateFields();
    } catch (failure) {
      if (!isFailure(failure)) throw failure;
      onfinishfailed?.(failure);
      showFirstError(failure);
      return;
    }
    onfinish?.(values);
  }

  // What the store hears from the form. The members read the props when they are called, so a new callback is used at once.
  const hooks: FormHooks = {
    submit: () => void submit(),
    get onvalueschange() {
      return onvalueschange as FormHooks['onvalueschange'];
    },
    get onfieldschange() {
      return onfieldschange;
    },
    // The messages of the form over those of the `form` key of the providers above, key by key (Q10, C13).
    // The form's messages over those of the `form` key, over those of the language of the providers above, key by key
    // (ConfigProvider C6, C13); what none gives stays English.
    messages: () =>
      mergeMessages(
        localeSection(config.current.locale, 'form')?.validateMessages as FormValidateMessages | undefined,
        preset?.validateMessages as FormValidateMessages | undefined,
        validateMessages
      )
  };

  let prepared: FormStore<Values> | undefined;
  function prepare(store: FormStore<Values>): void {
    if (prepared === store) return;
    prepared = store;
    store.init(initialValues as Record<string, unknown> | undefined, model as Record<string, unknown> | undefined);
    store.bind(hooks);
  }

  // The first store is prepared while the component initializes, so a server render and the first client render already
  // show the initial values; a store that replaces it later is prepared before the items read it.
  prepare(untrack(() => store));
  $effect.pre(() => {
    const current = store;
    untrack(() => prepare(current));
  });
  // A `model` that is replaced later is attached again (the first one is attached by `init` above).
  $effect.pre(() => {
    const current = model as Record<string, unknown> | undefined;
    untrack(() => store.attachModel(current));
  });
  // `bind:form` gets the store the form made.
  $effect.pre(() => {
    if (!form) form = store;
  });

  // A check that starts during a press waits for the click (`#schedule` of the store).
  $effect(() => watchPress());

  // A form inside an item of another form starts anew (S6).
  setFieldStatus(undefined);
  setFormContext({
    get form() {
      return store;
    },
    id: uid,
    get name() {
      return name;
    },
    get layout() {
      return effectiveLayout;
    },
    get labelCol() {
      return labelCol;
    },
    get wrapperCol() {
      return wrapperCol;
    },
    get labelAlign() {
      return effectiveAlign;
    },
    get labelWrap() {
      return labelWrap;
    },
    get colon() {
      return colon;
    },
    get requiredMark() {
      return requiredMark;
    },
    get validateTrigger() {
      return triggers;
    },
    get rules() {
      return rules;
    },
    get preserve() {
      return preserve;
    },
    get disabled() {
      return disabled;
    },
    get size() {
      return size;
    },
    get variant() {
      return variant;
    },
    get tooltip() {
      return tooltip;
    },
    get classNames() {
      return classNames ?? {};
    },
    get styles() {
      return styles ?? {};
    },
    get feedbackIcons() {
      return feedbackIcons ?? {};
    }
  });

  const classes = $derived(classList('ads-form', `ads-form-${effectiveLayout}`, customClass));
  const inlineStyle = $derived(styleText(style));

  function handleSubmit(event: SubmitEvent): void {
    // The form never navigates: the values go to `onfinish`.
    event.preventDefault();
    void submit();
  }

  function handleReset(event: Event & { currentTarget: EventTarget & HTMLFormElement }): void {
    onreset?.(event);
    if (event.defaultPrevented) return;
    // The initial values are in the store, not in the markup: the native reset would empty the controls and, through
    // `bind:value` of a native one, the store.
    takeReset(event);
    store.resetFields();
  }
</script>

<form {...rest} {novalidate} class={classes} style={inlineStyle} onsubmit={handleSubmit} onreset={handleReset}>
  {@render children?.()}
</form>

<style>
  .ads-form {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
  }

  .ads-form-inline {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    row-gap: 16px;
  }

  /* There every item takes a line of its own and has the margin of a vertical one (FormItem.svelte). */
  @media (max-width: 399.98px) {
    .ads-form-inline {
      row-gap: 0;
    }
  }
</style>
