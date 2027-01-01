// The language of a ConfigProvider (specs/config-provider.md, Q4, C6): the built-in texts of every component come from
// `locale`, a text given as a prop wins, a part of a language is laid over the language above, and the English package
// says what the components say with no provider.
import { cleanup, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../src/lib/DatePicker/locales/en';
import ru from '../src/lib/DatePicker/locales/ru';
import zhCn from '../src/lib/DatePicker/locales/zh-cn';
import * as library from '../src/lib/index';
import { removeLayer as removeMessageLayer } from '../src/lib/Message/layer';
import { getSnapshot as messageSnapshot, resetMessages } from '../src/lib/Message/store';
import { message } from '../src/lib/Message/message';
import { removeLayer as removeNotificationLayer } from '../src/lib/Notification/layer';
import { notification } from '../src/lib/Notification/notification';
import { getSnapshot as notificationSnapshot, resetNotifications } from '../src/lib/Notification/store';
import { REGISTRY, type Props } from './componentRegistry';
import ConfigFormHarness from './fixtures/ConfigFormHarness.svelte';
import ConfigWrap from './fixtures/ConfigWrap.svelte';

const lib = library as unknown as Record<string, Component<Props>>;
const show = (name: string, props: Props, config?: Props) => render(ConfigWrap, { props: { component: lib[name]!, props, config } });
const named = (role: string, name: string) => screen.getByRole(role, { name });

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  removeMessageLayer();
  resetMessages();
  removeNotificationLayer();
  resetNotifications();
});

