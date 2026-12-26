# Three views: Select

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every list opened by a press and closed by Escape, the first by the arrow keys; an option picked, the disabled one pressed | B17 | B17 | B17 | B17 | B17 | B17 |
| `search` | Search | every list opened by a press and closed by Escape, the first by the arrow keys; texts typed, one that matches nothing | B14 | B14 | B14 | B14 | B14 | B14 |
| `multiple` | Multiple | every list opened by a press and closed by Escape, the first by the arrow keys; every option picked, tags removed by Backspace, the cross | B5, B16, B18 | B5, B16, B18 | B5, B16, B18 | B5, B16, B18 | B5, B16, B18 | B5, B16, B18 |
| `tags` | Tags | every list opened by a press and closed by Escape, the first by the arrow keys; values typed with a comma, one of 120 letters | B5 | B5 | B5 | B5 | B5 | B5 |
| `appearance` | Appearance | every list opened by a press and closed by Escape, the first by the arrow keys; each field with a status focused by the keyboard | B1, B17 | B1, B17 | B1, B17 | B1, B17 | B1, B17 | B1, B17 |
| `groups` | Groups and field names | every list opened by a press and closed by Escape, the first by the arrow keys; a text typed | ok | ok | ok | ok | ok | ok |
| `custom` | Custom content | every list opened by a press and closed by Escape, the first by the arrow keys; the cross of the tag | B12 | B12 | B12 | B12 | B12 | B12 |
| `popup` | The list | every list opened by a press and closed by Escape, the first by the arrow keys; each placement, the list scrolled, the button of the page | B15 | B15 | B15 | B15 | B15 | B15 |
| `control` | Control and callbacks | every list opened by a press and closed by Escape, the first by the arrow keys; the lock turned off and an option picked | ok | ok | ok | ok | ok | ok |
| `labels` | Accessible names | every list opened by a press and closed by Escape, the first by the arrow keys; a press on the label | ok | ok | ok | ok | ok | ok |
| `semantic` | Semantic parts | every list opened by a press and closed by Escape, the first by the arrow keys | ok | ok | ok | ok | ok | ok |
| `children` | Options as children | every list opened by a press and closed by Escape, the first by the arrow keys; an option inserted, the group reversed | B12 | B12 | B12 | B12 | B12 | B12 |
| `responsive` | Responsive tags | every list opened by a press and closed by Escape, the first by the arrow keys; a text typed | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | B10, B13 | B10, B13 | B10 | B10 | B10 | B10 |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (every width): the keyboard focus on a field with a `status` was hardly seen: the border keeps the color of the status, only a
  pale shadow was added, and `underlined` changed nothing. The field now draws the focus outline. Test: `e2e/select.spec.ts`
  ("status: a focused field draws the focus outline on every variant", red before the fix).
  Also tried: every variant with an error; `borderless` had the outline already.
