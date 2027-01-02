# DatePicker specification

Status: **approved 2026-12-01, implementation in `feat/date-picker`**, in the stages of "Order of the work". The parts it stands
on are done (`overflow`, the tag row, `Space`).

**Source.** No component source of Ant Design (React, Vue, Angular) was read. Used: the documentation text of the three
libraries (React `date-picker.md`, the English docs of ant-design-vue and of NG-ZORRO, read 2026-12-01), npm manifests, the
names of published files, changelogs and issue trackers (text with code removed), and the observation of the public demos below.
The dependency plan rests on a reading of import lines only (2026-11-17, rule 4). API inspired by Ant Design (MIT); the
implementation is original for Svelte.

## What it is

A field for one date, week, month, quarter or year, with a calendar in a panel; with `showTime` also a time; with `multiple`
several dates as tags; `DateRangePicker` for a start and an end.

| Ant Design | Ours |
| --- | --- |
| `DatePicker` | `DatePicker` |
| `DatePicker.RangePicker` | `DateRangePicker` (the name keeps `TimeRangePicker` free for TimePicker) |
| `DatePicker` with `picker="week"` etc. | the same prop |

## Differences React / Vue / Angular

| Level | React (6.7) | Vue (4.2) | Angular (22) | Ours |
| --- | --- | --- | --- | --- |
| Presence | `DatePicker`, `RangePicker` | the same | `nz-date-picker`, `nz-range-picker` | both |
| Value | `Dayjs` | `Dayjs`, or a string with `valueFormat` | `Date` | `Date` (D1) |
| Picker types | date, week, month, quarter, year | the same | the same (`nzMode`) | the same |
| Time | `showTime`, `disabledTime` | the same | `nzShowTime`, `nzDisabledTime` | the same |
| Several dates | `multiple` (5.14.0), `tagRender` | no | no | `multiple` (D3) |
| Limits | `minDate`, `maxDate`, `disabledDate` | `disabledDate` | `nzDisabledDate` | all three |
| Confirm | `needConfirm` | OK with time | OK with time | `needConfirm` |
| Now / today | `showNow` | `showToday`, `showNow` | `nzShowToday`, `nzShowNow` | `showNow` |
| Week numbers | `showWeek` | no | `nzShowWeekNumber` | `showWeek` |
| Presets | `presets` | `presets` (`ranges` old) | `nzRanges` (range only) | `presets` |
| Panel control | `mode`, `pickerValue`, `onPanelChange` | `mode`, `panelChange` | default only | `mode`, `pickerValue`, `onpanelchange` |
| Range | `separator`, `allowEmpty`, `disabled: [b, b]`, `onCalendarChange`, `id: {start, end}` | the first four | `nzSeparator`, `(nzOnCalendarChange)` | the React set |
| Cells | `cellRender` | `dateRender`, `monthCellRender` | `nzDateRender` | `cellRender` |
| Footer | `renderExtraFooter` | the same (slot) | the same | `extraFooter` |
| Look | `variant`, `size`, `status`, `prefix`, `suffix`, header icons | `bordered`, `size`, `status`, `suffixIcon`, header icons | `nzVariant`, `nzSize`, `nzStatus`, `nzPrefix`, `nzSuffixIcon` | React |
| Language | `locale` object | `locale` object | `nzLocale` + Angular i18n | `locale` (D6) |
| Inline calendar | no | no | `nzInline` | not taken (Angular only) |
| Keyboard | the panel is not reached with the arrows (demo) | arrows after Tab change the value (demo) | the panel does not open from the keyboard (demo) | the ARIA pattern (D8) |

## Value forms per prop (CLAUDE.md section 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
| --- | --- | --- | --- | --- | --- |
| `format` | string, string[], function, `{ format, type: 'mask' }` | string, string[], function | string | `string \| string[] \| ((date: Date) => string)` | the mask object: v1.1 |
| `placeholder` | string, pair | string, pair | string, string[] | `string` (range: `[string, string]`) | none |
| `allowClear` | boolean, object | boolean | boolean | `boolean \| { clearIcon?, label?, tabIndex? }` (as `Select`) | `disabled` of the object: `allowClear={false}` says it |
| `presets` | `{ label: node, value: Dayjs \| () => Dayjs }[]` | `{ label: slot, value }[]` | object of ranges | `{ label: string \| Snippet, value: Date \| (() => Date) }[]` (range: pairs) | none |
| `prefix`, `suffix`, `separator` | node | slot (`suffixIcon`) | string, template | `string \| Snippet` (`suffix={null}` hides) | none |
| `cellRender` | function to node | slot | template, string, function | `Snippet<[cell]>` | a function: a snippet |
| `extraFooter` | function(mode) to node | slot | template, string, function | `string \| Snippet<[mode]>` | none |
| `showTime` | boolean, object | boolean, object | boolean, object | `boolean \| TimeOptions` | none |
| `disabled` (range) | boolean, pair | boolean, pair | boolean | `boolean \| [boolean, boolean]` | none |

## Deprecation check (rule 5.3)

