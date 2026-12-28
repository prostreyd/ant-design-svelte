# Three views: Table

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | Invite in a row, Tab through and back (cases) | ok | ok | ok | ok | ok | ok |
| `markup` | Columns as markup | nothing to press; Tab through and back (cases) | ok | ok | ok | ok | ok | ok |
| `selection` | Selection | a box, the menu of choices with Invert (cases), the next page | ok | ok | ok | ok | ok | ok |
| `radio` | One row | another row (cases) | ok | ok | ok | ok | ok | ok |
| `sort-filter` | Sort and filter | a header, both funnels, a value and OK (cases) | ok | ok | ok | ok | ok | ok |
| `multiple-sorter` | Several sorters | the three sorters one after another (cases) | ok | ok | ok | ok | ok | ok |
| `filter-tree` | Filter as a tree | the funnel, the panel looked at open (cases) | ok | ok | ok | ok | ok | ok |
| `custom-filter` | Own filter panel | the funnel, a name typed, Enter (cases) | ok | ok | ok | ok | ok | ok |
| `ajax` | Ajax | Server fails, a sorter while it fails, Try again (cases) | ok | ok | ok | ok | ok | ok |
| `size` | Size and borders | the small size, borders off (cases) | ok | ok | ok | ok | ok | ok |
| `expand` | Expanded rows | the button of the header (cases), of a row | ok | ok | ok | ok | ok | ok |
| `tree-data` | Tree data | a parent opened, a box (cases) | ok | ok | ok | ok | ok | ok |
| `fixed` | Fixed columns and header | scrolled sideways to the last column and down (cases) | ok | ok | ok | ok | ok | ok |
| `sticky` | Header sticking to the page | the page scrolled past the header (cases) | ok | ok | ok | ok | ok | ok |
| `ellipsis` | Ellipsis | nothing to press; the cut looked at (cases) | ok | ok | ok | ok | ok | ok |
| `colspan` | Merged cells | nothing to press; the merged cells looked at (cases) | ok | ok | ok | ok | ok | ok |
| `editable-cells` | Editable cells | a cell opened, typed in and saved by Enter, Add a row, Delete (cases) | ok | ok | ok | ok | ok | ok |
| `editable-rows` | Editable rows | Edit, the name emptied and refused (cases) | ok | ok | ok | ok | ok | ok |
| `summary` | Summary | nothing to press; the sums read (cases) | ok | ok | ok | ok | ok | ok |
| `virtual` | Virtual list | scrolled far down, sorted there (cases); scrolled before the scripts of the page ran | B9 | B9 | B9 | B9 | B9 | B9 |
| `resizable` | Resizable columns | the edge of a column by 40 presses of an arrow key (cases) | ok | ok | ok | ok | ok | ok |
| `responsive` | Responsive columns | looked at in 320, 768, 1024 and 1440 px (cases) | ok | ok | ok | ok | ok | ok |
| `pagination` | Pages | the places above and below the table (cases), the next page | ok | ok | ok | ok | ok | ok |
| `own-search` | Own search above the table | page 2, "the" typed, a word with no match, the field cleared (cases) | ok | ok | ok | ok | ok | ok |
| `empty` | Empty and loading | `loading` pressed (cases) | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles of the parts | nothing to press; the parts looked at (cases) | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#keyboard` | Keyboard |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a `scroll` size of 0, a negative one or `NaN` left an area 0 px high or without columns. It is as none given, with a warning while
  developing. Test: `tests/TableLayout.test.ts` ("is as none given, and says so once") and `e2e/table.spec.ts` ("a size of 0 for the scroll hides no row"); red before the fix.
  Also tried: 100000, a size taken away after a scroll.
- **B2** (outside the examples, every width): `NaN` in `current`, `pageSize`, their defaults or `total` showed an empty table. Test: `tests/TableLayout.test.ts` ("still shows a page of
  records", red before the fix).
  Also tried: 0, -5, 100000, a fraction.
- **B3** (outside the examples, every width): a word longer than the table in `title` or `footer` widened the page. Test: `e2e/table.spec.ts` ("a long word of the title and of the footer
  wraps", red before the fix).
  Also tried: spaces, Hebrew, a sentence.
- **B4** (outside the examples, 320 and 390): long texts of the buttons of a filter went out of its panel. Test: `e2e/table.spec.ts` ("long buttons of a filter stay in its panel", red
  before the fix).
  Also tried: an empty text, Hebrew.
- **B5** (outside the examples, 320 and 390): `scrollTo` of a virtual table stopped up to 4 px beside the row, because rows 45.42 px high were counted as 45.
  Test: `e2e/table.spec.ts` ("scrollTo ends at the row of a virtual table whose rows are not a whole number of pixels high (V7)", red before the fix).
  Also tried: start, center, end, `forceRender`, a plain table.
- **B6** (outside the examples, every width): an unknown word in `sortOrder` or `defaultSortOrder` made the column look sorted and dropped the sort of another
  column. Test: `tests/Table.test.ts` ("an unknown word in %s sorts nothing: development warns, production is silent", red before the fix).
  Also tried: `null`, a word given later.
- **B7** (outside the examples, every width): a `sortIcon` that is a text was not seen, its size was 0. Test: `e2e/table.spec.ts` ("a sortIcon that is a text is seen, in the size
  of the carets, and the header stays 55 px high", red before the fix).
  Also tried: a snippet that draws nothing, a long text.
- **B8** (outside the examples, every width): with an empty `sortDirections` the hint offered to cancel a sort that was not there. Test: `tests/Table.test.ts` ("an empty
  sortDirections: a press sorts nothing, and no hint tells of a sort to cancel", red before the fix).
  Also tried: one direction, a list changed after a sort.
- **B9** (`virtual`, every width): the table was blank when it had been scrolled before the scripts of the page ran. Test: `docs/e2e/site.spec.ts` ("a virtual Table scrolled
  before that shows the rows of its place") and `tests/early.test.ts` ("a virtual Table draws the rows of the place it was scrolled to (V1)"), red before the fix.
  Also tried: a far scroll and a sort after it.
- **B10** (outside the examples, every width): in a flex row a table without rows broke its text into two lines and did not grow with a longer one. Test: `e2e/table.spec.ts`
  ("a table as wide as its content keeps the text of no data on one line, and grows with it", red before the fix).
  Also tried: `renderEmpty` of ConfigProvider, fractional sizes of the text, a table wider than the screen.
- **Left as it is** (outside the examples, every width): a word longer than its column makes a table without a fixed layout wider; it scrolls in its place.

<!-- three-views stamp: date=2026-12-28 component=71210e413122 sections=b3b4adc88c2c basic=cdc4bfaa4b6a markup=c6459c31be8d selection=09a00a5ffa36 radio=daed17db37d6 sort-filter=f4c7d4ab04a1 multiple-sorter=146d9730867c filter-tree=b57990d828f3 custom-filter=de3b80d1ace3 ajax=4b578b342f55 size=e428f013948f expand=8563db5e6919 tree-data=f4b31d24bec4 fixed=0a7a690cf596 sticky=9a95ce622e88 ellipsis=23ed33098263 colspan=51d41bf0ec86 editable-cells=66c666e74d3c editable-rows=01ac971f9020 summary=92a7d38d8b46 virtual=77256ce07de3 resizable=acaef78a2342 responsive=f351275c316c pagination=85c702edf798 own-search=dd6545018538 empty=6a68c546f2dc semantic=62446adaf2aa #api=b3b4adc88c2c #keyboard=b3b4adc88c2c #tokens=b3b4adc88c2c -->
