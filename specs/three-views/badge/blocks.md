# Three views: Badge

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | nothing to press | ok | ok | ok | ok | ok | ok |
| `standalone` | Standalone | the switch, off and on | ok | ok | ok | ok | ok | ok |
| `overflow` | Overflow count | nothing to press | ok | ok | ok | ok | ok | ok |
| `dot` | Dot | nothing to press | ok | ok | ok | ok | ok | ok |
| `dynamic` | Dynamic | Less, More, Random and the switch; keys; fifteen quick presses | ok | ok | ok | ok | ok | ok |
| `link` | Links and buttons | both links by Tab, Read all by click and by Space | ok | ok | ok | ok | ok | ok |
| `offset` | Offset | nothing to press | B1 | B1 | ok | ok | ok | ok |
| `size` | Size | nothing to press | ok | ok | ok | ok | ok | ok |
| `status` | Status | nothing to press | ok | ok | ok | ok | ok | ok |
| `colorful` | Colors | nothing to press | B2 | B2 | B2 | B2 | B2 | B2 |
| `ribbon` | Ribbon | nothing to press | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | nothing to press | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

Every fault below is fixed, and the check was repeated on the fixed page. Two faults of the examples and
eight of the component:

- **B1** (320, 390): the mark of the RTL example stood half outside the box of the example and was cut.
  Test: `docs/e2e/site.spec.ts` ("no mark and no ribbon is cut by the side of its example").
  Also tried: every other mark and ribbon of the page, by the same test, at 320, 390 and 1440 px.
- **B2** (all widths): the presets with a text stood in one column, however wide the example.
  Test: `docs/e2e/site.spec.ts` ("the presets with a text stand in several columns").
  Also tried: the other lists of the page (the statuses, the numbers).
- **B3** (all widths, RTL): the digits of a number stood in the wrong order, 52 for 25.
  Test: `e2e/badge.spec.ts` ("in RTL the digits keep their order").
  Also tried: `99+`, a word in Arabic, emoji of several parts, the ribbon.
- **B4** (all widths): a `count` of spaces only drew an empty red circle.
  Test: `tests/Badge.test.ts` ("only spaces are nothing too").
  Also tried: empty strings and spaces in `text` and `title`, a ribbon with no text.
- **B5** (all widths): `color="currentColor"` drew the digits in the color of their own fill.
  Test: `tests/Badge.test.ts` ("an unknown one the default look").
  Also tried: an unknown color, an empty one, `transparent`, a variable, a color with alpha, on the mark and the ribbon.
- **B6** (all widths): a word with a mark stood about 1 px off the baseline of its line.
  Test: `e2e/badge.spec.ts` ("a word that carries a mark stays on the baseline of its line").
  Also tried: a number and a status that stand alone in a line.
- **B7** (all widths, forced colors): the plate that the system paints behind a text covered the border of the small mark.
  Test: `e2e/forced-colors.spec.ts` ("the number and the ribbon have a border in the text color").
  Also tried: the medium mark, the ribbon, the dots.
- **B8** (all widths): a `text` of spaces only drew an empty ribbon. Found after 0.29.0, when the scenarios of values were
  run again, in forced colors too.
  Test: `tests/Badge.test.ts` ("draws no ribbon either").
  Also tried: an empty `text`, tabs and line breaks, the `text` of a status (its dot stays, as meant).
- **B9** (all widths): `color="transparent"` drew white text with no fill under it, not seen on a light page.
  Test: `tests/Badge.test.ts` ("an unknown one the default look").
  Also tried: the mark and the ribbon, both themes, forced colors.
- **B10** (all widths): with a `title` of spaces only a screen reader got the spaces in place of the number.
  Test: `tests/Badge.test.ts` ("removes the tooltip, and the number is still read").
  Also tried: an empty title, tabs and line breaks, a dot; the `count` and the two `text` (B4, B8).

- **Rechecked 2026-12-19** after the ConfigProvider branch (the component reads the settings of a provider; with no
  provider it draws what it drew): the pictures of every block in the ten views are identical, pixel for pixel, to
  those of `origin/main`, and every scenario of cases.md ran again on the new code.

<!-- three-views stamp: date=2026-12-23 component=304078befab5 sections=f3acd43412f6 basic=d1acf236778d standalone=d5fdaedff521 overflow=2b1265722d64 dot=2f85ebe46fe6 dynamic=bee668f0d833 link=4f9859c4aa66 offset=27eccacc9b2c size=ef8ec7f21597 status=8cec4a0175e5 colorful=6362cdd256f0 ribbon=658650d6b983 semantic=c2a6d14c471d #api=f3acd43412f6 #parts=f3acd43412f6 #tokens=f3acd43412f6 -->
