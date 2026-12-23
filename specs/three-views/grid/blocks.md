# Three views: Grid

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `gutter` | Gutter | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `offset` | Offset | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `sort` | Push and pull | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `justify` | Justify | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `align` | Align | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `order` | Order | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `flex` | Flex | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `wrap` | Wrap | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `nested` | Nesting | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `hidden` | Hide a column | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `responsive` | Responsive | every control pressed by the mouse, a finger and the keys, twice in a row too | B2 | ok | ok | ok | ok | ok |
| `responsive-flex` | Responsive flex | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `responsive-more` | More responsive | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `playground` | Playground | every control pressed by the mouse, a finger and the keys, twice in a row too | B1 | B1 | ok | ok | ok | ok |
| `breakpoints` | Breakpoints in code | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | Row API |  | ok | ok | ok | ok | ok | ok |
| `#api-col` | Col API |  | ok | ok | ok | ok | ok | ok |
| `#api-size` | ColSize: the keys of a breakpoint object |  | ok | ok | ok | ok | ok | ok |
| `#api-breakpoints` | Breakpoints |  | ok | ok | ok | ok | ok | ok |
| `#breakpoints-const` | BREAKPOINTS: the minimum widths, in pixels |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (`playground`, 390 px and narrower): with twelve columns the word in each was wider than its column and made the page 411 px wide. It is cut by an
  ellipsis now. Test: `docs/e2e/site.spec.ts` ("the playground of Grid keeps twelve columns on a phone"); red before the fix. Also tried: every gap, every number of columns.
- **B2** (`responsive`, 320 px): the columns at the sides were 2 px narrower than their text. They are wider now. Test: `docs/e2e/site.spec.ts` ("the columns of the
  responsive Grid hold their text on a phone"); red before the fix. Also tried: the other examples at 320 px.
- **Left as it is** (outside the examples): a `span`, `offset`, `push` or `pull` of more than 24 takes the column out of the row, as the share asks for.

<!-- three-views stamp: date=2026-12-23 component=1c1a01391cbb sections=95ee4dfdc4ff basic=26e1eccc6ac9 gutter=b1942fd52687 offset=a81678351792 sort=e73c6bc051ae justify=53241f57e009 align=6a5a89a431f2 order=12e836279481 flex=6e69db09172b wrap=4e51544b74ae nested=366e0d667726 hidden=308ea5b10715 responsive=b1acbdce8b57 responsive-flex=8d56f4cc0b3b responsive-more=dd82de7349ee playground=7c9b3486b0ba breakpoints=f386fefaa4dd #api=95ee4dfdc4ff #api-col=95ee4dfdc4ff #api-size=95ee4dfdc4ff #api-breakpoints=95ee4dfdc4ff #breakpoints-const=95ee4dfdc4ff -->