Not taken: `bordered` (`variant`), `dateRender` and `monthCellRender` (`cellRender`), `dropdownClassName` and `popupClassName`
(`classNames.popup`), `popupStyle` (`styles.popup`), `suffixIcon` (`suffix`), `onSelect` (`oncalendarchange`), `ranges`
(`presets`), `showToday` (`showNow`), `showTime.defaultValue` (`showTime.defaultOpenValue`), `components.button`.

## API

### DatePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` (`$bindable`); with `multiple` `Date[]` | `null` (`[]`) | The chosen date or dates. The types of `value`, `onchange` and `onok` follow `multiple`. |
| `picker` | `'date' \| 'week' \| 'month' \| 'quarter' \| 'year'` | `'date'` | What is chosen. A week, month, quarter or year is given as its first day. |
| `multiple` | `boolean` | `false` | Several values as tags. Not with `showTime`. |
| `format` | see the value forms | by `picker` and `showTime` | How the value is written in the field; with an array the first writes and each reads. Defaults: `YYYY-MM-DD`, week `gggg-wo` (the year of the week, so the week of 1 January is not named after the year before), `YYYY-MM`, `YYYY-[Q]Q`, `YYYY`. |
| `showTime` | `boolean \| TimeOptions` | `false` | A time next to the date (`picker="date"` only). |
| `disabledDate` | `(date: Date, info: { type, from? }) => boolean` | — | Dates that cannot be chosen. `type`: what the cell stands for (P6). |
| `disabledTime` | `(date: Date \| null) => DisabledTimes` | — | Hours, minutes and seconds that cannot be chosen. |
| `minDate`, `maxDate` | `Date` | — | The first and the last day that can be chosen, whole, also of the panel. Their time does not count: `disabledTime` takes hours out. |
| `needConfirm` | `boolean` | with `showTime` `true`, else `false` | The value changes on OK only. |
| `showNow` | `boolean` | `true` | The "Today" / "Now" button. |
| `showWeek` | `boolean` | `picker="week"` | A column of week numbers. |
| `presets` | see the value forms | `[]` | Quick choices beside the panel. |
| `mode` | `'date' \| 'month' \| 'quarter' \| 'year' \| 'decade'` | — | The panel that is shown (controlled). |
| `pickerValue` | `Date` (`$bindable`) | the value, else today or the limit nearest to it | The period the panel shows. A bound variable gets every period the user moves to, also one that starts empty; only a period the owner gave is kept at the next opening, also one written back from `onpanelchange`. |
| `placeholder` | `string` | by `picker` and `locale` | |
| `disabled` | `boolean` | `false` | |
| `inputReadOnly` | `boolean` | `false` | The field cannot be typed in (no keyboard on a phone). The panel, the clear button and the remove buttons of tags still change the value (F5). |
| `allowClear` | see the value forms | `true` | |
| `size`, `variant`, `status` | as `Select` | `medium`, `outlined`, — | |
| `prefix`, `suffix` | `string \| Snippet` | the calendar icon | |
| `prevIcon`, `nextIcon`, `superPrevIcon`, `superNextIcon` | `Snippet` | arrows | The header buttons. |
| `cellRender` | `Snippet<[cell: DateCell]>` | — | The content of a cell: `{ date, type, today, selected, inView, text }`. |
| `extraFooter` | `string \| Snippet<[mode]>` | — | Under the panel. |
| `tagRender` | as `Select` | — | A tag of `multiple`. |
| `maxTagCount`, `maxTagPlaceholder` | as `Select` (`'responsive'` too) | — | The tags of `multiple`. |
| `open` | `boolean` (`$bindable`) | `false` | |
| `placement` | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'` | |
| `container` | as `Select` | `document.body` | |
| `locale` | `DatePickerLocale` | English | D6. |
| `order` | `boolean` | `true` | `multiple`: the values are kept sorted. |
| `onchange` | `(value, text: string \| string[]) => void` | — | The user changed the value. |
| `onopenchange`, `onpanelchange`, `onok`, `onclear`, `onfocus`, `onblur` | | | |
| `classNames`, `styles` | `root`, `input`, `prefix`, `suffix`, `popup`, `header`, `body`, `cell`, `footer` | — | |
| `class`, `style`, native attributes | | | The root; the other attributes go to the input (`id`, `name`, `aria-*`, `autofocus`). |

Methods: `focus()`, `blur()`.

### DateRangePicker

