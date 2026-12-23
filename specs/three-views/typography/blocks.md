# Three views: Typography

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Article | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `html` | Ready HTML | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `title` | Titles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `text` | Text styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `link` | Links | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `copyable` | Copy | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `editable` | Edit | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `ellipsis` | Ellipsis | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `expandable` | Expand and collapse | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `controlled` | Controlled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `suffix` | Suffix | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `actions` | Action bar | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `shimmer` | Shimmer | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Styling the parts | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, most of all 320 and 390 px): a long `symbol` of a cut text did not wrap and made the page wider. It wraps now. Test: `e2e/labels.spec.ts`
  ("symbol: a long text stays in its place"); red before the fix. Also tried: an empty symbol, a picture, rows of 0, -5 and 1000000, a word of 90 letters.
- **Left as it is** (outside the examples): a sentence written into an `icon` snippet is not cut: the place is for a drawing. The edit field stands 12 px to the side of the text, so that the text does not move.

<!-- three-views stamp: date=2026-12-23 component=56b33c384eca sections=dac7b05845b0 basic=85853d517291 html=f1099b4106c9 title=97649ee48f94 text=354e22925431 link=1ee8d931dc64 copyable=f7673145cd43 editable=0ded160315b3 ellipsis=250bd09a1fb6 expandable=b14d7056dbe7 controlled=3ae2d1b1bfa1 suffix=f217007b3b6f actions=e2bb7b96aeb9 shimmer=364803da05a7 semantic=623e68ad49a7 #api=dac7b05845b0 #parts=dac7b05845b0 #tokens=dac7b05845b0 -->
