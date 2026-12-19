# Three views: Card

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | the link; keys | ok | ok | ok | ok | ok | ok |
| `simple` | Only content | nothing to press | ok | ok | ok | ok | ok | ok |
| `variant` | No border | nothing to press | ok | ok | ok | ok | ok | ok |
| `cover` | Picture | nothing to press | ok | ok | ok | ok | ok | ok |
| `meta` | Avatar and actions | every action, taps; keys | ok | ok | ok | ok | ok | ok |
| `actions` | Actions from data | every action; keys | ok | ok | ok | ok | ok | ok |
| `hoverable` | The whole card is a link | the pointer, the link at the edge of the card; keys | ok | ok | ok | ok | ok | ok |
| `columns` | In columns | every action | ok | ok | B1 | B1 | B1 | B1 |
| `loading` | Loading | the switch, many times; keys | ok | ok | ok | ok | ok | ok |
| `cells` | Cells | the pointer over each kind of cell | ok | ok | ok | ok | B10, B11 | B10, B11 |
| `inner` | Card in a card | nothing to press | ok | ok | ok | ok | ok | ok |
| `tabs` | Tabs | every tab, the disabled one too; keys, the focus on the body | ok | ok | ok | ok | ok | ok |
| `tab-props` | Settings of the tabs | every tab of both cards; the button | ok | ok | ok | ok | ok | ok |
| `long` | Long texts and headings | nothing to press | B2 | B2 | B2 | B2 | B2 | B2 |
| `semantic` | Parts | nothing to press | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (768, 1024, 1100, 1440): in the example "In columns" the cards were not equally high, the actions stood at two levels: the
  columns of our `Row` are not stretched by default. Test: `docs/e2e/site.spec.ts` ("columns example: the cards are equally high, with the actions at one level").
  Also tried: the cards in a flex row and in a CSS grid (`layout-row`), where they are equally high by themselves.
- **B2** (all widths): a title of two lines stood 4 px from the lines of the header.
  Test: `e2e/card.spec.ts` ("a heading of two lines does not touch the lines of the header").
  Also tried: a long corner, buttons in the corner, the small size, the title of `CardMeta`.
- **B3** (all widths): a long word in the place of the picture was cut and could not be read.
  Test: `e2e/card.spec.ts` ("a long word in the place of the picture wraps; a very wide avatar leaves the text its room").
  Also tried: the same word in the title, the corner, the body, an action, a cell and the description.
- **B4** (320, 1440): beside an avatar as wide as the card the title of `CardMeta` had no width and was not seen.
  Test: `e2e/card.spec.ts` ("a long word in the place of the picture wraps; a very wide avatar leaves the text its room").
  Also tried: the title of the header beside a long corner, the tabs beside long extra content.
- **B5** (all widths): a card with `loading` in a flex row was as wide as its paddings, its gray lines had no width.
  Test: `e2e/card.spec.ts` ("in a flex row the lines are seen, and a narrow row still holds the card").
  Also tried: an `inline-block`, a flex column with `align-items: flex-start`, a cell of a table, a row of 120 px.
- **B6** (all widths): a picture with `hidden` in the cover was drawn.
  Test: `e2e/card.spec.ts` ("a hidden picture stays hidden").
  Also tried: a picture in a link, a video, pictures with `width` and `height`.
- **B7** (all widths): in a stretched card the cells did not reach the actions, and two lines stood close together.
  Test: `e2e/card.spec.ts` ("in a high card the cells fill the body, with no second line over the actions").
  Also tried: one cell, cells of unequal height, five hundred cells.
- **B8** (all widths): when the last closable tab was closed, "+" went with the bar: no tab could be added, the focus was lost.
  Test: `e2e/card.spec.ts` ("closable tabs: the last one is closed, "+" stays with the focus and adds a tab").
  Also tried: `hideAdd`, no `tabList`, tabs that come and go around a field with a text in it.
- **B9** (all widths): the focus ring of the body was under cells with a background; drawn outside of the body, its lower side was
  under the actions. Test: `e2e/card.spec.ts` ("the ring of the body is seen on its four sides: cells-filled"), by the pixels.
  Also tried: an `inner` card, the dark theme, a card in a Modal, the ring of a link around the picture.
- **B10** (all widths, the dark theme; seen by the maintainer): the border of a raised cell at a corner of the card was cut by the
  round corner and looked blurred there. Test: `e2e/card.spec.ts` ("nothing in a body of cells can be scrolled, and a raised corner
  cell takes the corner of the card"). Also tried: the four corners with and without a header and actions, a cell in the middle,
  forced colors.
- **B11** (all widths, seen in WebKit, true in every engine): the lines of the cells lie 1 px past the body, so the body could be
  scrolled by that pixel; a pointer, the search of the page or a script moved the cells up. Test: `e2e/card.spec.ts` ("nothing in a
  body of cells can be scrolled, and a raised corner cell takes the corner of the card").
  Also tried: a body with `overflow: auto` of the page, a card with tabs, the focus ring of the body.

- **Rechecked 2026-12-19** after the ConfigProvider branch (the component reads the settings of a provider; with no
  provider it draws what it drew): the pictures of every block in the ten views are identical, pixel for pixel, to
  those of `origin/main`, and every scenario of cases.md ran again on the new code.

<!-- three-views stamp: date=2026-12-19 component=fa102da96c28 sections=7a2eff0fa5bd basic=4e229f6a2cf3 simple=930764739154 variant=8a4ccc9b2b64 cover=6d36014c68d6 meta=1bd443772adb actions=c25bdcdd8451 hoverable=558e2d3571ac columns=6366e2208888 loading=22bd5bc7b9c9 cells=477cdd833c34 inner=af58c9d505b2 tabs=b6076157d724 tab-props=1bc01ac10810 long=6046a696bee0 semantic=29e824daaf32 #api=7a2eff0fa5bd #parts=7a2eff0fa5bd #tokens=7a2eff0fa5bd -->
