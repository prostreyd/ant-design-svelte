/**
 * The language of the library (specs/config-provider.md, Q4, C6): one object gives the calendar and the texts of the
 * pickers and the built-in texts of every other component. `svelte-ant-design/locales/en`, `ru`, `zh-cn` are such
 * objects; a ConfigProvider passes one down, a picker still takes one as its `locale`.
 *
 * The sections are plain texts, so that this file imports no component. A component reads its section and lays its own
 * prop over it (C1); what the section leaves out stays English.
 */
import { isProduction } from '../env.js';
import type { DatePickerLocale } from '../picker-core/locale.js';

export interface LocaleSections {
  alert?: { info?: string; success?: string; warning?: string; error?: string; close?: string };
  empty?: { description?: string };
  modal?: { okText?: string; cancelText?: string; close?: string };
  popconfirm?: { okText?: string; cancelText?: string };
  pagination?: {
    label?: string;
    prevPage?: string;
    nextPage?: string;
    prev5?: string;
    next5?: string;
    prev3?: string;
    next3?: string;
    page?: string;
    pageNumber?: (page: number) => string;
    itemsPerPage?: string;
    pageSize?: string;
    jumpTo?: string;
    jumpToUnit?: string;
    jumpToConfirm?: string;
  };
  table?: {
    emptyText?: string;
    filterTitle?: string;
    filterConfirm?: string;
    filterReset?: string;
    filterEmptyText?: string;
    filterCheckAll?: string;
    filterSearchPlaceholder?: string;
    selectAll?: string;
    selectInvert?: string;
    selectNone?: string;
    selectionAll?: string;
    selectRow?: string;
    selectionMenu?: string;
    sortTitle?: string;
    triggerAsc?: string;
    triggerDesc?: string;
    cancelSort?: string;
    expand?: string;
    collapse?: string;
    expandAll?: string;
    collapseAll?: string;
    resizeColumn?: string;
    loading?: string;
  };
  tabs?: { add?: string; remove?: string; more?: string };
  select?: {
    clear?: string;
    /** The name of the remove button of a tag, before its text. */
    remove?: string;
    /** What is said about the number of matches while searching. */
    resultsText?: (count: number) => string;
  };
  input?: { clear?: string; showPassword?: string };
  typography?: { copy?: string; copied?: string; edit?: string; expand?: string; collapse?: string };
  form?: { optional?: string; tooltip?: string; validateMessages?: Readonly<Record<string, unknown>> };
  checkbox?: {
    /** What a required group (of checkboxes or of checkable tags) says after its name. */
    required?: string;
  };
  tag?: { close?: string };
  drawer?: { close?: string; resize?: string };
  menu?: { more?: string };
  message?: { info?: string; success?: string; error?: string; warning?: string; loading?: string; close?: string };
  notification?: { open?: string; info?: string; success?: string; error?: string; warning?: string; close?: string };
}

/** A language package: the calendar and texts of the pickers, and the sections of the other components. */
export type Locale = DatePickerLocale & LocaleSections;

/** The section of one component in the language of the providers above, or `undefined`. */
export function localeSection<K extends keyof LocaleSections>(locale: unknown, name: K): LocaleSections[K] | undefined {
  return (locale as LocaleSections | undefined)?.[name];
}

/**
 * The language of a picker: its own `locale`, else the one of the providers above, else English. What is not a language
 * package (`null` while it loads, `{}`) throws outside production and counts as not given in production, like any wrong value.
 */
export function pickLocale(component: string, own: unknown, provided: unknown, fallback: DatePickerLocale): DatePickerLocale {
  if (own !== undefined) {
    const given = own as Partial<DatePickerLocale> | null;
    if (given?.texts && given.patterns) return given as DatePickerLocale;
    if (!isProduction()) {
      throw new RangeError(`${component} locale must be a language package, such as the ones of svelte-ant-design/locales.`);
    }
  }
  return pickerLocale(provided) ?? fallback;
}

/** The language of the providers above when it can drive a picker (it has a calendar), else `undefined`. */
export function pickerLocale(locale: unknown): DatePickerLocale | undefined {
  return typeof locale === 'object' && locale !== null && 'calendar' in locale && 'texts' in locale
    ? (locale as DatePickerLocale)
    : undefined;
}
