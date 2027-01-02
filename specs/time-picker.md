# TimePicker specification

Status: **approved 2026-12-01, implementation in `feat/time-picker`**, in the stages of "Order of the work".

**Source.** No component source of Ant Design (React, Vue, Angular) was read. Used: the documentation text of the three
libraries (`time-picker` of ant-design, ant-design-vue and NG-ZORRO, read 2026-12-01), their changelogs and issue trackers
(text with code removed), and the observation of the public demos below. API inspired by Ant Design (MIT); the implementation
is original for Svelte.

## What it is

A field for a time of day, with columns of hours, minutes and seconds in a panel. `TimeRangePicker` is for a start and an end.

| Ant Design | Ours |
| --- | --- |
| `TimePicker` | `TimePicker` |
| `TimePicker.RangePicker` (React), `TimeRangePicker` (Vue) | `TimeRangePicker` (the name is reserved in `specs/date-picker.md`) |

## Differences React / Vue / Angular

| Level | React (6.7) | Vue (4.2) | Angular (22) | Ours |
| --- | --- | --- | --- | --- |
| Presence | `TimePicker`, `RangePicker` | `a-time-picker`, `a-time-range-picker` | `nz-time-picker`, no range | both |
| Value | `Dayjs` | `Dayjs`, or a string with `valueFormat` | `Date` | `Date` (D1) |
| Columns | by `format`, `use12Hours`, three steps | the same | the same | the same |
| Limits | `disabledTime` (one function), `hideDisabledOptions` | the same | three functions, `nzHideDisabledOptions` | React |
| Confirm | `needConfirm` | OK button | `nzNeedConfirm` (21.1) | `needConfirm` |
| Now | `showNow` | `showNow` | a Now button, `nzNowText` | `showNow` |
| Scroll chooses | `changeOnScroll` (5.14) | no | no | `changeOnScroll` (D4) |
| Preview on hover | `previewValue` (6.0, on by default) | no | no | v1.1 |
| Cells | `cellRender` (5.4) | not documented | no | `cellRender` |
| Footer | `renderExtraFooter` | the same (slot) | `nzAddOn` | `extraFooter` |
| Starting time | not documented | not documented | `nzDefaultOpenValue` | `defaultOpenValue` |
| Range | `order`, `disabledTime(now, type)`, the range props of DatePicker | the same | — | the React set |
| Look | `variant`, `size`, `status`, `prefix`, `suffix` | `bordered`, `suffixIcon` | `nzVariant`, `nzSize`, `nzStatus`, `nzPrefix`, `nzSuffixIcon` | React |
| Methods | `focus`, `blur` | the same | the same | the same |
| Keyboard | see the demos below | see below | see below | the pattern of our DatePicker (D3) |

## Value forms per prop (CLAUDE.md section 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
| --- | --- | --- | --- | --- | --- |
| `value` | `Dayjs` | `Dayjs`, string | `Date` | `Date \| null` | the string: `valueFormat` is not taken |
| `format` | string (list and function in the shared picker props) | string | string | `string \| string[] \| ((date: Date) => string)` | none |
| `placeholder` | string, pair | string, pair | string | `string` (range: `[string, string]`) | none |
| `allowClear` | boolean, object | boolean | boolean | `boolean \| { clearIcon?, label?, tabIndex? }` | `disabled` of the object: `allowClear={false}` says it |
| `disabledTime` | function to an object of functions | the same | three functions | `(date: Date \| null) => DisabledTimes` | none |
| `prefix`, `suffix`, `separator` | node | slot | string, template | `string \| Snippet` (`suffix={null}` hides) | none |
| `cellRender` | function to node | — | — | `Snippet<[cell: TimeCell]>` | a function: a snippet |
| `extraFooter` | function to node | slot | template | `string \| Snippet` | none |
| `status` | error, warning, success, validating | — | error, warning | `'error' \| 'warning'` | success and validating come with feedback icons, as in DatePicker: not taken |
| `disabled` (range) | boolean, pair | boolean, pair | — | `boolean \| [boolean, boolean]` | none |

## Deprecation check (rule 5.3)

