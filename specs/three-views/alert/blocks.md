# Three views: Alert

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `types` | Types | nothing to press | ok | ok | ok | ok | ok | ok |
| `description` | With a description | the link | B3 | B3 | B3 | B3 | B3 | B3 |
| `icon` | Your own icon | nothing to press | ok | ok | ok | ok | ok | ok |
| `closable` | Closing | both crosses, the checkbox, Show the notice again | ok | ok | ok | ok | ok | ok |
| `close-button` | The close button | Got it, the check mark; the disabled cross | ok | ok | ok | ok | ok | ok |
| `action` | Actions | Undo | ok | ok | ok | ok | ok | ok |
| `banner` | Banner | the cross | ok | ok | ok | ok | ok | ok |
| `variant` | No border | nothing to press | ok | ok | ok | ok | ok | ok |
| `speech` | For a screen reader | nothing to press | ok | ok | ok | ok | ok | ok |
| `global` | Global settings | the cross | ok | ok | ok | ok | ok | ok |
| `error-boundary` | When content fails | Break the report, Load again, Lose the list | B4, B5 | B4, B5 | B4, B5 | B4, B5 | B4, B5 | B4, B5 |
| `semantic` | Classes and styles | nothing to press | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#closable-object` | The closable object |  | ok | ok | ok | ok | ok | ok |
| `#boundary` | AlertErrorBoundary |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

B1 and B2 were found by the scenarios, not in an example at rest, so no cell names them.

- **B1** (320 and 1440, scenario `p-icon-long`): a long text in `icon` left the alert and pushed the title out of it, and a
  long word in `icon`, `action` or `closable.closeIcon` ran out of its part. A part now takes at most half of the width
  and its text wraps or breaks. Test: `e2e/alert.spec.ts` ("A3, A6, A9: a long text in the part …", red before the fix).
  Also tried: title and description (they wrapped already), numbers of 15 digits, both texts of the boundary.
- **B2** (320 and 1440, scenarios `p-icon-long` and `p-closeIcon-long`): beside a text of several lines in `icon` or
  `closeIcon` the title stood in the middle of the box, not at the first line (Q4). Found by eye on the sheets. Test:
  `e2e/alert.spec.ts`, the same one, which now compares the first lines (red before the fix).
  Also tried: a text in `action`, a one-line text in each part, right to left.

- **B3** (every width): the link inside the description of the second alert differed from the text around it by its color
  only. It is underlined now. Found by the site test after the shots. Test: `docs/e2e/site.spec.ts` ("/components/alert/
  has no console errors, no accessibility violations and no overflow", red before the fix).
  Also tried: the other examples of the page (no other link).
- **B4** (every width): the example of the boundary and the table of its properties were two regions with one name. The
  example is now "When content fails". Test: `docs/e2e/site.spec.ts`, the same one (red before the fix).
  Also tried: the names of the other examples and sections of the page, in three languages.
- **B5** (every width, seen only outside production, so not in the pictures of the built site): the stack in
  `AlertErrorBoundary` took the background and the padding that the page gives to its `<pre>`, its long lines wrapped into
  two to four each, and its first line repeated the title. Found by the maintainer beside React's demo. Now it is no
  `<pre>`, a call takes one line, the box scrolls after 12 of them, and the alert has an icon. Test: `e2e/alert.spec.ts`
  ("AlertErrorBoundary: the stack") and `tests/Alert.test.ts` (E3, E6), red before the fix. Looked at in the development
  mode of the site at the six widths, in both themes on the phone and the desktop.
  Also tried: a flex row, right to left, 40 calls, the stacks of Firefox and Safari, an own title.

<!-- three-views stamp: date=2026-12-23 component=cfb697cd4a2a sections=0b904e17bde0 types=7dc6857e5d33 description=e23473ce630e icon=6d8847af18fa closable=1b8344434407 close-button=117a6df8faf4 action=5d976d95e203 banner=3060c5b7f9e2 variant=0084290508f6 speech=19158660c15a global=b5d619ac2091 error-boundary=c924269319e7 semantic=39c6550dace5 #api=0b904e17bde0 #closable-object=0b904e17bde0 #boundary=0b904e17bde0 #parts=0b904e17bde0 #tokens=0b904e17bde0 -->