- **B2** (outside the examples, every width): a long text in `prefix`, `suffix`, `loadingIcon`, `allowClear.clearIcon` or `removeIcon`
  went past the field or left no room for the value. It now ends with an ellipsis. Test: `e2e/select.spec.ts` ("a long text beside the value
  is cut: every part stays inside and the value keeps room", "a short text beside the value stays whole: the value gives up its room
  first"; both red before the fix, the second for want of the element that cuts the text).
  Also tried: a text of spaces, an empty one, a right-to-left one; with one value and with tags.
- **B3** (outside the examples, 320): a long search text in `multiple` made the page 613 px wide. It now scrolls in the input. Test:
  `e2e/select.spec.ts` ("a long text typed in a field with tags stays in the field and does not widen the page", red before the fix).
  Also tried: a text of 120 letters in `tags` and in a single field.
- **B4** (outside the examples, 768 and wider): the tags of a `small` field cut the tails of the letters by 1 px. Test: `e2e/select.spec.ts`
  ("letters that go under the line are not cut in a tag of any size", red before the fix).
  Also tried: the three sizes; at 320 the text is smaller and was whole.
- **B5** (every width): tags that fill the last row were followed by an empty row, also with nothing typed (60 px instead of 32 for one
  long tag). Test: `e2e/select.spec.ts` ("a tag as wide as the field takes one row until something is typed; the caret stays in the field",
  red before the fix).
  Also tried: beside a button and in both directions.
- **B6** (outside the examples, every width): a long text as `menuItemSelectedIcon` was squeezed into 12 px and broken by letters. It now
  has up to 6em and an ellipsis. Test: `e2e/select.spec.ts` ("a long text as the mark of the selected option has room and is cut; the
  options keep one width", red before the fix).
  Also tried: an empty text and one of spaces.
- **B7** (outside the examples, every width): `listHeight` of 0 or less gave a list that could not be seen. Test: `tests/Select.test.ts`
  ("listHeight: 0, a negative number and NaN throw in development and mean 256 in production", red before the fix).
  Also tried: 1000000, which gives a list as high as its options, past the screen, as asked for.
- **B8** (outside the examples, every width): a negative `maxTagTextLength` cut the last letter ("Banan..."). Test:
  `tests/Select.test.ts` ("maxTagTextLength: a negative number and NaN throw in development and do not cut in production; 0 leaves the
  dots", red before the fix).
  Also tried: 0, 1000000 and a text of emoji.
- **B9** (outside the examples, every width): the name of the remove button and the number of matches were English under any `locale`.
  Test: `tests/ConfigProviderLocale.test.ts` ("C6: Select: the remove button of a tag", "C6: Select: the number of matches, with the
  forms of the language; resultsText wins"; red before the fix).
  Also tried: the three languages of the library; `Clear` and `No data` were translated already.
- **B10** (every width): the page said that the built-in texts are English and a translation is planned. Corrected in three languages and in
  the README. No test: a sentence of the page.
  Also tried: the other texts of the page about `locale`.
- **B11** (outside the examples, every width): the ellipsis of a long placeholder had the color of a value. Test: `e2e/select.spec.ts` ("the
  ellipsis of a long placeholder has the color of the placeholder", red before the fix).
  Also tried: a field that searches and one with tags, which were right.
- **B12** (every width): `custom` and `children` had an empty field that did not say what it is for. They have a placeholder now. No test:
  a word of an example, not the component.
  Also tried: the empty fields of the other examples, which have one.
- **B13** (320, 390): the `size` row gave the heights 40, 32 and 24 px, but a screen narrower than 400 px has 36, 28 and 24. No test: a
  sentence of the page (the heights are held by the scenarios of `appearance`).
  Also tried: the README, which gives no heights.
- **B14** (every width): a text typed into the search before the scripts of the page had come was lost. It stays, and the list opens. Test:
  `docs/e2e/site.spec.ts` ("a page whose scripts are still on the way", red before the fix).
  Also tried: a field that the user has already left, the pickers, `Pagination` and `Radio`, which lost it too.
- **B15** (every width): the list stood at the selected option only the first time it opened. Test: `e2e/select.spec.ts` ("the selected
  option is in view each time the list opens, not only the first one", red before the fix).
  Also tried: the columns of the time pickers, which had the same fault.
- **B16** (every width): the highlight could not be seen on a selected option. Test: `e2e/select.spec.ts` ("the highlight is seen on a
  selected option, moved by the keys and by the pointer, in both themes", red before the fix).
  Also tried: an option with colors of the application.
- **B17** (forced colors, every width): the text of the highlighted option was a blank box, and a disabled field was not gray. Test:
  `e2e/forced-colors.spec.ts` ("the text of the highlighted option is seen: it is opted out of the backplate of the browser", "a disabled
  field is gray: its text, its border and its arrow"; red before the fix).
  Also tried: a text that the application colors in `optionRender`.
- **B18** (every width, a screen 375 px high): the list went past the edge of a low screen. It is as high as the room beside the field now.
  Test: `e2e/select.spec.ts` ("a low screen: every option of a list opened in a modal can be brought into view" and the same in a drawer,
  "a list that gets lower keeps the highlighted option in view, unless the user scrolled away from it"; red before the fix).
  Also tried: a screen that gets low while the list is open.

<!-- three-views stamp: date=2026-12-26 component=8dff9f943b74 sections=c3755dbd27e3 basic=20655c1ac21a search=59c78ab91779 multiple=5a006d6fd541 tags=0e9a10282644 appearance=adb0a6262c27 groups=faaf666cd835 custom=b6e7a6e5bc04 popup=c7e8a6a086f7 control=0c810caae3c4 labels=3a1f234fcba5 semantic=5ee33114eb8f children=f7e721b87389 responsive=b0702be3d857 #api=c3755dbd27e3 #methods=c3755dbd27e3 #tokens=c3755dbd27e3 -->