Not taken: `addon` (`extraFooter`), `popupClassName` (`classNames.popup`), `popupStyle` (`styles.popup`), `suffixIcon`
(`suffix`), `bordered` (`variant`), `clearIcon` and `clearText` (`allowClear.clearIcon`, `allowClear.label`),
`components.button` (reserved as `panelRender`), `defaultValue` (the first value of `value`), `getPopupContainer`
(`container`).

## API

### TimePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` (`$bindable`) | `null` | The chosen time, on a date (T4). |
| `format` | see the value forms | `HH:mm:ss`, with `use12Hours` `h:mm:ss a` | How the time is written; with a list the first writes and each reads. The pattern decides the columns. |
| `use12Hours` | `boolean` | `false` | Hours from 1 to 12 and a column of AM and PM. |
| `hourStep`, `minuteStep`, `secondStep` | `number` | `1` | The distance between the numbers of a column. |
| `disabledTime` | `(date: Date \| null) => DisabledTimes` | — | Hours, minutes and seconds that cannot be chosen. |
| `hideDisabledOptions` | `boolean` | `false` | Disabled numbers are not shown. |
| `defaultOpenValue` | `Date` | today, 00:00:00 | The time and the date a choice starts from. |
| `needConfirm` | `boolean` | `true` | The value changes on OK only. |
| `showNow` | `boolean` | `true` | The "Now" button. |
| `changeOnScroll` | `boolean` | `false` | Scrolling a column chooses (T10). |
| `cellRender` | `Snippet<[cell: TimeCell]>` | — | The content of a number: `{ column, value, text, selected, disabled }`. It stays in one line and is cut at the edge of its row. |
| `extraFooter` | `string \| Snippet` | — | Under the columns. |
| `placeholder` | `string` | by `locale` | |
| `disabled` | `boolean` | `false` | |
| `inputReadOnly` | `boolean` | `false` | The field cannot be typed in (no keyboard on a phone). The panel and the clear button still change the value (F5). |
| `allowClear` | see the value forms | `true` | |
| `size`, `variant`, `status` | as `DatePicker` | `medium`, `outlined`, — | |
| `prefix`, `suffix` | `string \| Snippet` | a clock icon | |
| `open` | `boolean` (`$bindable`) | `false` | |
| `placement` | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'` | |
| `container` | as `DatePicker` | `document.body` | |
| `locale` | `DatePickerLocale` | English | L. |
| `onchange` | `(value: Date \| null, text: string) => void` | — | The user changed the value. |
| `onok` | `(value: Date) => void` | — | A time confirmed with OK or Enter. |
| `onopenchange`, `onclear`, `onfocus`, `onblur` | | | |
| `classNames`, `styles` | `root`, `input`, `prefix`, `suffix`, `popup`, `body`, `cell`, `footer` | — | |
| `class`, `style`, native attributes | | | The root; the other attributes go to the input (`id`, `name`, `aria-*`, `autofocus`). |

Methods: `focus()`, `blur()`.

### TimeRangePicker