The props of `DatePicker` without `multiple`, `tagRender`, `maxTagCount`, `maxTagPlaceholder`, with:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateRange \| null` (`$bindable`), `DateRange = [Date \| null, Date \| null]` | `null` | The start and the end. |
| `placeholder` | `[string, string]` | by `picker` and `locale` | |
| `inputLabels` | `[string, string]` | by `picker` and `locale` | The accessible names of the two inputs. |
| `disabled` | `boolean \| [boolean, boolean]` | `false` | Both ends, or each. |
| `allowEmpty` | `[boolean, boolean]` | `[false, false]` | An end that may stay empty. |
| `separator` | `string \| Snippet` | an arrow | Between the inputs. |
| `order` | `boolean` | `true` | The start is not after the end (R3). |
| `id` | `{ start?: string; end?: string }` | generated | The ids of the inputs. A text, which the `attrs` of a `FormItem` hold, goes to the start. |
| `autofocus` | `boolean` | `false` | The start input takes the focus. |
| `presets` | `{ label, value: [Date, Date] \| () => [Date, Date] }[]` | `[]` | Quick choices (R6). |
| `disabledTime` | `(date: Date \| null, range: 'start' \| 'end') => DisabledTimes` | — | |
| `onchange` | `(value: DateRange \| null, text: [string, string]) => void` | — | R5. |
| `oncalendarchange` | `(value: DateRange, text: [string, string], info: { range }) => void` | — | R5. |
| `onok` | `(value: DateRange) => void` | — | The range confirmed with OK. |
| `onfocus`, `onblur` | `(event: FocusEvent, info: { range }) => void` | — | Once for the whole field and its panel. |

The other attributes (`aria-label`, `data-*`) go to the root, which is a `group`; `aria-required`, `aria-invalid` and
`aria-describedby`, which a `Form.Item` gives, go to the two inputs. Methods: `focus()` (the end that is asked),
`blur()`.

`TimeOptions`: `format`, `hourStep`, `minuteStep`, `secondStep`, `use12Hours`, `defaultOpenValue`, `hideDisabledOptions`,
`showSecond`.

## Behavior

### The field and the panel

- **F1.** A press on the field opens the panel and leaves the focus in the input; the focus alone does not open it.
- **F2.** Typing a text that reads as an allowed date by `format` moves the panel to it, also when it is pasted into the closed
  field and opens the panel; the arrows go on from it. Enter takes it; leaving the field takes it too (unless `needConfirm`). A text that does not read, or a disabled date, is thrown away on leaving: the field shows the value.
  Enter in the field never sends the form around: it opens the panel, takes what is typed or waits, or does nothing. A text that is
  not taken stands in place of the choice under it: neither Enter nor OK takes that choice (2026-12-27).
- **F3.** Choosing a date in the panel takes it, closes the panel and returns the focus to the input; with `needConfirm` the OK
  button does that, and leaving the panel without it changes nothing. OK takes a typed date that reads and is allowed as well
  (2026-12-02: it was off for a typed text, and only Enter took it). Tab past an end of the panel is a way of leaving too (2026-12-27: it dropped a typed date).
- **F4.** Escape closes the panel and drops what was not taken; a press outside and the focus leaving close it, and take a
  typed date as F2 says.
- **F5.** The clear button empties the value, calls `onclear` and `onchange`, and does not open the panel. Its place is kept when
  it is hidden, so the field does not change size. Below 400 px a range field has one place for it and for the suffix icon
  ([narrow-screens.md](narrow-screens.md), N6). `inputReadOnly` stops typing only: the clear button and the remove buttons of tags stay,
  Backspace removes nothing. React (Ant Design 5.29.3 and 6.7.5) and Vue (4.2.6) do the same (seen in the browser, 2026-12-31), and the Angular
  documentation hides the button only for a disabled or an empty field. `allowClear={false}` takes it away.
- **F6.** A change of `value` from outside is shown at once; it calls nothing. A native reset of the form around the field leaves the text
  of the value it holds (a `Form` gives it the initial one, `specs/form.md`, FORM-12); what is typed or chosen and not taken yet goes with
  the reset. What was chosen on the old value and
  not confirmed is dropped; in a range both ends are asked again. A text that is being typed stays: Enter takes it, Escape shows the new value.
  No such change are: the same date in another `Date`, or one that differs only in a part the picker does not hold; a value equal to
  what is chosen; what the owner writes while `onchange` or `oncalendarchange` is called.
  Nor is a press of the user on the date that is held: `onchange` is not called and the value keeps the part the picker does not
  hold; `onok` gives the value held.
- **F7.** The panel follows the field (the popup primitive): flips at the window edge, takes the other alignment or moves in
  when it would stick out at a side, and stays with a scrolling parent.
- **F8.** Sizes, variants, status, disabled, hover and focus look as the fields of `Input` and `Select` (one browser test compares
  them); in a `SpaceCompact` it is joined (`specs/space.md`, C10); the panel is not.
- **F9.** `null` in `format`, `prefix`, `extraFooter`, `allowClear.clearIcon`, `showTime` and its `format`, `presets`, `separator`
  and `allowEmpty` is as not given: such a value often comes later, with the data of the application. In `status`, `placement` and
  `mode` it is a wrong value (a `RangeError` outside production), and `suffix={null}` hides the icon.

### The panels

- **P1.** Date: the header (previous year, previous month, the month and the year as buttons, next month, next year), the weekday
  names from the first day of the week of the locale, six weeks. Days of other months are dimmed and can be chosen.
- **P2.** The month and the year buttons open the month and year panels; choosing there returns to the panel below, and
  `onpanelchange` tells of the panel and its period in one call. A year or a decade chosen there keeps the month the panel showed. Decades are a panel of the year header. The second click of a double click
  that lands on another cell, because the first one changed the panel, chooses nothing.
- **P3.** Week: rows are chosen; the week number is shown; the value is the first day of the week.
- **P4.** Month, quarter, year: grids of 12, 4 and 12 (a decade with a year at each side, dimmed).
- **P5.** Today is marked; the chosen date is filled; hover shows what a press would choose.
- **P6.** `disabledDate`, `minDate`, `maxDate` disable cells. In a panel above the one of the picker a month, a year or a decade is
  disabled when it lies past a limit as a whole, or when `disabledDate` refuses everything in it: it is asked about the values
  inside, with the `type` of that panel. A panel of the picker or a finer one (`mode`) asks about each cell alone. A header
  button that leads only past a limit is disabled; the one that leads back to the limits is not. With no value and no
  `pickerValue` the panel opens at today, or at the limit nearest to it.
- **P7.** The footer: "Today" (date) or "Now" (time) when `showNow`, disabled when it names a disabled moment; "OK" when
  `needConfirm`; `extraFooter` above them.
- **P8.** Presets stand in a column beside the panel; a press takes the value (with `needConfirm` it only fills it).
  A name longer than the column takes more lines.
  In a modal, a drawer or a sticky header, which no scroll of the page moves, the panel is no higher than the room it has:
  the footer stays in sight and what is above it scrolls. With less than 240px on either side of the field the panel lies over it.
- **P9.** Sizes (public React demo, 2026-12-01): a panel of 288px, cells of 36px with a 24px mark, a header of 41px, a footer of
  43px.

### Time (`showTime`)

- **T1.** Columns of hours, minutes and seconds (with `use12Hours` also AM/PM) beside the date, 56px each, 262px high (as the
  calendar beside them), under a head with the time written; the chosen item stands at the top of its column, except the column of AM and PM, which does not scroll and shows both (2026-12-02), and a column with nothing chosen, which starts at its first number that can be chosen (the earlier ones are above). A column has a
  thin scrollbar that is always shown, as in the React demo in Chrome (the maintainer, 2026-12-01; the Vue and Angular demos
  show an ordinary one under the pointer only; all three hide it in Firefox). On a narrow screen
  (480px) the columns stand under the calendar, 168px high, in the middle.
- **T2.** The steps, the disabled times and `hideDisabledOptions` are honoured; the format decides which columns exist.
- **T3.** A time chosen before a date takes the date of `defaultOpenValue` or today; a date chosen before a time takes the
  time of `defaultOpenValue`, else the start of the day. A value with a time has no milliseconds.
- **T4.** With a time the value waits for OK (`needConfirm` is on unless set); with `needConfirm={false}` every choice is taken
  and the panel stays open. "Now" fills the present moment; the parts of the time
  smaller than the smallest column are zero, as in a time that is typed. Without any column of a time the moment stays whole.
  A typed moment is what the panel goes on from before it is taken: the columns mark it, a day pressed keeps its time, a number
  pressed keeps its day.
- **T5.** A value or a typed text whose time is disabled is not taken; OK and "Now" are disabled for such a time. With
  `needConfirm={false}` a refused moment can be reached (a day brings the time chosen so far, a time its day): it is shown, not
  taken, and leaving the field brings the value back. In a range an end that cannot stand when the other one is done (its time,
  its day, or its place after a swap) is emptied and asked again.

### Several dates (`multiple`)

- **M1.** Each value is a tag in the field (`internal/tags`); choosing a chosen date removes it; the panel stays open.
- **M2.** `maxTagCount` (also `'responsive'`) and `maxTagPlaceholder` as in `Select`; the remove button of a tag and Backspace in
  the empty field remove a value.
- **M3.** `needConfirm` is off unless asked for; with it the tags show what waits for OK.
- **M4.** The input holds only what is typed; Enter adds a typed date (and with `needConfirm` confirms). A date pressed in the
  calendar while a typed one stands in the input adds both, in one change; pressed on the typed date itself it is one choice
  (a typed date that is a tag already is removed by that press, as any chosen date). The field says the
  chosen dates as its description. `showTime` is ignored.
- **M5.** With `order` the dates are kept sorted, else in the order they were chosen.

### Range

- **R1.** Two inputs with a separator; the one that is asked is marked by a line under it. Two calendars side by side, the
  first with the buttons back, the second with the buttons forward; one calendar on a window too narrow for two (600px; 720px
  with presets, 168px more with a time), and while a month or a year is picked from a head (the choice lands in the calendar of
  that head). Opening on an end shows its date.
- **R2.** After the first end is chosen the panel asks for the other, and the focus moves to its input. The chosen ends are
  marked and the days between them shaded; under the pointer the range that would result is shaded in place of the
  chosen one. A week is a row: the rows of the ends are filled and carry no band.
- **R3.** With `order` the rule applies once an end is done (a date chosen; with a time or `needConfirm`, OK, Enter or leaving):
  an end kept from before, not chosen since the opening, that is now on the wrong side is dropped and asked again; two ends
  chosen since the opening swap. An end kept from before is dropped in the same way, with or without `order`, when
  `disabledDate`, told the new end as `from`, refuses it (a limit on the length of a range holds for both of its ends). With a time the moments are compared, and nothing moves while the day and the time of an end are
  being chosen. A disabled end never moves: what would need that cannot be chosen. `allowEmpty` lets an end stay empty; a
  disabled end is not asked.
- **R4.** `disabledDate` gets `from`, the other end once it is chosen since the opening or is disabled. Leaving the field (Tab
  past it, a press outside, the focus going away) takes what makes a complete range and does not wait for OK, such as one new end
  of a range, and typed dates; else the value comes back. Another tab or window that takes the focus is no leaving: what is typed
  stays as it is, and the calendar and the arrows stay at the typed date.
- **R5.** `onchange` once, when the range is complete; `oncalendarchange` at every end chosen, with the ends as they stand.
- **R6.** A preset gives both ends (a disabled end keeps its value) and is off when its two dates cannot be chosen together
  (also when a disabled end would stand on the wrong side of the other one),
  judged by each other and not by what was chosen before; the clear button empties the ends that are not disabled.
- **R7.** With a time and `needConfirm={false}` the panel stays on the end; the range is taken once both ends are chosen and in
  order, and when the field is left.

## Keyboard and screen readers (D8, the WAI-ARIA "Date Picker Combobox" pattern)

| Key | In the input | In a grid of the panel |
| --- | --- | --- |
| Arrow Down | opens and moves the focus to the grid | a week down |
| Arrow Up, Left, Right | the caret | a week up, a day back, forward |
| Home, End | the caret | the first, the last day of the week |
| Page Up, Page Down | — | the month before, after; with Shift the year |
| Enter | opens the panel; takes the typed date or what waits; never sends the form around | chooses the cell |
| Space | types | chooses the cell |
| Escape | closes the panel and restores the text | closes, the focus returns to the input |
| Tab | to the next element; the panel closes | through the header buttons, the grid (one stop), the footer |

- **A1.** The input is a `combobox` with `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`; the panel is a `dialog` with a
  name; the calendar is a `grid` named by the month and the year, with `columnheader` days (full names as `abbr`) and
  `gridcell`s named by the full date (a month by a name that holds its text: "Jan 2026"), `aria-selected`, `aria-disabled`, `aria-current="date"` on today.
  When the head has moved the panel away from the cursor, the Tab stop is the first cell of the period, and the keys act on it.
- **A2.** A change of the shown month is said politely once.
- **A3.** The header and clear buttons have names from the locale.
- **A4.** Time columns are `listbox`es named "hour", "minute", "second"; arrows move, Enter takes.
- **A5.** Range: the root is a `group`; each input is named; the dialog says which end is asked. Choosing an end moves the focus
  to the input of the other (Arrow Down returns to the grid); the choice that completes the range returns it to the input of that
  end. Tab from the start input goes to the end input with the panel open, past the field it closes.
- **A6.** Axe: no violations in every state; contrast of text 4.5:1 with `tokens-accessible.css` and in the dark theme; the marks
  of the selected, today and range cells stay visible in forced colors.
- **A7.** Right-to-left mirrors the panel and swaps the arrows.

Orca with Firefox (2026-12-02, `screen-reader/date-picker.spec.ts`) says the field with its value, the name of the dialog and
then the calendar, the cells with their full dates and "not selected" or "grayed", the new month (not the month at the opening),
a date of several as chosen or removed, the group of a range with the input of the end asked and the dialog that names that end,
and the time columns. Found by it and fixed: Firefox made every time column a Tab stop of its own, besides its chosen number;
the field said no value; the month drowned the name of the dialog (D10).

## Language (D6)

A `locale` that is not a language package throws outside production and is ignored in production (`specs/time-picker.md`, L3).

`locale` is an object the library ships: `import ru from 'svelte-ant-design/locales/ru'` (`en` is the default, `ru` and
`zh-cn` in v1.0). It holds the names and the first day of the week (from the locale data of `dayjs`, inside the adapter) and the
texts of the component ("Today", "OK", the names of the buttons, the placeholders). A consumer builds another one from the same
shape. The calendar data may be a part: `{ ...en, calendar: { name: 'en', weekStart: 1 } }` is English with weeks that start on
Monday, and what is left out is English. Fields with different calendars of one language stand on one page. A package entry is added (`check:consumer` before the release). A provider of the locale for a whole application is v1.1.

## Public record (checked 2026-11-30, 2026-12-01)

- React `antd` 6.7.2: `dayjs` in `dependencies`; `@rc-component/picker` has optional peers `dayjs`, `luxon`, `moment`,
  `date-fns` ("Use custom date library").
- Angular 22: `Date`; since 22.0.0 an application provides a date adapter (built-in `date-fns`, native, or its own).
- NG-ZORRO issue 9885 (open): the month grid was built with `Date` outside the adapter, so custom calendars broke. **Rule: no date
  math outside the adapter** (test: only the adapter imports `dayjs`).
- `multiple`: React 5.14.0, fixes in 5.15.3, 5.16.2, 5.16.4; Vue request 3976 closed.
- `Space.Compact` lists DatePicker in all three.

## Observation of the public demos (black-box, 2026-12-01, Chromium)

The first demo of each page.

| What | React | Vue | Angular |
| --- | --- | --- | --- |
| Field | 152x32px, padding 4/11 | 158x32 | 152x32 |
| Opens | on focus | on Arrow Down | on a press only |
| Arrows reach the calendar | no | after Tab they change the value | no |
| Panel | 288x309, cells 36x36, mark 24, header 41, footer 43 | 280x320, cells 36x32 | 280x307, cells 36x30 |
| Roles | none on the table; header buttons named, out of the Tab order | none | `grid`, `row`, `columnheader`, `gridcell` |
| Input state | no `aria-expanded` | no | no |

## Decisions

- **D1 (2026-11-30, confirmed 2026-12-01).** The public value is a native `Date`; `dayjs` is used inside one adapter file. A
  public custom adapter is reserved for v1.1 (`adapter`).
- **D2 (2026-11-30).** The shared layer is written here, `src/lib/internal/picker-core/` (adapter, panels, field with popup).
  TimePicker and Calendar take it later.
- **D3 (2026-11-30).** `multiple` and Compact are in v1.0.
- **D4, D5 (2026-11-30).** `overflow` and `Space` first (done).
- **D6 (2026-12-01).** Language: the locales shipped by the library (B above). Other ways: a language code with the names from `Intl` (texts passed separately), or the
  consumer imports `dayjs` locales (puts `dayjs` into the public API).
- **D7 (2026-12-01).** Scope. **Core and cheap in v1.0:** everything of the API tables above. **Reserved for v1.1:** a mask format
  (`format={{ type: 'mask' }}`), a public `adapter`, `previewValue` (the field shows the hovered date), `panelRender` and custom
  footer buttons, a locale provider. **Not taken:** `valueFormat` (Vue only; the value is a `Date`), `nzInline` and `nzBackdrop`
  (Angular only).
- **D8 (2026-12-01).** The keyboard and roles above, which go further than the three libraries.
- **D9 (2026-12-01).** Orca: **needed** (a control with a calendar).
- **D10 (the maintainer, 2026-12-01; done 2026-12-02, 0.19.1). What Orca did not say.** It was postponed to v1.1 and taken
  back the next day, when `TimePicker` was in `main`.
  1. The value of the field when it takes the focus (Orca does not say it for an editable combo box, a plain one on a bare page
     neither). Done as the searchable `Select` does it: the input has the value as its description (`aria-describedby` to a
     hidden element, `PickerInput`), for the single field, each end of a range, and `TimePicker` and `TimeRangePicker`. The
     risk that stays: NVDA, JAWS and VoiceOver, which say the value of the input themselves, may say it twice. Orca says the
     value once more when it changed while the focus was in the calendar.
  2. A date of `multiple` chosen or removed: Orca does not say that the focused cell became selected. Done: a polite live region
     in the field says "2026-12-24 selected" or "removed"; the words are `texts.announce` of the locale (optional: English
     without it).
  3. The name of the dialog of the panel was not said. Not the dialog's fault: the live region of the panel, which said the
     month when the panel opened, was said first and took its place. It now holds a non-breaking space until the month changes
     while the panel is open (an empty region does not say a text that comes into it), and Orca says "Choose date. dialog."
     (for a range "Choose start date. dialog." and, after the start, "Choose end date. dialog.").
- **Settled while building (2026-12-01), to confirm with the owner.** R2: choosing an end moves the focus to the input of the
  other one. R3: an end kept from before that would break the order is dropped and asked again; only two ends chosen since the
  opening swap, and with a time not before the end is done. R1: with presets or a time one calendar is shown on wider windows
  than 600px, so that the panel fits. The package types: `DatePickerProps<true>` are the props of several dates.

## Implementation notes (2026-12-23): the three views check

The faults and their tests are in `specs/three-views/date-picker/blocks.md`; every change below is the maintainer's decision. What
is in `internal/picker-core` holds for `TimePicker` and `TimeRangePicker` too.

- **An invalid `Date`** in `pickerValue`, `showTime.defaultOpenValue` or a preset is none, as in `value`: the panel starts from
  today, the time from the start of the day, and the quick choice is disabled (of a range, when either date is invalid).
- **Empty patterns.** An empty `format` (also an empty list) means the default one. A `showTime.format` that names no hour, minute
  or second gives the default columns.
- **Steps of a time** are whole numbers: a part is dropped (1.5 is 1), and what is below 1 or not a number is 1.
- **Another `picker` while the panel is open** shows its own panel at once.
- **Focus of a field with a `status`.** Its border keeps the color of the status, so the focus draws the outline of the other
  controls, as in Input and Select.
- **A disabled end of a range** has the color of a disabled text; the other end keeps its own.
- **Long texts in the field.** The date gives up its room first, down to 5.5em (at most half of the field; with tags
  7.5em, a tag with a date); then a text in `prefix`, `suffix`, `separator` or `allowClear.clearIcon` ends with an ellipsis. A snippet keeps its
  width: it may hold controls. A tag of `tagRender` wider than the row is cut at its end (`internal/tags`, so in Select too).
- **The separator in a right-to-left page.** Only the arrow of the component is mirrored; a text or a snippet stands as it was given.
- **Typed text in a field with tags.** With nothing typed the input takes no room, so a full row is not followed by an empty one.
- **Long texts in the panel.** Beside the calendar the quick choices scroll at its height; on a phone they take 120px above it. The
  name of the month gives way before the year, a text in place of an arrow is at most 3.5em, "Now" and OK share the width of a
  calendar, a word in `extraFooter` breaks. A content of `cellRender` is cut at the sides of its cell; upwards and downwards it
  may stand out (a mark of the application).
- **In a compact block** the field is no narrower than a date (a range: two), unless that leaves the others less than 200px (150px):
  a Select and a button keep their room as before (`specs/space.md`, C15).
- **Not changed.** A panel with a time is 510 to 560px high on a phone; with less room above and under the field the page scrolls
  to the rest of it. A range with seconds does not fit a field at 320 and 390px: a format without seconds does.

## Implementation notes (2026-12-25)

- **The columns at the chosen time on every opening.** Opened a second time, they stood at their beginning: the panel is moved in the
  page on each opening, which takes the scroll position from the columns (`specs/overlay.md`, P6). Test: `e2e/date-picker.spec.ts`
  ("each time the panel opens").
- **Typed before hydration.** A text typed into the field before the scripts ran is taken as one edit, as in Input (`specs/input.md`,
  "Typed before hydration"): while the user is in the field it stays there and the panel opens; when the user has left, a valid text
  becomes the value (a range: both ends, as one change). Before, it was lost. Tests: `tests/earlyEdit.test.ts`, `docs/e2e/site.spec.ts` ("a page whose scripts are still on the way").

## Implementation notes (2026-12-27)

Decided with TimePicker, in the code the pickers share: a value given while a choice waits (F6), Enter in a form (F2), `null` in a
prop (F9), "Now" without the parts smaller than the columns (T4). The reasons are in `specs/time-picker.md`, the notes of that date; the
tests are in `tests/pickerOwner.test.ts`.

## Implementation notes (2026-12-29)

What was fixed, and the way of finding tests (values in groups, limits, pairs, a table of decisions, changes of state) that
shows each:

- `bind:value` with an empty variable threw in a range (F6). Values in groups: `undefined` beside `null` and a pair.
- Data of a calendar changed under a name in use were not taken, so a week that starts on another day had wrong names (D6).
  Pairs: the same name, other data.
- The second click of a double click chose a cell of the panel that had just opened (P2). Changes of state: the panel changes
  between two clicks.
- Another tab or window dropped the text of a range (R4). A table of decisions: every way to lose the focus.
- `aria-required`, `aria-invalid` and `aria-describedby` of a `Form.Item` stood on the group (A5). Pairs: a range and a required
  item.
- `bind:pickerValue` that starts empty was not told the period. A period the picker wrote itself is told and holds nothing, so
  the next opening starts from the value or today as without a binding. Values in groups: `undefined` with a binding.
- The ring of the focused day was lost on the filled row of a chosen week, and in Firefox after a press on the field. Pairs: the
  kind of picker, the way into the grid, the browser.
- A date pasted into the closed field was not shown, and the arrows from the end of a range started a month early (F2). Changes
  of state: typing that opens the panel; the date the arrows start from and the period shown are two things.
- With a time or long names the text of a field of its own width was cut (F8): `size` follows the longest text of the format.
  Pairs: the format, the language, a width by the content.
- A range of weeks was cut by bands, and the band of the old range stayed under the pointer (R2). Pairs: the picker and a range;
  the tests now compare the whole band, not one day of it.
- Long names of presets had no hint (P8). Limits: a name longer than the column.
- In forced colors every day had the frame of today (A6). A table of decisions: today, chosen, disabled, in a range, plain.
- After the head moved the panel, Enter took the day left in the old month and not the one with the focus, and the arrows went on
  from it (A1). Changes of state: the period shown and the cursor are moved by different controls; the keys were tried only with
  the cursor in sight.
- Back from another window a range moved its calendar from the typed date to the first of the month, and the arrows to the old
  value (R4). Changes of state: the test of the return looked at the text and at Enter, not at the next arrow.
- A month written back by `onpanelchange` without `bind:` was taken for the picker's own one and dropped at the next opening.
  Pairs: the way the owner holds `pickerValue` (nothing, a prop, a prop with the callback, `bind:`) and an empty start.
- A typed moment was lost when a day or a number was pressed (T4). Changes of state: typed and not taken, then the panel; `TimePicker`
  had this, and the two were not compared.

## Implementation notes (2026-12-30): what was in dispute

The code is shared, so what is said of the panel holds for `DateRangePicker`, and the low screen for the time pickers too.

- **The limits are days (P6).** With `maxDate={new Date()}` and a time, 23:00 of today can be chosen, as in Ant Design (issue 59350,
  closed as intended). Counting the time was tried: the usual quick choices "Today" up to 23:59:59 and "Last 7 days" became
  disabled. Hours are taken out by `disabledTime`.
- **A typed date and a press (M4).** The typed one was lost without a word. Both are taken, in one `onchange`, and both are said.
  The removal of a tag leaves the text that is being typed.
- **A low screen (P8).** In a drawer of 320x568 OK was below the screen and nothing could bring it up; in a modal of 844x390 the top
  of a range was above it. The panel now takes the room there is (`Popup`, `keepInHeight`). On a page, which scrolls, nothing
  changed. Lying over the field is the price where neither side has 240px: a list of two weeks would be worse. The side is chosen
  for the whole height, not for what is left of it: a panel made lower would otherwise stay on its side while it scrolls.
- **All dates far from today (P6).** With `minDate` half a year ahead the panel opened at today with every cell and every arrow
  off. It opens at the nearest limit. A `disabledDate` cannot be asked where its first free date is: give `pickerValue`.
- **"Not before today" (P6).** `disabledDate` was asked about the first day of a month, so the present month was off and could not
  be chosen. Asking about the first and the last day only (as Ant Design documents) is wrong for "no weekends" in February 2026.
  A function that refuses a month by its number or by `type` works as before; one that compares with the exact first day of the
  month (`+date === +firstOfJuly`) no longer refuses it, because the other days are free. The days are asked until one is free,
  the last one first. The price: a function that refuses everything is asked about each day of the decades shown, once, when
  that panel opens (about 40 ms on a desktop); a period past `minDate` or `maxDate` is not asked about at all.
- **The date already held (F6).** Pressed again, it called `onchange` with the hour of the value lost. It is no change; `onok`
  gives the value that is held.
- **One `onpanelchange` (P2).** A month chosen in its panel told twice, the first time with the panel it was leaving.
- **The name of a month (A1).** The cell shows "Jan" and was named "January 2026": a user of voice control says what is seen (WCAG
  2.5.3). With a pattern of numbers the name is "01 January 2026".
- **A long name of a quick choice (P8)** was cut, and its hint does not open on a phone. It takes more lines.

## Implementation notes (2027-01-02)

Inside a `FormItem` a field with no `status` of its own takes the one of the item, and `status=""` refuses it ([form.md](form.md),
Revision S). What stands in the panel does not take it.

## Dependencies

| What | How | State |
| --- | --- | --- |
| `Button` | whole component (OK, Today, presets) | there |
| Icons | `internal/icons`, the shared drawings (the calendar, the chevrons, the clock and the range arrow added 2026-12-01) | there |
| `popup`, `portal`, `anim` | `internal/` | there |
| `picker-core` | `internal/picker-core`, new | written in this branch (D2): the adapter, the panels, the field and its input |
| `overlay` | `internal/overlay` | its list of what Tab reaches in the panel |
| `overflow`, `tags` | `internal/` | there (2026-12-01): the tags of `multiple` are the row of `Select` |
| Compact | `internal/compact` | there (2026-12-01) |
| helpers | `options`, `semantic` | there |
| The locales | `src/lib/DatePicker/locales/`, public through the new package entry `./locales/*` (D6) | written in this branch |
| `dayjs` | package, new in `dependencies` | one adapter file imports it |
| The look of the field | repeated, not shared | the frame of `Input` and `Select` (variants, status, states) from the `--ads-input-*` tokens, its height from the tokens of `Button` (`specs/input.md`, "Height"), one parity test in a browser |

Not needed: `TimePicker` and `Calendar` come after and take `picker-core`; no public `Tag`.
- **`internal/status`** (2027-01-02): the status of a `FormItem` around it, for a field with none of its own ([form.md](form.md), Revision S).
- **`internal/config`** (2026-12-18, with ConfigProvider): `size`, `disabled` and `variant` default to the `componentSize`, `componentDisabled` and `variant` of the providers above (a ConfigProvider, a Form), after a compact block (`specs/config-provider.md`, C1, C7, C8).

## Order of the work

1. Adapter, locale, the field with the popup, the date panel (D6, F, P1, P2, P5 to P9, A).
2. Week, month, quarter, year (P3, P4).
3. Time (T).
4. `multiple` (M).
5. `DateRangePicker` (R).

Tests, the page of the site and the Orca test grow with each step.

## Страница на сайте

Examples: basic, picker types, format, limits (`disabledDate`, `minDate`), time, `needConfirm`, presets, multiple, range, range
options, sizes and variants, status and disabled, custom cells and footer, locale, controlled panel, compact, semantic.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/DatePickerA11y.test.ts`, `e2e/date-picker.spec.ts` (the "Date Picker Combobox" pattern of APG) |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | test | `e2e/date-picker-ime.chromium.spec.ts` (Enter while composing takes nothing) |
| Touch | test | `e2e/date-picker.spec.ts` (taps in three engines); a real phone is a manual check |
| Browsers | test | `e2e/date-picker.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor` |
| Screen reader | test | `screen-reader/date-picker.spec.ts` (Orca); NVDA, JAWS, VoiceOver and a phone are not checked |
