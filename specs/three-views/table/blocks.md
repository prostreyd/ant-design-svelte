# Three views: Table

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `markup` | Columns as markup | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `selection` | Selection | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `radio` | One row | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `sort-filter` | Sort and filter | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `multiple-sorter` | Several sorters | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `filter-tree` | Filter as a tree | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `custom-filter` | Own filter panel | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `ajax` | Ajax | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `size` | Size and borders | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `expand` | Expanded rows | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `tree-data` | Tree data | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `fixed` | Fixed columns and header | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `sticky` | Header sticking to the page | the page scrolled past the header | ok | ok | ok | ok | ok | ok |
| `ellipsis` | Ellipsis | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `colspan` | Merged cells | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `editable-cells` | Editable cells | a cell opened, typed in, saved by Enter and by Tab | ok | ok | ok | ok | ok | ok |
| `editable-rows` | Editable rows | a row edited, saved and cancelled | ok | ok | ok | ok | ok | ok |
| `summary` | Summary | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `virtual` | Virtual list | scrolled to the end and back | ok | ok | ok | ok | ok | ok |
| `resizable` | Resizable columns | the edge of a column moved by the mouse and by 40 presses of an arrow | ok | ok | ok | ok | ok | ok |
| `responsive` | Responsive columns | looked at in 320, 768, 1024 and 1440 px | ok | ok | ok | ok | ok | ok |
| `pagination` | Pages | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `empty` | Empty and loading | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles of the parts | every sorter, filter, box, arrow and page pressed by the mouse, a finger and the keys; the wide tables scrolled to the end | ok | ok | ok | ok | ok | ok |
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
- **Left as it is** (outside the examples, every width): a word longer than its column makes a table without a fixed layout wider; it scrolls in its place.

<!-- three-views stamp: date=2026-12-24 component=4684daca48cc sections=7ad71cc7c4b0 basic=0fea8df92f19 markup=c6459c31be8d selection=09a00a5ffa36 radio=daed17db37d6 sort-filter=f4c7d4ab04a1 multiple-sorter=146d9730867c filter-tree=b57990d828f3 custom-filter=de3b80d1ace3 ajax=4b578b342f55 size=e428f013948f expand=8563db5e6919 tree-data=f4b31d24bec4 fixed=0a7a690cf596 sticky=9a95ce622e88 ellipsis=23ed33098263 colspan=51d41bf0ec86 editable-cells=66c666e74d3c editable-rows=01ac971f9020 summary=92a7d38d8b46 virtual=77256ce07de3 resizable=acaef78a2342 responsive=f351275c316c pagination=85c702edf798 empty=db818e788317 semantic=92eb43f0a79f #api=7ad71cc7c4b0 #keyboard=7ad71cc7c4b0 #tokens=7ad71cc7c4b0 -->
