# Three views: TimePicker

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `format` | Format | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `twelve-hours` | 12 hours | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `steps` | Steps | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled-times` | Times that cannot be chosen | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `confirm` | OK and Now | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `change-on-scroll` | Change on scroll | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `range` | Range | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `range-ends` | The ends of a range | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `range-presets` | Quick choices of a range | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `field-states` | Disabled, read-only, clear | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `sizes` | Sizes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `variants` | Variants | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `status` | Status | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `icons` | Icons | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `cells` | Own numbers and a footer | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `panel` | The panel | every control pressed by the mouse, a finger and the keys, twice in a row too | B1 | B1 | B1 | B1 | B1 | B1 |
| `locale` | Language | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `events` | Callbacks | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `compact` | In a compact block | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | B4 | B4 | B4 | B4 | B4 | B4 |

## Found

- **B1** (`panel`, every width): the example said "Opened by the field 1 times". Test: `docs/e2e/site.spec.ts` ("the TimePicker panel example counts in
  words that fit the number"); red before the fix. Also tried: steps of 0, -5, 1000000 and 1.5, a wrong date, an empty format, forty presets.
- **B2** (outside the examples, every width): a sentence drawn by `cellRender` lay over the rows under it. It stays in one line and is cut now. Test:
  `e2e/labels.spec.ts` ("TimePicker: a long content of cellRender keeps to its row"); red before the fix. Also tried: a picture of 100 px and an empty one in a cell.
- **B3** (`range-ends` and `locale`, every width): the placeholders "Closes (optional)" and "Время окончания" ended with an ellipsis. The first is
  shorter now, the range in Russian shows times. Test: `docs/e2e/site.spec.ts` ("the texts of the range examples"); red before the fix. Also tried:
  every field of the page at twelve widths from 320 to 1440. In `compact` at 320 "Select time" lacks 6 px: known, left.
- **B4** (`#tokens`, every width): the shadow in the table of tokens stood in one long line, so the descriptions were squeezed into a column
  of 106 px and the table went 344 px past its place at 1440. The shadow takes several lines now. Test: `docs/e2e/site.spec.ts` ("token tables
  of the pickers", at 768 and 1440, red before the fix).
  Also tried: 320, 390 and 1024 in both themes; on a phone the table still scrolls sideways, as the other tables do.
- **Left as it is** (outside the examples): a sentence written as a snippet into `prefix`, `suffix`, `separator` or `clearIcon` is not cut; the same sentence as a text is.

<!-- three-views stamp: date=2026-12-31 component=fa07aa02a827 sections=323a1684d251 basic=6103d83a60fe format=b7e14138d6cf twelve-hours=cff90b3bbc89 steps=0af21440863b disabled-times=4df79873bb16 confirm=0a3e6a85507e change-on-scroll=0320c255ef8b range=a764725ea00d range-ends=99c25b828163 range-presets=03b72c188566 field-states=5c2fbad2cd93 sizes=1a6e11cb4b0f variants=04bf8997f396 status=3946b330b93e icons=db9de2176d6b cells=121a62666a48 panel=a741ebbf8b0c locale=cccf39bff884 events=63a220292f7e compact=b91f754df579 semantic=9e429d7a30b3 #api=323a1684d251 #methods=323a1684d251 #tokens=323a1684d251 -->
