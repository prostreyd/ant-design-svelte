# Three views: DatePicker

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every panel opened by a press and closed by Escape, the first by the arrow keys; a date picked and typed, the years and the decades opened | ok | ok | ok | ok | ok | ok |
| `pickers` | Week, month, quarter, year | every panel opened by a press and closed by Escape, the first by the arrow keys; one picked in each | ok | ok | ok | ok | ok | ok |
| `format` | Format | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | B14 | B14 | B14 | B14 |
| `time` | Date and time | every panel opened by a press and closed by Escape, the first by the arrow keys; a day, an hour, OK | ok | ok | ok | ok | ok | ok |
| `disabled-dates` | Dates that cannot be chosen | every panel opened by a press and closed by Escape, the first by the arrow keys; a disabled day pressed twice | ok | ok | ok | ok | ok | ok |
| `confirm` | Confirm with OK | every panel opened by a press and closed by Escape, the first by the arrow keys; a day and OK | ok | ok | ok | ok | ok | ok |
| `presets` | Quick choices | every panel opened by a press and closed by Escape, the first by the arrow keys; a quick choice pressed | ok | ok | ok | ok | ok | ok |
| `multiple` | Several dates | every panel opened by a press and closed by Escape, the first by the arrow keys; six dates added, tags removed by the cross and by Backspace, the switch | ok | ok | ok | ok | ok | ok |
| `range` | Range | every panel opened by a press and closed by Escape, the first by the arrow keys; both ends picked, the panel opened again | ok | ok | ok | ok | ok | ok |
| `range-pickers` | Ranges of months, with time, with presets | every panel opened by a press and closed by Escape, the first by the arrow keys; both ends with a time confirmed | B18 | ok | B19 | B18, B19 | ok | ok |
| `range-ends` | The ends of a range | every panel opened by a press and closed by Escape, the first by the arrow keys; the start of a short trip picked | B2, B17 | B2, B17 | B2, B17 | B2, B17, B20 | B2, B17 | B2, B17 |
| `field-states` | Disabled, read-only, clear | every panel opened by a press and closed by Escape, the first by the arrow keys; the own cross pressed | ok | ok | ok | ok | ok | ok |
| `sizes` | Sizes | every panel opened by a press and closed by Escape, the first by the arrow keys | B15 | B15 | ok | ok | ok | ok |
| `variants` | Variants | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | ok | ok | ok |
| `status` | Status | every panel opened by a press and closed by Escape, the first by the arrow keys; each field focused by the keyboard | B3 | B3 | B3 | B3 | B3 | B3 |
| `icons` | Icons | every panel opened by a press and closed by Escape, the first by the arrow keys; the own icon and the four own arrows pressed | ok | ok | ok | ok | ok | ok |
| `cells` | Own cells | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | ok | ok | ok |
| `panel` | The panel | every panel opened by a press and closed by Escape, the first by the arrow keys; the button of the page, the next month | B16 | B16 | B16 | B16 | B16 | B16 |
| `locale` | Language | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | B20 | ok | ok |
| `events` | Callbacks | every panel opened by a press and closed by Escape, the first by the arrow keys; a date picked, cleared, the field left | ok | ok | ok | ok | ok | ok |
| `compact` | In a compact block | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every panel opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | B21 | B21 | B21 | B21 | B21 | B21 |

## Found

