# Three views: Tabs

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every tab; keys | B1 | B1 | B1 | B1 | B1 | B1 |
| `items` | From a list | every tab, the disabled one too; keys | ok | ok | ok | ok | ok | ok |
| `icon` | Icon | every tab; keys | B1 | B1 | B1 | B1 | B1 | B1 |
| `size` | Size | every tab; keys | ok | ok | ok | ok | ok | ok |
| `card` | Cards | every tab, the pointer over one; keys | ok | ok | ok | ok | ok | ok |
| `editable` | Add and close | "+", crosses, Delete; twenty new tabs | B1 | B1 | B1 | B1 | B1 | B1 |
| `many` | Many tabs | every tab; "…" twice, a scroll under its list, a choice; a swipe and a drag across | B1, B8 | B1, B8 | B1, B8 | B1, B8 | B1 | B1 |
| `more` | Own list of hidden tabs | "…", the search, a choice, Escape | B1 | B1 | B1 | B1 | B1 | B1 |
| `placement` | Placement | every side in both types; keys | ok | ok | ok | ok | ok | ok |
| `centered` | Centered | both tabs; keys | B1 | B1 | B1 | B1 | B1 | B1 |
| `indicator` | Strip | every align; both tabs | ok | ok | ok | ok | ok | ok |
| `extra` | Extra content | every tab; keys | ok | ok | ok | ok | ok | ok |
| `bar` | Own bar | every tab; keys; the focus on the panel; the box scrolled with a wheel and a finger, then a tap | B11, B12 | B11, B12 | B11, B12 | B11, B12 | B11, B12 | B11, B12 |
| `panels` | Panels | every tab; keys | ok | ok | ok | ok | ok | ok |
| `guard` | Refuse a change | the refused tab, the switch, the tab again; fifteen quick presses | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | both tabs; keys | B1 | B1 | B1 | B1 | B1 | B1 |
| `icons` | Own icons | the switch, every tab; keys | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

Every fault below is fixed, and the whole check was repeated on the fixed code. B1 to B5 were found in the
first check, the rest in a second one in three engines, with the movement on, real touches, a Modal and layouts of a page;
the scenarios that missed them were made stronger.

- **B1** (all widths): in a flex row the component was as wide as its tabs: a short gray line, and `centered` centered nothing.
  Test: `e2e/tabs.spec.ts` ("the bar fills its container in a flex row, and leaves room for a neighbor").
  Also tried: beside a button in a row, in a card that hides its overflow, nested in a panel.
- **B2** (all widths): a long text in `tabBarExtraContent` went past the bar and left no room for the tabs.
  Test: `e2e/tabs.spec.ts` ("long extra content stays in the bar and leaves room for the tabs").
  Also tried: both ends at once; `addIcon` and `removeIcon` (B5).
- **B3** (all widths): `animated={null}` broke the component.
  Test: `tests/Tabs.test.ts` ("null for an object prop is the default").
  Also tried: `indicator`, `more`, `locale` and `tabBarExtraContent` as null.
- **B4** (all widths): a very large `indicator.size` let the bar scroll far past the last tab.
  Test: `e2e/tabs.spec.ts` ("a strip longer than its tab is cut to the tab").
  Also tried: 0 and a negative size.
- **B5** (320): a long text as `addIcon` went past the screen, as `removeIcon` it lay over the label.
  Test: `e2e/tabs.spec.ts` ("a long text as an icon is cut: the tabs and the labels keep their room").
  Also tried: `closeIcon`, the icon of a tab, empty texts and spaces.
- **B6** (the lowest browsers, every width): `Object.hasOwn` is not in Chrome 89 and Firefox 85, so nothing was drawn there.
  Test: `npm run test:floor` (the checks "tabs" of `scripts/floor/smoke.cjs`, which had none before).
  Also tried: the other methods newer than the floor; the lab of the tests used `.at()`, which is gone too.
- **B7** (all widths): an update of a label took the bar back to the selected tab from where the user had scrolled it.
  Test: `e2e/tabs.spec.ts` ("an update of a label leaves the bar where the user scrolled it").
  Also tried: closing tabs from the list, a tab added before the others.
- **B8** (320, 390, 768, 1024): another tap on "…" did not close its list.
  Test: `e2e/tabs.spec.ts` ("a tap selects; "…" is there on a phone, and a tap opens its list").
  Also tried: the list with `trigger: 'click'`, the list inside a Modal, `Escape`, a tap outside.
- **B9** (all widths, the worst at 320 and 390): in a flex column or a grid cell of a page the page got as wide as all the tabs.
  Test: `e2e/tabs.spec.ts` ("many tabs do not widen a column or a grid cell of a page").
  Also tried: `editable-card`, right-to-left, a box as wide as its content.
- **B10** (all widths, Firefox): after a change of `tabPlacement` the selected tab stayed out of view.
  Test: `e2e/tabs.spec.ts` ("the selected tab stays in view when the bar goes to another side").
  Also tried: a choice from the list, quick arrows and a bar that was hidden, in three engines.
- **B11** (all widths): in the example "Own bar" the box cut the focus ring of the first tab, and all of the ring of the panel.
  Test: `docs/e2e/site.spec.ts` ("own bar example: the focus rings are not cut at the sides").
  Also tried: the rings of the crosses, of "+" and of "…", of the panels of the other examples.
- **B12** (all widths): nothing in the example "Own bar" showed that the bar stays: no frame around the box that scrolls, one
  sentence again and again, and nothing above the tabs to go away. Seen by the maintainer.
  Test: `docs/e2e/site.spec.ts` ("own bar example: a wheel takes the text above away, the bar stops at the top of the box").
  Also tried: a finger at 320, 390 and 768 px, both themes; the other examples say in their caption what to do.
- **B13** (all widths, Firefox): a bar that scrolls was a Tab stop of its own, with a ring around all of it.
  Test: `e2e/tabs.spec.ts` ("A11y: a bar that scrolls is no Tab stop of its own").
  Also tried: Chromium and WebKit, a bar in a Card in a Modal.

- **Rechecked 2026-12-19** after the ConfigProvider branch (the component reads the settings of a provider; with no
  provider it draws what it drew): the pictures of every block in the ten views are identical, pixel for pixel, to
  those of `origin/main`, and every scenario of cases.md ran again on the new code.

<!-- three-views stamp: date=2026-12-19 component=396b3a6105c6 sections=d59032131637 basic=6e84f22a8af2 items=63f7799af5b2 icon=3dac61324098 size=833146b435df card=6b9ee2981c7a editable=4a85fc45caf6 many=b17765657e4a more=6af3cce585ac placement=2006b9eb413f centered=5915ddc60cb3 indicator=aa433a4715f3 extra=396fea107def bar=6b60229f11d0 panels=d90d6b69e4e2 guard=00f549f43aaf semantic=b47ffdae0fb1 icons=b65729064489 #api=d59032131637 #parts=d59032131637 #tokens=d59032131637 -->
