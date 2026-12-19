# Three views: Divider

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `horizontal` | Horizontal | nothing to press: the divider takes no input | B1 | ok | ok | ok | ok | ok |
| `title` | With a title | nothing to press: the divider takes no input | ok | ok | ok | ok | ok | ok |
| `plain` | Plain title | nothing to press: the divider takes no input | ok | ok | ok | ok | ok | ok |
| `size` | Space | nothing to press: the divider takes no input | B1 | ok | ok | ok | ok | ok |
| `vertical` | Vertical | nothing to press: the divider takes no input | ok | ok | ok | ok | ok | ok |
| `variant` | Line style | nothing to press: the divider takes no input | ok | ok | ok | ok | ok | ok |
| `heading` | A heading in the title | nothing to press: the divider takes no input | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | nothing to press: the divider takes no input | B2 | B2 | B2 | B2 | B2 | B2 |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (320): in the examples "Horizontal" and "Space" the paragraph after a line stood closer to the caption of the
  next unit (20 px) than to its own line (24 px), so the units ran into each other. Each pair of paragraphs and its line is
  now in a dashed frame. No test: a question of reading the layout of an example, not a measure of the component (the
  geometry of the line is held by `e2e/divider.spec.ts`).
  Also tried: the other examples of the page (one line per unit, no paragraph after it), at 390 and 768.
- **B2** (every width): the title of the "Classes and styles" example was in the primary text color, 4.1:1 on white,
  below 4.5:1. Found by the site test after the shots (the eye took the blue for fine). The title now keeps the text
  color; only the pieces of line are blue. Test: `docs/e2e/site.spec.ts` ("every page … has no console errors, no
  accessibility violations and no overflow", red for the Divider page before the fix).
  Also tried: the other examples of the page (no colored text of their own) and the titles in the dark theme.
- **B3** (every width, outside the examples): a vertical line as an item of a flex row with the default alignment (a row
  of actions an application writes) stood at the top of the row, 10.5 px above its middle; `vertical-align` does nothing
  there. Found when the component was put into foreign layouts, after the first stamp. The line now centres itself
  (`align-self: center`). Test: `e2e/divider.spec.ts` ("in a row of actions … stands in the middle of the row", red
  before the fix); the floor smoke checks it too.
  Also tried: a horizontal line as an item of a flex row, of a grid that starts its items and of a flex column that
  centers them (each takes the whole width, tested); a vertical line in a right-to-left row of actions (scenario
  `p-vertical-rtl`).
- **B4** (every width, the links under the page): "Previous" and "Next" named Tag and Typography, because the page was
  put at the end of the registry instead of its alphabetical place. It is now between DatePicker and Dropdown, as the
  pages around it. No test: the order of the registry is a choice of the site, the pager only follows it.
  Also tried: the side menu (Divider under Layout, after Space) and the overview card.

- **Rechecked 2026-12-19** after the ConfigProvider branch (the component reads the settings of a provider; with no
  provider it draws what it drew): the pictures of every block in the ten views are identical, pixel for pixel, to
  those of `origin/main`, and every scenario of cases.md ran again on the new code.

<!-- three-views stamp: date=2026-12-19 component=1756d25cc908 sections=fc627cb577de horizontal=c9131dadd720 title=ec61b309cbb4 plain=dde50fb2713c size=0a922a0389f2 vertical=46f46e77139e variant=7ce7c0f34e17 heading=b05ebcbc5ab1 semantic=7403fbcf10cd #api=fc627cb577de #parts=fc627cb577de #tokens=fc627cb577de -->
