/** Russian. */
import calendar from 'dayjs/locale/ru.js';
import type { Locale } from '../../internal/config/locale.js';

/** "Найден 1 вариант", "Найдено 2 варианта", "Найдено 5 вариантов". */
function resultsText(count: number): string {
  const form = new Intl.PluralRules('ru').select(count);
  if (form === 'one') return `Найден ${count} вариант`;
  return `Найдено ${count} ${form === 'few' ? 'варианта' : 'вариантов'}`;
}

const ru: Locale = {
  calendar,
  texts: {
    placeholder: { date: 'Выберите дату', week: 'Выберите неделю', month: 'Выберите месяц', quarter: 'Выберите квартал', year: 'Выберите год' },
    dialog: { date: 'Выбор даты', week: 'Выбор недели', month: 'Выбор месяца', quarter: 'Выбор квартала', year: 'Выбор года' },
    range: {
      date: ['Дата начала', 'Дата окончания'], week: ['Неделя начала', 'Неделя окончания'], month: ['Месяц начала', 'Месяц окончания'], quarter: ['Квартал начала', 'Квартал окончания'], year: ['Год начала', 'Год окончания']
    },
    rangeDialog: {
      date: ['Выбор даты начала', 'Выбор даты окончания'], week: ['Выбор недели начала', 'Выбор недели окончания'], month: ['Выбор месяца начала', 'Выбор месяца окончания'], quarter: ['Выбор квартала начала', 'Выбор квартала окончания'], year: ['Выбор года начала', 'Выбор года окончания']
    },
    today: 'Сегодня',
    now: 'Сейчас',
    hour: 'Часы',
    minute: 'Минуты',
    second: 'Секунды',
    period: 'Половина дня',
    remove: 'Удалить',
    ok: 'ОК',
    clear: 'Очистить',
    previousMonth: 'Предыдущий месяц',
    nextMonth: 'Следующий месяц',
    previousYear: 'Предыдущий год',
    nextYear: 'Следующий год',
    previousDecade: 'Предыдущее десятилетие',
    nextDecade: 'Следующее десятилетие',
    previousCentury: 'Предыдущий век',
    nextCentury: 'Следующий век',
    chooseMonth: 'Выбрать месяц',
    chooseYear: 'Выбрать год',
    chooseDecade: 'Выбрать десятилетие',
    time: {
      placeholder: 'Выберите время',
      dialog: 'Выбор времени',
      range: ['Время начала', 'Время окончания'],
      rangeDialog: ['Выбор времени начала', 'Выбор времени окончания']
    },
    announce: { selected: 'выбрано', removed: 'убрано' },
    week: 'Неделя'
  },
  patterns: {
    monthButton: 'MMM',
    yearButton: 'YYYY',
    yearFirst: false,
    month: 'MMMM YYYY',
    day: 'D MMMM YYYY',
    weekdayShort: 'dd',
    weekday: 'dddd',
    monthCell: 'MMM'
  },
  // The other components (specs/config-provider.md, Q4).
  empty: { description: 'Нет данных' },
  modal: { okText: 'ОК', cancelText: 'Отмена', close: 'Закрыть' },
  popconfirm: { okText: 'ОК', cancelText: 'Отмена' },
  pagination: {
    label: 'Страницы',
    prevPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    prev5: 'Назад на 5 страниц',
    next5: 'Вперёд на 5 страниц',
    prev3: 'Назад на 3 страницы',
    next3: 'Вперёд на 3 страницы',
    page: 'Страница',
    pageNumber: (page: number) => `Страница ${page}`,
    itemsPerPage: '/ стр.',
    pageSize: 'Записей на странице',
    jumpTo: 'Перейти к',
    jumpToUnit: 'стр.',
    jumpToConfirm: 'ОК'
  },
  table: {
    emptyText: 'Нет данных',
    filterTitle: 'Меню фильтра',
    filterConfirm: 'ОК',
    filterReset: 'Сбросить',
    filterEmptyText: 'Нет фильтров',
    filterCheckAll: 'Выбрать все',
    filterSearchPlaceholder: 'Поиск в фильтрах',
    selectAll: 'Выбрать всё на странице',
    selectInvert: 'Обратить выбор на странице',
    selectNone: 'Снять весь выбор',
    selectionAll: 'Выбрать все данные',
    selectRow: 'Выбрать строку',
    selectionMenu: 'Меню выбора',
    sortTitle: 'Сортировка',
    triggerAsc: 'Сортировать по возрастанию',
    triggerDesc: 'Сортировать по убыванию',
    cancelSort: 'Отменить сортировку',
    expand: 'Развернуть строку',
    collapse: 'Свернуть строку',
    expandAll: 'Развернуть все строки',
    collapseAll: 'Свернуть все строки',
    resizeColumn: 'Изменить ширину столбца',
    loading: 'Загрузка'
  },
  tabs: { add: 'Добавить вкладку', remove: 'Закрыть', more: 'Другие вкладки' },
  select: { clear: 'Очистить', remove: 'Удалить', resultsText },
  input: { clear: 'Очистить', showPassword: 'Показать пароль' },
  typography: { copy: 'Копировать', copied: 'Скопировано', edit: 'Изменить', expand: 'Развернуть', collapse: 'Свернуть' },
  form: {
    optional: '(необязательно)',
    tooltip: 'Подробнее',
    validateMessages: {
      default: "Ошибка в поле '${name}'",
      required: "Заполните поле '${name}'",
      enum: "'${name}' должно быть одним из значений: ${enum}",
      whitespace: "Поле '${name}' не может быть пустым",
      date: {
        format: "'${name}': неверный формат даты",
        parse: "'${name}' не удаётся прочитать как дату",
        invalid: "'${name}': неверная дата"
      },
      types: {
        string: "'${name}' не является значением типа ${type}",
        method: "'${name}' не является значением типа ${type}",
        array: "'${name}' не является значением типа ${type}",
        object: "'${name}' не является значением типа ${type}",
        number: "'${name}' не является значением типа ${type}",
        date: "'${name}' не является значением типа ${type}",
        boolean: "'${name}' не является значением типа ${type}",
        integer: "'${name}' не является значением типа ${type}",
        float: "'${name}' не является значением типа ${type}",
        regexp: "'${name}' не является значением типа ${type}",
        email: "'${name}' не является адресом электронной почты",
        tel: "'${name}' не является номером телефона",
        url: "'${name}' не является адресом URL",
        hex: "'${name}' не является значением типа ${type}"
      },
      string: {
        len: "'${name}' должно содержать ровно ${len} симв.",
        min: "'${name}' должно содержать не меньше ${min} симв.",
        max: "'${name}' должно содержать не больше ${max} симв.",
        range: "'${name}' должно содержать от ${min} до ${max} симв."
      },
      number: {
        len: "'${name}' должно быть равно ${len}",
        min: "'${name}' не может быть меньше ${min}",
        max: "'${name}' не может быть больше ${max}",
        range: "'${name}' должно быть от ${min} до ${max}"
      },
      array: {
        len: "В '${name}' должно быть ровно ${len} элем.",
        min: "В '${name}' должно быть не меньше ${min} элем.",
        max: "В '${name}' должно быть не больше ${max} элем.",
        range: "В '${name}' должно быть от ${min} до ${max} элем."
      },
      pattern: { mismatch: "'${name}' не соответствует шаблону ${pattern}" }
    }
  },
  alert: { info: 'Сведения', success: 'Готово', warning: 'Предупреждение', error: 'Ошибка', close: 'Закрыть' },
  checkbox: { required: 'обязательно' },
  tag: { close: 'Закрыть' },
  drawer: { close: 'Закрыть', resize: 'Изменить размер' },
  menu: { more: 'Ещё' },
  message: { info: 'Сведения', success: 'Готово', error: 'Ошибка', warning: 'Предупреждение', loading: 'Загрузка', close: 'Закрыть' },
  notification: { open: '', info: 'Сведения', success: 'Готово', error: 'Ошибка', warning: 'Предупреждение', close: 'Закрыть' }
};

export default ru;
