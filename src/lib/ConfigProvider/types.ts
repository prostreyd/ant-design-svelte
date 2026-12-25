import type { Snippet } from 'svelte';
import type { DatePickerLocale } from '../internal/picker-core/locale.js';
import type { LocaleSections } from '../internal/config/locale.js';
import type { AlertGlobalConfig, AlertProps } from '../Alert/types.js';
import type { BadgeProps, BadgeRibbonProps } from '../Badge/types.js';
import type { ButtonGlobalConfig, ButtonProps } from '../Button/types.js';
import type { CardMetaProps, CardProps } from '../Card/types.js';
import type { CheckboxProps } from '../Checkbox/types.js';
import type { DatePickerProps, DateRangePickerProps } from '../DatePicker/types.js';
import type { DividerProps } from '../Divider/types.js';
import type { DrawerProps } from '../Drawer/types.js';
import type { DropdownProps } from '../Dropdown/types.js';
import type { EmptyProps } from '../Empty/types.js';
import type { FormProps } from '../Form/types.js';
import type { InputOTPProps, InputPasswordProps, InputProps, InputSearchProps, InputTextAreaProps } from '../Input/types.js';
import type { MenuProps } from '../Menu/types.js';
import type { MessageConfig } from '../Message/types.js';
import type { ModalProps } from '../Modal/types.js';
import type { NotificationConfig } from '../Notification/types.js';
import type { PaginationProps } from '../Pagination/types.js';
import type { PopconfirmProps } from '../Popconfirm/types.js';
import type { PopoverProps } from '../Popover/types.js';
import type { RadioButtonProps, RadioProps } from '../Radio/types.js';
import type { SelectProps } from '../Select/types.js';
import type { SkeletonProps } from '../Skeleton/types.js';
import type { SpaceProps } from '../Space/types.js';
import type { SpinProps } from '../Spin/types.js';
import type { SwitchProps } from '../Switch/types.js';
import type { TableProps } from '../Table/types.js';
import type { TabsProps } from '../Tabs/types.js';
import type { TagProps } from '../Tag/types.js';
import type { TimePickerProps } from '../TimePicker/types.js';
import type { TooltipProps } from '../Tooltip/types.js';
import type { TreeProps } from '../Tree/types.js';
import type { TypographyTextProps } from '../Typography/types.js';
import type {
  ConfigAlgorithm,
  ConfigDirection,
  ConfigSize,
  ConfigVariant
} from '../internal/config/merge.js';

/** The direction of the part of the page inside the provider. */
export type ConfigProviderDirection = ConfigDirection;

/** The default `size` of the components inside. `middle` is another name of `medium`. */
export type ConfigProviderSize = ConfigSize;

/** The default `variant` of the fields inside (Input, Select, DatePicker, TimePicker). */
export type ConfigProviderVariant = ConfigVariant;

/** A preset palette: `'dark'` is the dark theme of `tokens.css`. */
export type ConfigProviderAlgorithm = ConfigAlgorithm;

/** The theme of the part of the page inside the provider (specs/config-provider.md, Q3). */
export interface ConfigProviderTheme {
  /** Seed tokens by their Ant Design names (`colorPrimary`, `borderRadius`, …); the shades are computed from them. */
  token?: Readonly<Record<string, string | number | boolean | undefined>>;
  /** `'dark'` switches the part to the dark palette, `'default'` to the light one; unset keeps the one above. */
  algorithm?: ConfigProviderAlgorithm | readonly ConfigProviderAlgorithm[];
  /** `false` starts from the library defaults instead of the theme of the provider above. Default `true`. */
  inherit?: boolean;
}

/** Where popups, dialogs, drawers and notices are moved: an element, or a function of the element that opened them. */
export type ConfigProviderContainer = HTMLElement | ((anchor?: HTMLElement) => HTMLElement);

/**
 * A language: a package (`svelte-ant-design/locales/en`, `ru`, `zh-cn`), or any part of one: a section of a component
 * given alone is laid over the language of the provider above, key by key (C2, C6).
 */
export type ConfigProviderLocale = Partial<DatePickerLocale> & LocaleSections;

/** The look every key may give: the `class`, `style`, `classNames` and `styles` the component itself has. */
type Look<P> = Pick<P, Extract<keyof P, 'class' | 'style' | 'classNames' | 'styles'>>;

/** A key: the look of the component and the defaults of the props React marks "Global Config" that the component has. */
type Key<P, K extends keyof P = never> = Look<P> & Pick<P, K>;

/**
 * The keys of the components (specs/config-provider.md, Q10, the table of keys). Each one gives every instance inside the
 * provider what the same props given to the instance give; the instance's own props win, its own class comes after.
 */