describe('ConfigProvider: C6 the texts of each component come from locale', () => {
  it('C6: Empty says the description of the language', () => {
    show('Empty', {}, { locale: ru });
    expect(screen.getByText('Нет данных')).toBeInTheDocument();
  });

  it('C6: Modal: OK, Cancel and the close button', async () => {
    show('Modal', { open: true, title: 'Dialog' }, { locale: ru });
    await tick();
    expect(named('button', 'ОК')).toBeInTheDocument();
    expect(named('button', 'Отмена')).toBeInTheDocument();
    expect(named('button', 'Закрыть')).toBeInTheDocument();
  });

  it('C6: Popconfirm: OK and Cancel', async () => {
    const anchor = createRawSnippet(() => ({ render: () => '<button type="button">Delete</button>' }));
    show('Popconfirm', { open: true, title: 'Sure?', children: anchor }, { locale: zhCn });
    await tick();
    expect(named('button', '确定')).toBeInTheDocument();
    expect(named('button', '取消')).toBeInTheDocument();
  });

  it('C6: Pagination: the landmark and the buttons', () => {
    show('Pagination', { total: 50 }, { locale: ru });
    expect(named('navigation', 'Страницы')).toBeInTheDocument();
    expect(named('button', 'Следующая страница')).toBeInTheDocument();
    expect(named('button', 'Страница 2')).toBeInTheDocument();
  });

  it('C6: Table: the empty text', () => {
    show('Table', { columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }], dataSource: [] }, { locale: ru });
    expect(screen.getByText('Нет данных')).toBeInTheDocument();
  });

  it('C6: Tabs: the add button', () => {
    show('Tabs', { type: 'editable-card', items: [{ key: 'a', label: 'A' }] }, { locale: ru });
    expect(named('button', 'Добавить вкладку')).toBeInTheDocument();
  });

  it('C6: Select: the remove button of a tag', () => {
    show('Select', { mode: 'multiple', value: ['one'], options: [{ label: 'One', value: 'one' }] }, { locale: ru });
    expect(document.querySelector('.ads-select-tag-remove')).toHaveAttribute('aria-label', 'Удалить One');
  });

  it('C6: Select: the number of matches, with the forms of the language; resultsText wins', async () => {
    const said = async (props: Props, config?: Props) => {
      vi.useFakeTimers();
      show('Select', { 'aria-label': 'Field', showSearch: true, open: true, options: ['a1', 'a2', 'b1'], ...props }, config);
      await vi.advanceTimersByTimeAsync(400);
      const text = document.querySelector('.ads-select-sr')!.textContent;
      vi.useRealTimers();
      cleanup();
      document.body.innerHTML = '';
      return text;
    };
    expect(await said({ searchValue: 'a' }, { locale: ru })).toBe('Найдено 2 варианта');
    expect(await said({ searchValue: 'a' }, { locale: zhCn })).toBe('2 个结果');
    expect(await said({ searchValue: 'a' })).toBe('2 results');
    expect(await said({ searchValue: 'a', resultsText: (n: number) => `own ${n}` }, { locale: ru })).toBe('own 2');
    const say = (n: number) => ru.select!.resultsText!(n);
    expect([1, 2, 5, 11, 12, 21, 22, 111].map(say)).toEqual([
      'Найден 1 вариант', 'Найдено 2 варианта', 'Найдено 5 вариантов', 'Найдено 11 вариантов', 'Найдено 12 вариантов',
      'Найден 21 вариант', 'Найдено 22 варианта', 'Найдено 111 вариантов'
    ]);
    expect([1, 2].map((n) => en.select!.resultsText!(n))).toEqual(['1 result', '2 results']);
  });

  it('C6: Input and Select: the clear button; InputPassword: the eye', () => {
    show('Input', { allowClear: true, value: 'x' }, { locale: ru });
    expect(named('button', 'Очистить')).toBeInTheDocument();
    cleanup();
    show('Select', { allowClear: true, value: 'one', options: [{ label: 'One', value: 'one' }] }, { locale: ru });
    expect(screen.getByLabelText('Очистить')).toBeInTheDocument();
    cleanup();
    show('InputPassword', {}, { locale: ru });
    expect(named('button', 'Показать пароль')).toBeInTheDocument();
  });

  it('C6: Alert: the type word and the close button', () => {
    show('Alert', { type: 'error', title: 'X', closable: true }, { locale: ru });
    expect(screen.getByRole('alert')).toHaveTextContent('Ошибка: X');
    expect(named('button', 'Закрыть')).toBeInTheDocument();
  });

  it('C6: CheckboxGroup: the word of a required group', () => {
    const said = (locale?: unknown) => {
      cleanup();
      show('CheckboxGroup', { options: ['A'], 'aria-label': 'Letters', 'aria-required': 'true' }, { locale });
      return named('group', 'Letters');
    };
    expect(said(ru)).toHaveAccessibleDescription('обязательно');
    expect(said(zhCn)).toHaveAccessibleDescription('必填');
    expect(said()).toHaveAccessibleDescription('required');
    expect(said({ checkbox: {} })).toHaveAccessibleDescription('required');
  });

  it('C6: CheckableTagGroup says the word of a required group of checkboxes', () => {
    show('CheckableTagGroup', { options: ['A'], 'aria-label': 'Letters', 'aria-required': 'true' }, { locale: ru });
    expect(named('group', 'Letters')).toHaveAccessibleDescription('обязательно');
  });

  it('C6: Tag and Drawer: the close button', async () => {
    show('Tag', { closable: true }, { locale: ru });
    expect(named('button', 'Закрыть')).toBeInTheDocument();
    cleanup();
    show('Drawer', { open: true, title: 'Panel' }, { locale: ru });
    await tick();
    expect(named('button', 'Закрыть')).toBeInTheDocument();
  });

  it('C6: TypographyText: copy and edit', () => {
    show('TypographyText', { copyable: { text: 'a' }, editable: true, children: undefined }, { locale: ru });
    expect(named('button', 'Копировать')).toBeInTheDocument();
    expect(named('button', 'Изменить')).toBeInTheDocument();
  });

  it('C6: DatePicker and TimePicker take the language of the provider', () => {
    show('DatePicker', {}, { locale: ru });
    expect(screen.getByPlaceholderText('Выберите дату')).toBeInTheDocument();
    cleanup();
    show('TimePicker', {}, { locale: zhCn });
    expect(screen.getByPlaceholderText(zhCn.texts.time!.placeholder)).toBeInTheDocument();
  });

  it('C6: DateRangePicker and TimeRangePicker take the language of the provider', () => {
    show('DateRangePicker', {}, { locale: ru });
    expect(screen.getByPlaceholderText(ru.texts.range.date[0])).toBeInTheDocument();
    cleanup();
    show('TimeRangePicker', {}, { locale: zhCn });
    expect(screen.getByPlaceholderText(zhCn.texts.time!.range[0])).toBeInTheDocument();
  });

  it('C6: Notification: the words of the layer with no host come from the outermost provider', async () => {
    show('Empty', {}, { locale: ru });
    notification.open({ title: 'Done' });
    await tick();
    expect(notificationSnapshot().settings.labels).toMatchObject({ info: 'Сведения', close: 'Закрыть' });
  });

  it('C6: Form: the generated message and the optional mark', async () => {
    render(ConfigFormHarness, { props: { config: { locale: ru }, formProps: { requiredMark: 'optional' } } });
    expect(screen.getByText('(необязательно)')).toBeInTheDocument();
    expect(named('button', 'Подробнее')).toBeInTheDocument();
    (document.querySelector('form') as HTMLFormElement).requestSubmit();
    expect(await screen.findByText("Заполните поле 'City'")).toBeInTheDocument();
  });

  it('C2, C13: nested form.validateMessages keeps the parent message for an untouched rule', async () => {
    render(ConfigWrap, { props: {
      component: ConfigFormHarness,
      config: { form: { validateMessages: { required: 'Missing city' } } },
      props: { config: { form: { validateMessages: { whitespace: 'Spaces only' } } } }
    } });
    (document.querySelector('form') as HTMLFormElement).requestSubmit();
    expect(await screen.findByText('Missing city')).toBeInTheDocument();
  });

  it('C6: Message: the type word of the layer with no host comes from the outermost provider', async () => {
    show('Empty', {}, { locale: ru });
    message.info('Saved');
    await tick();
    expect(messageSnapshot().settings.labels).toMatchObject({ info: 'Сведения', close: 'Закрыть' });
  });
});