- **B1** (outside the examples, every width): an invalid `Date` in `pickerValue` or in a range preset raised an error of the page; in a preset or in
  `showTime.defaultOpenValue` it became the value. It is none now, and such a choice is off. Test: `tests/DatePicker.test.ts` ("pickerValue: an invalid
  date is none: the panel shows the month of today and moves", "presets: a choice with an invalid date is off"), `tests/DatePickerTime.test.ts`
  ("defaultOpenValue: an invalid date is none"), `tests/DateRangePicker.test.ts` ("presets: a choice with an invalid end is off"); red before the fix.
  Also tried: invalid dates in `value`, `minDate` and `maxDate`, which were ignored already.
- **B2** (every width): the disabled end of a range looked like the other one. It is gray now, also in `TimeRangePicker`. Test: `e2e/date-picker.spec.ts`
  ("F8: a disabled end of a range is gray and the other is not", red before the fix).
  Also tried: both ends disabled, and one turned on while the panel is open.
- **B3** (every width): the keyboard focus on a field with a `status` was hardly seen: the border keeps the color of the status. The
  field now draws the focus outline. Test: `e2e/date-picker.spec.ts` ("F8: a focused field with a status draws the focus outline", red before the fix).
  Also tried: the four variants, a range and a time field.
- **B4** (outside the examples, every width): a long text in `prefix`, `suffix`, `separator` or `allowClear.clearIcon` went past the field and widened the page; no
  room was left for the date. It ends with an ellipsis now. Test: `e2e/date-picker.spec.ts` ("F8: a long text beside the date is cut: every part stays
  inside and the date keeps room", "F8: a short text beside the date stays whole"; red before the fix, the second for want of
  the element that cuts the text).
  Also tried: an empty text, one of spaces, one word of 80 letters, a right-to-left one; in a range and with tags.
- **B5** (outside the examples, every width): one long tag was followed by an empty row (60 px instead of 32). Test: `e2e/date-picker.spec.ts` ("M1: a tag as wide as the field takes one
  row until something is typed", red before the fix).
  Also tried: two tags that nearly fill the row, sixty tags.
- **B6** (outside the examples, every width): a long own tag (`tagRender`) went up to 749 px past the field. It is cut at its end now. Test: `e2e/date-picker.spec.ts` ("M2: a long own tag
  is cut at the end of the field", red before the fix).
  Also tried: an empty own tag; the example with short ones keeps its look.
- **B7** (outside the examples, every width): forty quick choices made the panel 1216 px high, and on a phone a long one went past the panel. The list scrolls and a
  long one takes more lines. Test: `e2e/date-picker.spec.ts` ("P8: many quick choices scroll beside the panel, which stays as high as its calendar", "P8: on a
  phone the quick choices scroll above the calendar and a long one keeps to the panel"; red before the fix).
  Also tried: an empty label, one word of 80 letters, beside a range.
- **B8** (outside the examples, every width): a long content of `cellRender` lay on the next days. It is cut at the sides of its cell now. Test: `e2e/date-picker.spec.ts` ("P9: an own
  content wider than a cell is cut in the cell", red before the fix).
  Also tried: an empty content and emoji.
- **B9** (outside the examples, every width): other long texts went out of the panel: a word in `extraFooter`, "Now" and OK, names of months and days, a text in
  place of an arrow, the time over the columns. Test: `e2e/date-picker.spec.ts` ("P9: long texts keep to the panel", five kinds at 320 and 1000 px; red
  before the fix).
  Also tried: a long pattern of the month; a text of several sentences, which wrapped already.
- **B10** (outside the examples, every width): another `picker` while the panel is open left the old panel (years in place of days). Test: `tests/DatePicker.test.ts` ("picker: another kind
  shows its panel at once, also while the panel is open", red before the fix).
  Also tried: `mode`, `showTime`, `showWeek` and `locale` changed in the same way, which were right.
- **B11** (outside the examples, every width): `minuteStep: 1.5` offered the minutes "1.5" and "4.5". Test: `tests/DatePickerTime.test.ts` ("a step with a fraction drops it, and one that is no
  number is 1", red before the fix).
  Also tried: 0, -5 and 1000 for the three steps.
- **B12** (outside the examples, every width): an empty `format` wrote `2026-06-03T00:00:00+06:00`, and an empty format of the time left no columns. Test: `tests/DatePicker.test.ts` ("format:
  an empty pattern or list means the default"), `tests/DatePickerTime.test.ts` ("format: a pattern that names no time gives the default columns and text"),
  `tests/DateRangePicker.test.ts` ("format: an empty pattern means the default"); red before the fix.
  Also tried: a pattern of spaces, a long one, a right-to-left one, emoji.
- **B13** (outside the examples, 1440): beside an `Input` in a `SpaceCompact` the date was cut by 5 px. Test: `e2e/date-picker.spec.ts` ("Space C15: beside an
  Input the whole date can be read", red before the fix).
  Also tried: a range, a time and the large size; a Select and a button beside it keep their room (`e2e/narrow.spec.ts`).
- **B14** (768 and wider): the long date of `format` was cut. The field is wider now. No test: the width of an example (held by the
  scenario `format-read`).
  Also tried: 320 and 390, where it was whole.
- **B15** (320, 390): the text of `sizes` gave the heights 40, 32 and 24 px, but a screen narrower than 400 px has 36, 28 and 24. No
  test: a sentence of the page (the heights are held by the scenario `sizes-height`).
  Also tried: the three languages of the page.
- **B16** (every width): `panel` said "Opened 1 times". No test: a word of an example (held by the scenario `panel-button`).
  Also tried: no opening and a second one.
- **B17** (outside the examples and in `range-ends`, every width, right to left): a text as `separator` was mirrored with the arrow, so its
  letters stood backwards. Only the arrow is mirrored now. Test: `e2e/date-picker.spec.ts` ("right to left: the arrow between the ends
  points back, a text between them is not mirrored", red before the fix).
  Also tried: a long text and the arrow, in a range of dates and of times.
- **B18** (`range-pickers`, 320 and 1024): the title of the example took two lines and lay over the first line of the description. The
  description goes down with the title now. Test: `docs/e2e/site.spec.ts` ("components/date-picker/: a title of two lines does not cover the
  description", red before the fix).
  Also tried: the titles of every component page in three languages at the six widths; fifteen take two lines, none covers a description.
- **B19** (`range-pickers`, 768 and 1024): the two dates with a time were cut, by a part of a pixel and by 18 px. The example writes them
  shorter now ("10 Dec 10:00"). No test: the text of an example (held by the scenario `range-time`, red before the fix at both widths).
  Also tried: 320, 390, 1100 and 1440, where they were whole; the dates of `format`, `time` and `range`, by the exact width of the text.
- **B20** (`range-ends` and `locale`, 1024): the placeholders "Ends (optional)" and "Дата окончания" were cut by 2 and 10 px. The first is
  shorter now, the range in Russian shows dates. Test: `docs/e2e/site.spec.ts` ("the texts of the range examples", red before the fix).
  Also tried: every field of the page at twelve widths from 320 to 1440. In `compact` at 320 "Select date" lacks 0.6 px: known, left.
- **B21** (`#tokens`, every width): the shadow in the table of tokens stood in one long line, so the descriptions were squeezed into a column
  of 106 px and the table went 344 px past its place at 1440. The shadow takes several lines now. Test: `docs/e2e/site.spec.ts` ("token tables
  of the pickers", at 768 and 1440, red before the fix).
  Also tried: 320, 390 and 1024 in both themes; on a phone the table still scrolls sideways, as the other tables do.
- **Left as it is** (320, 390): a panel with a time is 510 to 560 px high; where there is less room above and under the field the page
  scrolls to the rest of it. A range with seconds does not fit a field; a format without seconds does (specs/date-picker.md).

<!-- three-views stamp: date=2026-12-31 component=0b1703c589c5 sections=195d2403727b basic=fbabd8824005 pickers=2ae4acf23444 format=a573e293f79b time=8becef51975c disabled-dates=d1f9dbf15175 confirm=6b192db7c78d presets=72e8e0fd7861 multiple=e3f86d61736e range=a89a6e25d3d9 range-pickers=5d6235fe763f range-ends=54c7385b0e03 field-states=1b00fca55e15 sizes=5e5f5f502eb7 variants=23a0407d998b status=3369c3a859af icons=49f12d8789c9 cells=c9cb4e1b38a8 panel=f7cd1859db3c locale=812a65b17662 events=1b54c32f7c51 compact=ed2ca1e5996e semantic=3b4ab6cbcd3d #api=195d2403727b #methods=195d2403727b #tokens=195d2403727b -->
