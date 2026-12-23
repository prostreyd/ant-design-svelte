# Three views: Tooltip

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `placement` | Placement | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `arrow` | Arrow | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `trigger` | Triggers | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `delay` | Delays | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `control` | Control by the parent | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `color` | Colors | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `content` | Content | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled` | No tip and disabled triggers | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `behavior` | Overflow, layer and container | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `components` | Around other components | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): `arrow={null}` stopped the page with an error. It is drawn like the default now. Test: `tests/Popup.test.ts`
  ("`null` as the arrow is drawn like the default one"); red before the fix. Also tried: every kind of text as `title`, eight colors, a button that grows while the tip is open.
- **Left as it is** (`behavior`, 320 and 390 px): the tip with `autoAdjustOverflow` switched off runs off the screen, which is what the example shows.
- **Left as it is** (outside the examples): a long tip beside a button with no room on either side (`left`, `right`), or aligned away from the room (`bottomRight` at the
  left edge), goes off the screen. Keeping it there would lay it over its button, as Popover does below 400 px; for a tip on a touch screen that is a decision of its own.

<!-- three-views stamp: date=2026-12-23 component=c3cd00be8cba sections=32dc14b91722 basic=b016a173208d placement=c37ed450b365 arrow=ede6f955fb72 trigger=0cc25f89a4b0 delay=93fbc7a70519 control=2ed004dc63ad color=e48cf69762ac content=26b9b50718a2 disabled=3ac73bdf1762 behavior=9962ddf5cd26 semantic=f95d2d6b3a2b components=4d80417da451 #api=32dc14b91722 #tokens=32dc14b91722 -->