describe('ConfigProvider: C1 and C2 for texts', () => {
  it('C1: a text given as a prop wins over the language', async () => {
    show('Modal', { open: true, title: 'Dialog', okText: 'Да' }, { locale: ru });
    await tick();
    expect(named('button', 'Да')).toBeInTheDocument();
    expect(named('button', 'Отмена')).toBeInTheDocument();
    cleanup();
    show('Empty', { description: 'Пусто' }, { locale: ru });
    expect(screen.getByText('Пусто')).toBeInTheDocument();
  });

  it('C6: a part of a language keeps English for the rest', async () => {
    show('Modal', { open: true, title: 'Dialog' }, { locale: { modal: { okText: 'Да' } } });
    await tick();
    expect(named('button', 'Да')).toBeInTheDocument();
    expect(named('button', 'Cancel')).toBeInTheDocument();
  });

  it('C6: a part of a language does not reach a picker, which keeps English', () => {
    show('DatePicker', {}, { locale: { modal: { okText: 'Да' } } });
    expect(screen.getByPlaceholderText('Select date')).toBeInTheDocument();
  });
});

describe('ConfigProvider: the English package', () => {
  /** The page as drawn, with its texts and names. */
  const page = () =>
    [...document.body.querySelectorAll('*')]
      .filter((element) => !element.matches('.ads-config-provider'))
      .map((element) => `${element.tagName}|${element.getAttribute('aria-label') ?? ''}|${element.getAttribute('placeholder') ?? ''}|${[...element.childNodes].filter((node) => node.nodeType === 3).map((node) => node.textContent?.trim()).join('')}`)
      .join('\n')
      .replace(/(id|for)="[^"]*"/g, '');

  for (const [name, { english: props }] of Object.entries(REGISTRY)) {
    if (!props) continue;
    it(`en: ${name} in a provider of the English package says what it says with no provider`, async () => {
      show(name, props);
      await tick();
      const bare = page();
      cleanup();
      document.body.innerHTML = '';
      show(name, props, { locale: en });
      await tick();
      expect(page()).toBe(bare);
    });
  }

  it('en, ru, zh-cn: every package has the same sections and keys', () => {
    const shape = (value: unknown): unknown =>
      typeof value === 'object' && value !== null && !Array.isArray(value)
        ? Object.fromEntries(Object.entries(value).filter(([key]) => key !== 'calendar').map(([key, inner]) => [key, shape(inner)]))
        : typeof value;
    expect(shape(ru)).toEqual(shape(en));
    expect(shape(zhCn)).toEqual(shape(en));
  });
});