The props of `TimePicker`, with:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateRange \| null` (`$bindable`) | `null` | The start and the end. |
| `placeholder`, `inputLabels` | `[string, string]` | by `locale` | |
| `disabled` | `boolean \| [boolean, boolean]` | `false` | Both ends, or each. |
| `allowEmpty` | `[boolean, boolean]` | `[false, false]` | An end that may stay empty. |
| `separator` | `string \| Snippet` | an arrow | Between the inputs. |
| `order` | `boolean` | `true` | The start is not after the end (R2). |
| `id` | `{ start?: string; end?: string }` | generated | A text, which the `attrs` of a `FormItem` hold, goes to the start. |
| `presets` | `{ label: string \| Snippet, value: [Date, Date] \| (() => [Date, Date]) }[]` | `[]` | Quick choices. |
| `disabledTime` | `(date: Date \| null, range: 'start' \| 'end') => DisabledTimes` | — | |
| `cellRender` | `Snippet<[cell: TimeCell]>` | — | The cell also names its `range`. |
| `onchange` | `(value: DateRange \| null, text: [string, string]) => void` | — | |
| `oncalendarchange` | `(value: DateRange, text: [string, string], info: { range }) => void` | — | An end was chosen. |
| `onok` | `(value: DateRange) => void` | — | |
| `onfocus`, `onblur` | `(event: FocusEvent, info: { range }) => void` | — | Once for the whole field and its panel. |

The other attributes go to the root, which is a `group`, except those named in A3. Methods: `focus()` (the end that is asked), `blur()`.

## Behavior

### The field and the panel

- **F1.** A press on the field opens the panel and leaves the focus in the input; the focus alone does not open it.
- **F2.** Typing a time that reads by `format` and is allowed marks it in the columns; Enter takes it; leaving the field takes it
  too, also with Tab past an end of the panel, unless `needConfirm`. A text that does not read, or a disabled time, is thrown away on leaving. AM and PM are read in
  any letter case. A typed text is kept when the focus goes to the columns, also in a range with `needConfirm`; the date of a
  text read by a pattern of a time alone is not used (T4). A key of an input method takes nothing, also the Enter that Safari
  sends after the composition (`keyCode` 229). Enter in the field never sends the form around: it opens the panel, takes what
  is typed or waits, and with a text that does not read, or an open panel with nothing chosen, it does nothing. A text that is
  not taken stands in place of the choice under it: neither Enter nor OK takes that choice.
- **F3.** With `needConfirm` a choice waits for OK or Enter, which close the panel; leaving without them changes nothing. OK takes
  a typed time that reads and is allowed as well (it is off for a text that does not read and for a refused time; in a range
  it takes the typed end). Without `needConfirm` every choice is taken at once and the panel stays open.
- **F4.** Escape closes the panel and drops what was not taken; a press outside and the focus leaving close it.
- **F5.** The clear button empties the value, calls `onclear` and `onchange`, and does not open the panel. Its place is kept when
  it is hidden. It stays with `inputReadOnly`, which stops typing only (as `DatePicker`, F5).
- **F6.** A change of `value` from outside is shown at once; it calls nothing. A native reset of the form around the field leaves the text
  of the value it holds (a `Form` gives it the initial one, `specs/form.md`, FORM-12); what is typed or chosen and not taken yet goes with
  the reset. What was chosen on the old value and
  not confirmed is dropped; in a range both ends are asked again. A text that is being typed stays: Enter takes it, Escape shows the new value.
  No such change are: the same date in another `Date`, or one that differs only in a part the picker does not hold; a value equal to
  what is chosen; what the owner writes while `onchange` or `oncalendarchange` is called.
- **F7.** The panel follows the field (the popup primitive): flips, moves in at a side, stays with a scrolling parent.
  In a modal or a drawer of a low screen the panel is seen whole, as that of `DatePicker` (`specs/date-picker.md`, P8).
- **F8.** Sizes, variants, status, disabled, hover and focus look as the field of `DatePicker`; in a `SpaceCompact` it is joined.
  An input has room for the longest time its first pattern writes in the language, and for 10 characters at least: with 12 hours
  the half of the day is seen. The room for what a function writes is 10 characters. The press area of the clear button is
  24px wide in every size.
- **F9.** `null` in `format`, `prefix`, `extraFooter`, `allowClear.clearIcon`, and in a range in `presets`, `separator` and
  `allowEmpty`, is as not given: such a value often comes later, with the data of the application. In `status` and `placement` it
  is a wrong value (a `RangeError` outside production), and `suffix={null}` hides the icon.

### The columns

- **T1.** One column for each part the pattern names: hour, minute, second; with `use12Hours`, `h`, `a` or `A` also AM and PM.
  A pattern that names no hour, minute or second warns once and gives the default columns.
- **T2.** Columns 56px wide and 224px high with 4px above them, numbers 28px (as the React demo), without a head over them.
  The chosen number stands at the top of its column; the last number can stand there too. A scrollbar covers no number. With
  nothing chosen a column starts at the number of the time shown (that of `defaultOpenValue`, else the start of the day) when it
  can be chosen, else at its first number that can; the numbers before it stand above it, a scroll away (2026-12-02). The
  column of AM and PM does not scroll: both stay in view, whichever is chosen.
- **T3.** The panel is wide enough for "Now" and "OK" in every shipped locale, also with one column; the columns share the width.
- **T4.** A chosen time keeps the date of the value; with no value it takes the date of `defaultOpenValue`, else today. A value
  with a chosen time has no milliseconds. In a range an end that the order dropped (R2) comes back on its own date, and an end that
  was empty takes the date of the other end.
- **T5.** Steps, disabled times and `hideDisabledOptions` are honoured. A value or a typed time between two steps is kept and
  shown; its column marks nothing. AM or PM with no allowed hour is disabled.
- **T6.** A disabled time is not taken by any path (a column, typing, "Now", OK, a preset); OK and "Now" are disabled for it.
  `disabledTime` gets the time shown as chosen, `null` before one is chosen.
- **T7.** "Now" fills the present moment; with `needConfirm` it waits for OK. The parts smaller than the
  smallest column are zero, as in a time that is typed (`HH:mm`: no seconds), and it is judged as it would be taken (T6). In
  `TimePicker` the date becomes today. In a range an end that has a date keeps it, and an empty end takes today; where that would
  put the start on a later day than the end, it takes the date of the other end.
- **T8.** `cellRender` draws the content of a number; the option keeps its text as its name.
- **T9.** A column scrolls by wheel and by touch before and after a choice, and a scrolling column does not scroll the page. It stays
  where the user scrolled it when only the disabled numbers change (a limit that follows the clock).
- **T10.** `changeOnScroll`: when a column the user scrolled (wheel, finger, scrollbar, Page Up and Down) comes to rest for
  150ms, the number at its top is chosen, as a press would (`needConfirm` applies), and the column is put on it; a disabled
  number gives way to the nearest one that can be chosen. A held finger or scrollbar chooses nothing until released.
  Scrolling done by the component, and a panel that closes, or a range that asks its other end, while a column moves, choose
  nothing. A column still being
  scrolled when another comes to rest is left alone; a press on a number wins over a scroll that has not come to rest.
- **T11.** A panel opened again, or asked for the other end of a range, starts its columns from the time, not from where the arrows
  left the focus.
- **T12.** A pressed number goes to the top of its column, so the second click of a double click meets another number: it chooses
  nothing.

### Range

- **R1.** Two inputs with a separator; the one that is asked has a line under it. One set of columns shows the time of that end.
- **R2.** Ends are compared by the time of day. With `order`, once an end is done (OK, Enter or leaving): an end kept from before
  that is now on the wrong side is dropped and asked again; two ends chosen since the opening swap their times, and each
  keeps its own day; a disabled end never moves.
  With `order={false}` the end may be before the start (a night shift).
- **R3.** After the first end is done the panel asks for the other and the focus moves to its input. `allowEmpty` lets an end
  stay empty; a disabled end is not asked.
- **R4.** `onchange` once, when the range is complete; `oncalendarchange` at every end chosen.
- **R5.** Leaving the field, also with Tab past an end of the panel, takes what makes a complete range and does not wait for OK; else the value comes back.
  Another tab or window that takes the focus is no leaving: what is typed stays as it is.
- **R6.** A preset gives both ends (a disabled end keeps its value) and is off when its times cannot be chosen, or when a
  disabled end would stand on the wrong side of the other one.
- **R7.** The clear button empties the ends that are not disabled.

## Keyboard and screen readers

| Key | In the input | In a column |
| --- | --- | --- |
| Arrow Down | opens and moves the focus to the first column | the next number |
| Arrow Up | the caret | the number before |
| Arrow Left, Right | the caret | the column beside (mirrored in right-to-left) |
| Home, End | the caret | the first, the last number |
| Enter | opens the panel; takes the typed or waiting time; never sends the form around | chooses the number; on the chosen one, when something waits for OK, confirms |
| Space | types | chooses the number |
| Escape | closes the panel and restores the text | closes, the focus returns to the input |
| Tab | to the next element; the panel closes | through the columns (one stop each) and the footer |

- **A1.** The input is a `combobox` with `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`; the panel is a `dialog` with
  a name; each column is a `listbox` with a name, its numbers `option`s with `aria-selected` and `aria-disabled`.
- **A2.** The clear, OK and "Now" buttons have names from the locale.
- **A3.** Range: the root is a `group`; each input is named; the dialog says which end is asked. A group cannot be required or
  invalid, so `aria-required`, `aria-invalid` and `aria-describedby` (a `Form.Item` gives them) go to both inputs.
- **A4.** Axe: no violations in every state; contrast 4.5:1 with `tokens-accessible.css` and in the dark theme; the chosen and
  disabled numbers stay visible in forced colors.
- **A5.** Right-to-left mirrors the panel and swaps the side arrows.

Orca with Firefox (2026-12-02, `screen-reader/time-picker.spec.ts`) says the field, the name of the dialog, the columns with
their numbers and "not selected", the value of the field after a time is confirmed, and the group of a range with the input of
the end asked. The value of an input is also its description (`PickerInput`, specs/date-picker.md, D10), because Orca does not say
the value of an editable combo box. It does not say that an option is disabled (`aria-disabled`; on a plain listbox it does not
either), and for the Enter that chooses a number it says only the key.

## Language

- **L1.** The locales of DatePicker (`svelte-ant-design/locales/en`, `ru`, `zh-cn`) serve both pickers. `texts` gets an
  **optional** block for the time (placeholder, name of the dialog, the two ends); a locale of a consumer without it still type
  checks and falls back to English.
- **L2.** AM and PM are written as the calendar of the locale writes them, and every time so written is read back (the Russian "1:05
  дня", the Chinese "中午").
- **L3.** A `locale` that is not a language package (`null`, `{}`, no `texts` or no `patterns`) throws a `RangeError` outside production; in production
  the language of the providers above, else English, is used. The same for DatePicker (its D6). Tests: `tests/pickerLocale.test.ts`.

## Public record (checked 2026-12-01) and what it asks of us

| Record | Our item |
| --- | --- |
| React 6.3.5: a column could not be scrolled on touch devices (PR 57468) | T9 |
| React 6.7.1: numbers clipped by the scrollbar (PR 59828) | T2 |
| React 6.7.0: arrows, Enter and Space in the columns, disabled numbers skipped (PR 59778) | the keyboard table |
| React 56986 (open): the panel is not reached with the keyboard | the keyboard table |
| React 48899: a column keeps scrolling after a choice | T9 |
| React 48235: AM and PM not translated | L2 |
| React 48276: `disabledTime` gets the selected time, not the present one as its argument is named | T6 says which time it gets |
| NG-ZORRO 6655: typed AM/PM was case sensitive | F2 |
| NG-ZORRO 7317, 6876: 12 hours without a value, the `h:mm A` pattern | T1 |

## Observation of the public demos (black-box, 2026-12-01, Chromium)

The first demo of each page unless said.

| What | React 6.7.2 | Vue | Angular |
| --- | --- | --- | --- |
| Field | 136x32px | 142x32 | 136x32 |
| Opens | on focus | on a press, Arrow Down, Enter | on a press, Enter |
| Panel | 168 wide, columns 56, numbers 28 high, footer 43 | 168, columns 56 | 168, columns 56x224 |
| 12 hours | a fourth column, 224 wide | — | — |
| Roles | columns are named listboxes | none | none |
| Keyboard from the input | the columns were not reached; Tab leaves | not reached | Tab closes the panel |
| Leaving without OK | the choice is dropped | — | — |
| `changeOnScroll` | a wheel scroll chooses the number at the top | — | — |
| Range | one set of columns for the end asked, only OK | — | — |

## Decisions

- **D1.** The value is a native `Date`; date math stays in the adapter (as `specs/date-picker.md`, D1 and D6).
- **D2.** `TimeRangePicker` is in v1.0 (React and Vue have it: core).
- **D3.** Keyboard and roles as our DatePicker (its D8), further than the three libraries.
- **D4 (the maintainer, 2026-12-01).** `changeOnScroll` is in v1.0, in the two time pickers only; `showTime` of DatePicker
  does not change.
- **D5 (the maintainer, 2026-12-01).** What a picker does with its value, and the logic of two ends, move from
  `DatePicker.svelte` and `DateRangePicker.svelte` into `internal/picker-core` as modules without markup, with no change of
  behaviour, in the first commits of this branch.
- **D6 (the maintainer, 2026-12-01).** Orca: **needed** (a control with a panel).
- **D7 (the maintainer, 2026-12-01).** The scope, the differences from React and the new dependency on `Button`.
- **D8 (the maintainer, 2026-12-02).** What was settled while building, confirmed. F2: a typed time is kept in a range when the
  focus goes to the columns (`DateRangePicker` with `needConfirm` drops it). T10: the rest of 150ms, the nearest allowed number,
  Page Up and Down, a press that wins over a scroll. T11: a panel opened again starts its columns from the time, also in
  `DatePicker`. T2: 4px above the columns. Besides the modules of D5, one part with markup is shared (`RangeInputs`), and of
  the locales only the English data moved.
- **D9 (the maintainer, 2026-12-02), asked for after the build.** OK takes a typed time (F3), also in `DatePicker`; the column
  of AM and PM does not scroll (T2); with nothing chosen a column starts at its first number that can be chosen (T2). All three
  hold for the date pickers that show a time, which share the columns.
- **Reserved for v1.1:** `previewValue`; milliseconds (a column, `millisecondStep`, `disabledMilliseconds`); a mask format;
  `panelRender` and custom footer buttons; `presets` of the single `TimePicker`; a locale provider and a public adapter (shared
  with DatePicker).
- **Not taken:** `valueFormat` (Vue only), `nzBackdrop` (Angular only), the statuses `success` and `validating`.
- **Differences from React, on purpose:** the focus alone does not open the panel (F1); `TimeRangePicker` shows "Now" like our
  `DateRangePicker` with a time (the React demo shows OK only).

## Found while building (fixed here, in what DatePicker shares)

- The AM and PM column of `DatePicker showTime` was named at 01:00 and 13:00: in Russian and Chinese those are the words for
  night and day whatever the hour. It now names the hour shown (L2).
- A typed AM or PM in another letter case than the pattern was thrown away (F2).
- A time column opened again kept its Tab stop where the arrows had left it, not on the chosen number (T11).

## Implementation notes (2026-12-23)

With the three views check of DatePicker the shared part (`internal/picker-core`) changed for the time pickers too, see the notes of
that date in `specs/date-picker.md`: the focus outline of a field with a `status`, a gray disabled end, long texts in the field, whole
steps, the separator in a right-to-left page. An empty `format` (also an empty list) means the default one, without the warning of
T1, and an invalid `Date` in `defaultOpenValue` is none. The three views check of TimePicker itself is still to be done.

## Implementation notes (2026-12-25)

- **The columns at the chosen time on every opening.** Opened a second time, they stood at their beginning: the panel is moved in the
  page on each opening, which takes the scroll position from the columns (`specs/overlay.md`, P6). Test: `e2e/time-picker.spec.ts`
  ("each time the panel opens"), also for a range.
- **Typed before hydration.** A text typed into the field before the scripts ran is taken as one edit, as in Input (`specs/input.md`,
  "Typed before hydration"): while the user is in the field it stays there and the panel opens; when the user has left, a valid text
  becomes the value. Before, it was lost. Tests: `tests/earlyEdit.test.ts`, `docs/e2e/site.spec.ts` ("a page whose scripts are still on the way").

## Implementation notes (2026-12-27)

What was fixed, and the way of finding tests (values in groups, limits, pairs, a table of decisions, changes of state) that
shows each:

- An end dropped by the order came back on the day of the panel (T4), and two ends that swap took each other's day (R2).
  Changes of state: every step with ends on different days that are not today.
- A quick choice emptied the end beside a disabled one (R6). A table of decisions: a disabled end, the order kept or broken.
- The second click of a double click chose another number (T12). Changes of state: the column moves between two clicks.
- Tab past an end of the panel dropped a typed time without OK (F2, R5). A table of decisions: every way out, with and without OK.
- "1:05 дня" and "中午" were not read back (L2). Values in groups: every hour in every language.
- With 12 hours the half of the day was cut, and beside a `Select` the time (F8; specs/space.md, C15). Pairs: the longest text, the
  language, the neighbor.
- `aria-required` of a `Form.Item` stood on the group (A3). Pairs: a range and a required item.
- The Enter that Safari sends after a composition took the text (F2). Values in groups: the kinds of a key press.
- The clear button was 1px nearer to the text than the one of Input, with a press area under 24px (F8). Limits: the smallest area.

What was in doubt and is decided, in the four pickers unless said otherwise (`tests/pickerOwner.test.ts`):

- "Now" in a range took today's date, so a range of another day could end years before it started, and the field did not show
  it (T7). Changes of state: every way to fill an end, with a value of another day. An empty end does not take the date of the
  other one: a night shift that began yesterday ends today.
- "Now" kept the seconds that `HH:mm` does not show: "Now" and then the same minute typed came out as two ends the wrong way
  round (T7). Pairs: the columns shown, the way a time is given.
- A value given while a choice waited was not shown, and OK put the choice on the old date (F6). Changes of state: a new value
  in every state of the panel. Keeping the choice on the new date was tried and not taken: a button of the owner in
  `extraFooter` would seem dead. The price: a value that changes every second leaves no time to choose with OK, and
  an answer to `oncalendarchange` that comes later than the next choice takes that choice back. A typed text is not dropped: a
  value that the owner sets when the panel opens came between the first key and the second.
- Enter that opened the panel, or stood on "99", sent the form (F2). A table of decisions: the states of the field in a form.
- `null` in a prop that is filled later threw an error (F9). Values in groups: not given, `null`, a value.
- OK and Enter took the choice under a text that is not a time, "99" or an empty one (F2, F3). A table of decisions: what is typed
  and what waits.
- In a range the arrows started the second end from the number of the first (T11), and a column still moving chose its number for
  the other end (T10). Changes of state: the other end is asked in every state of a column.
- A limit that changes every second put a scrolled column back each time (T9). Changes of state: a new prop while the user scrolls.

## Implementation notes (2027-01-02)

Inside a `FormItem` a field with no `status` of its own takes the one of the item, and `status=""` refuses it ([form.md](form.md),
Revision S).

## Dependencies

| What | How | State |
| --- | --- | --- |
| `Button` | whole component (OK, Now), as in DatePicker | there; not in the plan of TimePicker, approved (D7) |
| `picker-core` | `internal/picker-core`: the adapter, the time columns, the field, its input, the two inputs of a range, the layout, the panel focus, the value and the range logic, the English texts | there; the value and range logic moved in (D5), then the two inputs of a range (`RangeInputs`) and the English locale |
| `popup` (with `portal` and `anim`) | `internal/popup` | there |
| `overlay` | `internal/overlay`, used by the panel keys of `picker-core` | there |
| Compact | `internal/compact` | there |
| Icons | `internal/icons` (the clock, the range arrow) | there |
| helpers | `options`, `semantic` | there |
| The locales | the English data stand in `internal/picker-core` and `DatePicker/locales/en` re-exports them; `ru` and `zh-cn` stay where they are; the package entry `./locales/*` does not change | done |
| `dayjs` | through the adapter only | there |

`overflow`, which the plan lists, is not needed: TimePicker has no tags. TimePicker and DatePicker do not render each other.
- **`internal/status`** (2027-01-02): the status of a `FormItem` around it, for a field with none of its own ([form.md](form.md), Revision S).
- **`internal/config`** (2026-12-18, with ConfigProvider): `size`, `disabled` and `variant` default to the `componentSize`, `componentDisabled` and `variant` of the providers above (a ConfigProvider, a Form), after a compact block (`specs/config-provider.md`, C1, C7, C8).

## Order of the work

1. The shared logic and the locale data into `picker-core` (D5).
2. `TimePicker`: the field, the columns (F, T, keyboard, L).
3. `TimeRangePicker` (R).

Tests, the page of the site and the Orca test grow with each step.

## Страница на сайте

Examples: basic, bound value, sizes and variants, status and disabled, hour and minute, steps, disabled times, 12 hours,
`needConfirm`, change on scroll, custom cells and footer, prefix and suffix, locale, compact, semantic; range: basic,
options (`order`, `allowEmpty`, disabled end), presets.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/TimePickerA11y.test.ts`, `e2e/time-picker.spec.ts` (combobox with a dialog and listboxes, APG) |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | test | `e2e/time-picker-ime.chromium.spec.ts` (Enter while composing takes nothing), `tests/TimePicker.test.ts` and `tests/TimeRangePicker.test.ts` (the Enter of Safari) |
| Touch | test | `e2e/time-picker.spec.ts` (taps and column scrolling); a real phone is a manual check |
| Browsers | test | `e2e/time-picker.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor` |
| Screen reader | test | `screen-reader/time-picker.spec.ts` (Orca); NVDA, JAWS, VoiceOver and a phone are not checked |
