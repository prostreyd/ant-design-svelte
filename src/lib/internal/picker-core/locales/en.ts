/** English, the language of the pickers when no other is given. */
import type { DatePickerAnnounceTexts, DatePickerLocale, DatePickerTimeTexts } from '../locale.js';

/** The English texts of a time, also what a locale without its own gets. */
export const timeTexts: DatePickerTimeTexts = {
  placeholder: 'Select time',
  dialog: 'Choose time',
  range: ['Start time', 'End time'],
  rangeDialog: ['Choose start time', 'Choose end time']
};

/** The English words after a choice among several dates, also what a locale without its own gets. */
export const announceTexts: DatePickerAnnounceTexts = { selected: 'selected', removed: 'removed' };

const en: DatePickerLocale = {
  texts: {
    placeholder: { date: 'Select date', week: 'Select week', month: 'Select month', quarter: 'Select quarter', year: 'Select year' },
    dialog: { date: 'Choose date', week: 'Choose week', month: 'Choose month', quarter: 'Choose quarter', year: 'Choose year' },
    range: {
      date: ['Start date', 'End date'], week: ['Start week', 'End week'], month: ['Start month', 'End month'], quarter: ['Start quarter', 'End quarter'], year: ['Start year', 'End year']
    },
    rangeDialog: {
      date: ['Choose start date', 'Choose end date'], week: ['Choose start week', 'Choose end week'], month: ['Choose start month', 'Choose end month'], quarter: ['Choose start quarter', 'Choose end quarter'], year: ['Choose start year', 'Choose end year']
    },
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
    week: 'Week',
    time: timeTexts,
    announce: announceTexts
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
