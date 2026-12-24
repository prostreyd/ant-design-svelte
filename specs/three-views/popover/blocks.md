# Three views: Popover

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `trigger` | Three ways to trigger | each trigger the way it says: hover, focus, a press, the right button | ok | ok | ok | ok | ok | ok |
| `placement` | Placement | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `arrow` | Arrow | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `control` | Controlling the close | closed by the button of the card and by a press outside | ok | ok | ok | ok | ok | ok |
| `hover-click` | Hover with click popover | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `content` | Content | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `keyboard` | Keyboard and focus | opened by Enter, a name typed, saved by Tab and Enter | ok | ok | ok | ok | ok | ok |
| `color` | Color | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `behavior` | Behavior | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `semantic` | Parts: classNames and styles | every button pressed, by the mouse, a finger, Enter and Tab; closed by Escape and by a press outside | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): with `color="currentColor"` the text had the color of the card and could not be seen, with `transparent` it was drawn
  on the page. Both leave the default card now, as in Badge; Tooltip had the same fault and takes the same fix. Test: `tests/Popover.test.ts` ("leaves the
  default card, as no text could be read on it") and `tests/Tooltip.test.ts` ("leaves the default box, as no text could be read on it"); red before the fix.
  Also tried: a word that is no color, an empty text, a color changed while the card is open.
- **B-room** (outside the examples): a card with a long text and no room on either side went off the screen from 400 px, and covered its button below. It takes another side now. Test: `e2e/room.spec.ts`.
- **B2** (outside the examples, every width): a field with `autofocus` in a card opened by hover took the focus from the page, in WebKit even from a field the user was typing in.
  Only a press moves the focus now. Test: `e2e/popover.spec.ts` ("autofocus in the card (Q5)", three tests); the ones with hover are red before the fix.
  Also tried: a card opened by the focus and by the parent, a press, a field focused by the application itself.

<!-- three-views stamp: date=2026-12-24 component=e009fc6e979a sections=80234209b7eb basic=e97bd8d57e2a trigger=cb506e5ea2e4 placement=aa0e0ec2736c arrow=fff942d65d2b control=599235054f3f hover-click=d9a00b05a0bc content=bbe8219e80e6 keyboard=267a4b977b68 color=5ff0fb32158a behavior=af4b466b4fc2 semantic=6fad9b3e15de #api=80234209b7eb #tokens=80234209b7eb -->
