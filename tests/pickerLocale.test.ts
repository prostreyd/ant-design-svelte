import { cleanup, render, screen } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DatePicker, DateRangePicker, TimePicker, TimeRangePicker } from '../src/lib';
import ru from '../src/lib/DatePicker/locales/ru';

/** `locale` that is not a language (specs/time-picker.md, L3; specs/date-picker.md, D6). */
const PICKERS: Array<[string, unknown]> = [
  ['TimePicker', TimePicker],
  ['TimeRangePicker', TimeRangePicker],
  ['DatePicker', DatePicker],
  ['DateRangePicker', DateRangePicker]
];
const WRONG: Array<[string, unknown]> = [
  ['null', null],
  ['an empty object', {}],
  ['a name', 'ru'],
  ['texts alone', { texts: ru.texts }],
  ['patterns alone', { patterns: ru.patterns }]
];

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe.each(PICKERS)('%s: a `locale` that is not a language', (name, picker) => {
  const draw = (locale: unknown) => render(picker as Component<Record<string, unknown>>, { props: { locale, open: true, 'aria-label': 'Field' } });

  it.each(WRONG)('%s: an error outside production', (_, locale) => {
    expect(() => draw(locale)).toThrow(`${name} locale must be a language package, such as the ones of svelte-ant-design/locales.`);
  });

  it.each(WRONG)('%s: the default language in production', (_, locale) => {
    vi.stubEnv('NODE_ENV', 'production');
    draw(locale);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^(Clear|OK|Now|Today|Choose|Previous|Next)/ }).length).toBeGreaterThan(0);
  });

  it('undefined is no value: nothing is thrown', () => {
    expect(() => draw(undefined)).not.toThrow();
  });
});
