/** Russian. */
import calendar from 'dayjs/locale/ru.js';
import type { DatePickerLocale } from '../../internal/picker-core/locale.js';

const ru: DatePickerLocale = {
  calendar,
  texts: {
    placeholder: { date: 'Выберите дату', week: 'Выберите неделю', month: 'Выберите месяц', quarter: 'Выберите квартал', year: 'Выберите год' },
    dialog: { date: 'Выбор даты', week: 'Выбор недели', month: 'Выбор месяца', quarter: 'Выбор квартала', year: 'Выбор года' },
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
  }
};

export default ru;
