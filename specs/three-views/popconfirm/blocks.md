# Three views: Popconfirm

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `buttons` | Buttons | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `placement` | Placement | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `conditional` | Conditional question | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `icon` | Icon | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `promise` | Waiting for the answer | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `popover` | The card is a Popover | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `control` | Open from the parent | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `behavior` | Behavior | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Parts: classNames and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): `arrow={null}` stopped the page with an error. It is drawn like the default now. Test: `tests/Popup.test.ts`
  ("`null` as the arrow is drawn like the default one"); red before the fix. Also tried: every kind of text in the title, the description and both buttons, Escape while a promise is pending.

<!-- three-views stamp: date=2026-12-24 component=f4a008066889 sections=df784a182f76 basic=b0413f77d5f2 buttons=bfc9e63d029c placement=882231d69af3 conditional=b8b17eeaac50 icon=a64bd81d54b8 promise=fd589d1037dd popover=86435dcd2b36 control=b76025ab978d behavior=3b95ef0ae14a semantic=151619091c38 #api=df784a182f76 #tokens=df784a182f76 -->