export interface ConfigProviderComponents {
  alert?: Key<AlertProps, 'closable' | 'variant'> & AlertGlobalConfig;
  badge?: Key<BadgeProps>;
  ribbon?: Key<BadgeRibbonProps>;
  button?: Key<ButtonProps, 'shape'> & ButtonGlobalConfig;
  card?: Key<CardProps, 'variant'>;
  cardMeta?: Key<CardMetaProps>;
  checkbox?: Key<CheckboxProps>;
  datePicker?: Key<DatePickerProps, 'allowClear' | 'suffix' | 'variant'>;
  rangePicker?: Key<DateRangePickerProps, 'allowClear' | 'suffix' | 'separator' | 'variant'>;
  divider?: Key<DividerProps, 'variant'>;
  drawer?: Key<DrawerProps, 'closable' | 'focusable' | 'mask'>;
  dropdown?: Key<DropdownProps>;
  empty?: Key<EmptyProps, 'image'>;
  form?: Key<FormProps, 'colon' | 'labelAlign' | 'requiredMark' | 'scrollToFirstError' | 'tooltip' | 'validateMessages' | 'variant'>;
  input?: Key<InputProps, 'variant'>;
  inputPassword?: Key<InputPasswordProps, 'iconRender'>;
  inputSearch?: Key<InputSearchProps, 'searchIcon'>;
  menu?: Key<MenuProps, 'expandIcon'>;
  message?: MessageConfig;
  modal?: Key<ModalProps, 'cancelButtonProps' | 'centered' | 'closable' | 'closeIcon' | 'focusable' | 'mask' | 'okButtonProps'>;
  notification?: NotificationConfig;
  otp?: Key<InputOTPProps, 'variant'>;
  pagination?: Key<PaginationProps, 'showSizeChanger' | 'totalBoundaryShowSizeChanger'>;
  popconfirm?: Key<PopconfirmProps>;
  popover?: Key<PopoverProps>;
  radio?: Key<RadioProps> & Key<RadioButtonProps>;
  select?: Key<SelectProps, 'allowClear' | 'loadingIcon' | 'menuItemSelectedIcon' | 'removeIcon' | 'showSearch' | 'suffix' | 'variant'>;
  skeleton?: Key<SkeletonProps>;
  space?: Key<SpaceProps, 'size'>;
  spin?: Key<SpinProps, 'indicator'>;
  switch?: Key<SwitchProps>;
  table?: Key<TableProps<Record<string, unknown>>, 'expandable' | 'rowKey' | 'scroll'>;
  tabs?: Key<TabsProps, 'addIcon' | 'indicator' | 'more' | 'removeIcon'>;
  tag?: Key<TagProps, 'closeIcon' | 'variant'>;
  textArea?: Key<InputTextAreaProps, 'variant'>;
  timePicker?: Key<TimePickerProps, 'allowClear' | 'suffix' | 'variant'>;
  tooltip?: Key<TooltipProps>;
  tree?: Key<TreeProps>;
  typography?: Key<TypographyTextProps>;
}

/** The names of the keys, one per component of the library (Q10). */
export const CONFIG_COMPONENT_KEYS = [
  'alert',
  'badge',
  'button',
  'card',
  'cardMeta',
  'checkbox',
  'datePicker',
  'divider',
  'drawer',
  'dropdown',
  'empty',
  'form',
  'input',
  'inputPassword',
  'inputSearch',
  'menu',
  'message',
  'modal',
  'notification',
  'otp',
  'pagination',
  'popconfirm',
  'popover',
  'radio',
  'rangePicker',
  'ribbon',
  'select',
  'skeleton',
  'space',
  'spin',
  'switch',
  'table',
  'tabs',
  'tag',
  'textArea',
  'timePicker',
  'tooltip',
  'tree',
  'typography'
] as const satisfies readonly (keyof ConfigProviderComponents)[];

export type ConfigProviderComponentKey = keyof ConfigProviderComponents;

/** The props of `ConfigProvider`. */
export type ConfigProviderProps = ConfigProviderComponents & {
  /** The texts of the components inside. Unset: the one above; English at the top. */
  locale?: ConfigProviderLocale;
  /** The direction of the part; sets `dir` on the wrapper and on what the components move out of it. */
  direction?: ConfigProviderDirection;
  /** The default `size` of the components inside that have one. */
  componentSize?: ConfigProviderSize;
  /** The default `disabled` of the fields and buttons inside. */
  componentDisabled?: boolean;
  /** The theme of the part. */
  theme?: ConfigProviderTheme;
  /** The default `container` of popups, Modal, Drawer, Message and Notification inside. */
  container?: ConfigProviderContainer;
  /** The empty state of Select and Table inside; receives the name of the component that asks. */
  renderEmpty?: Snippet<[componentName: string]>;
  /** `false` turns the virtual list of Tree off. A Table is virtual only by its own `virtual`. */
  virtual?: boolean;
  /** The default `popupMatchSelectWidth` of Select. */
  popupMatchSelectWidth?: boolean | number;
  /** The default `variant` of Input, Select, DatePicker and TimePicker. */
  variant?: ConfigProviderVariant;
  /** The part of the page the settings apply to. */
  children?: Snippet;
};

/** The settings in force where `getConfig()` was called (React `ConfigProvider.useConfig`). Reactive. */
export interface ConfigInfo {
  readonly componentSize: ConfigProviderSize | undefined;
  readonly componentDisabled: boolean | undefined;
  readonly direction: ConfigProviderDirection | undefined;
  readonly locale: ConfigProviderLocale | undefined;
}
