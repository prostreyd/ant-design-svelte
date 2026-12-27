# Three views: Space

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `vertical` | Vertical | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `size` | Size | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `align` | Align | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `separator` | Separator | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `wrap` | Wrap | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `compact` | Compact | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `compact-size` | Compact sizes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `compact-vertical` | Compact, vertical | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `addon` | Addon | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `nested` | Nested and wrapped | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | B3 | B3 | B3 | B3 | B3 | B3 |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, most of all 320 and 390 px): a vertical or wrapping Space with a long button was wider than its place, so the button was not cut.
  Test: `e2e/labels.spec.ts` ("space-vertical: a long text stays in its place", "space-wrap: a long text stays in its place"); red before the fix. Also tried: the compact block, vertical too.
- **B2** (outside the examples, every width): a compact block with a padding of its own and the full width went past its place by the padding. Test: `e2e/labels.spec.ts`
  ("compact: a long text stays in its place"); red before the fix. Also tried: twenty children, gaps of 0, -5 and 1000000 px, an empty separator.
- **B3** (`#api`, every width): the controls named for `children` of SpaceCompact missed `DatePicker`, `DateRangePicker`, `TimePicker` and
  `TimeRangePicker`, which join the block. Test: `tests/docs/space-page.test.ts` ("the children of SpaceCompact name every control that joins the
  block, in three languages"); red before the fix. Also tried: every component of the library that reads the block, in the three languages.
- **Left as it is** (outside the examples): a horizontal Space that does not wrap keeps the widths of its children, and a long text in a SpaceAddon is not cut and takes the room of the field.

<!-- three-views stamp: date=2026-12-27 component=57cb08ba809d sections=cb5225030e1d basic=440dbf9406f9 vertical=825a21075d42 size=f31d81fc8ebb align=03dc4f66de68 separator=36234aaa47e7 wrap=647e644e1b31 compact=195e7f61f4d2 compact-size=2da46deb87ad compact-vertical=446f960851f7 addon=f026203c4620 nested=b43e5653da94 semantic=daf480dffc35 #api=cb5225030e1d #tokens=cb5225030e1d -->
