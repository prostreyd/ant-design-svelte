/** English, the language of the pickers when no other is given. */
import type { DatePickerLocale } from '../../internal/picker-core/locale.js';

const en: DatePickerLocale = {
  texts: {
    placeholder: { date: 'Select date', week: 'Select week', month: 'Select month', quarter: 'Select quarter', year: 'Select year' },
    dialog: { date: 'Choose date', week: 'Choose week', month: 'Choose month', quarter: 'Choose quarter', year: 'Choose year' },
    today: 'Today',
    now: 'Now',
    hour: 'Hour',
    minute: 'Minute',
    second: 'Second',
    period: 'AM or PM',
    remove: 'Remove',
    ok: 'OK',
    clear: 'Clear',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    previousYear: 'Previous year',
    nextYear: 'Next year',
    previousDecade: 'Previous decade',
    nextDecade: 'Next decade',
    previousCentury: 'Previous century',
    nextCentury: 'Next century',
    chooseMonth: 'Choose a month',
    chooseYear: 'Choose a year',
    chooseDecade: 'Choose a decade',
    week: 'Week'
  },
  patterns: {
    monthButton: 'MMM',
    yearButton: 'YYYY',
    yearFirst: false,
    month: 'MMMM YYYY',
    day: 'MMMM D, YYYY',
    weekdayShort: 'dd',
    weekday: 'dddd',
    monthCell: 'MMM'
  }
};

export default en;
