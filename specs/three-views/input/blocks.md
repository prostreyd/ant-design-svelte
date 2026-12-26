# Three views: Input

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | text typed into every field, a word of 120 letters and Enter | B6 | B6 | B6 | B6 | B6 | B6 |
| `sizes` | Sizes | text typed into every field, a word of 120 letters and Enter | B10 | B10 | ok | ok | ok | ok |
| `variants` | Variants | text typed into every field, a word of 120 letters and Enter; each field focused | ok | ok | ok | ok | ok | ok |
| `status` | Status | text typed into every field, a word of 120 letters and Enter; each field focused by the keyboard | B3 | B3 | B3 | B3 | B3 | B3 |
| `disabled` | Disabled and read-only | text typed into the field that takes it (none does); the read-only one focused | ok | ok | ok | ok | ok | ok |
| `affixes` | Prefix and suffix | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `addons` | Addons | text typed into every field, a word of 120 letters and Enter | B8 | B8 | B8 | B8 | B8 | B8 |
| `clear` | Clear button | text typed into every field, a word of 120 letters and Enter; each cross | ok | ok | ok | ok | ok | ok |
| `count` | Character count | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `count-config` | Custom count logic | text typed into every field, a word of 120 letters and Enter | B9 | B9 | B9 | B9 | B9 | B9 |
| `controlled` | Controlled input and Enter | text typed into every field, a word of 120 letters and Enter; letters into the field of digits | B6 | B6 | B6 | B6 | B6 | B6 |
| `textarea` | TextArea | text and a word of 120 letters typed into every area that takes it | B3, B11 | B3, B11 | B3, B11 | B3, B11 | B3, B11 | B3, B11 |
| `autosize` | Auto size | text and a word of 120 letters typed into both areas; four lines added, then all removed | B33 | B33 | B33 | B33 | B33 | B33 |
| `password` | Password | text typed into every field, a word of 120 letters and Enter; each eye twice | ok | ok | ok | ok | ok | ok |
| `search` | Search | text typed into every field, a word of 120 letters and Enter; the cross; the icon while it loads | B6 | B6 | B6 | B6 | B6 | B6 |
| `otp` | One-time code | codes typed, typed over an old one and pasted; Tab and Shift+Tab out of an unfinished code; a cell clicked; the code emptied with Backspace | B1, B2, B14, B22 | B1, B2, B14, B22 | B1, B2, B14, B22 | B1, B2, B14, B22 | B1, B2, B14, B22 | B1, B2, B14, B22 |
| `otp-options` | One-time code options | codes typed into every group that takes them; the first cell of each focused by the keyboard | B3, B14 | B3, B14 | B3, B14 | B3, B14 | B3, B14 | B3, B14 |
| `semantic` | Semantic parts | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `labels` | Accessible names | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `native` | Forms and native attributes | text typed into every field, a word of 120 letters and Enter; Save, Reset | B6, B7 | B6, B7 | B6, B7 | B6, B7 | B6, B7 | B6, B7 |
| `#api` | API |  | B34 | B34 | B34 | B34 | B34 | B34 |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (every width): in `InputOTP`, the digit a filled cell already shows, typed again, left the focus in that cell, so
  1956 typed over 1234 gave 9564 (Chromium and Firefox; WebKit was right). The focus now goes on. Test:
  `e2e/input.spec.ts` ("one-time code: typed over an old one with the same character in the same place, it is the new
  code", red before the fix) and `tests/InputOTP.test.ts`.
  Also tried: the last cell, a masked group (it cannot tell what was typed, the focus stays), the end of an IME
  composition.
- **B2** (every width): "123 456" pasted into `InputOTP` put the space in a cell, lost the last digit and called
  `onchange` as for a whole code. Spaces and hyphens of a pasted or autofilled code are now dropped. Test:
  `tests/InputOTP.test.ts` ("paste: the spaces and hyphens of a copied code … are dropped", red before the fix).
  Also tried: a no-break space, a dash, a line break, only separators, a whole code arriving in one cell.
- **B3** (every width): a field with a `status` hardly showed the keyboard focus: its border keeps the color of the
  status, and only a pale shadow appeared. It now draws the focus outline, 3:1 or more. Test: `e2e/input.spec.ts` (the
  outline of a focused status field on every variant, and its contrast in both themes, red before the fix).
  Also tried: the text area, the cells of a code, a field with an addon, forced colors.
- **B4** (outside the examples, every width): a long text in `prefix`, `suffix`, an addon, the count, an icon, the search
  button or the separator of a code went past the field or left no room for its text. It is now cut and the field keeps
  room. Test: `e2e/input.spec.ts` ("Input with little room", red before the fix).
  Also tried: short texts in a narrow field (they stay whole), a short separator, twelve cells at the width of a phone.
- **B5** (320, outside the examples): `InputOTP` beside a label in a flex row went 11 px past its end. The cells now shrink.
  Test: `e2e/input.spec.ts` ("one-time code: beside a label in a flex row the cells shrink instead of going past its
  end", red before the fix).
  Also tried: a group with separators.
- **B6** (every width): in `basic`, `controlled`, `search` and `native` a long word in the line the example writes went
  past its frame and widened the page. It now wraps. Test: `docs/e2e/site.spec.ts` ("a long value without spaces wraps in
  the output of the examples and does not widen the page"; not run on the old code, the scenarios `basic-7`,
  `controlled-7` and `search-7` were red there; `native` needs a sent form, which its scenario does not do).
  Also tried: the other examples of the page, by the same scenario.
- **B7** (every width): Reset in `native` left the age in its field. Test: `docs/e2e/site.spec.ts` ("forms demo: Reset
  empties every field, the age too"; not run on the old code, the scenario `native-reset` was red there).
  Also tried: the other three fields of the form.
- **B8** (every width): the text of `addons` said that the library has no `Space.Compact`; it has `SpaceCompact`. Corrected
  in three languages. No test: a sentence of the page.
  Also tried: the other texts of the page.
- **B9** (every width): `count-config` wrote "1 words". No test: a word of an example, not the component.
  Also tried: the other counts of the page.
- **B10** (320, 390): the page gave the heights 40, 32 and 24 px, but a screen narrower than 400 px has 36, 28 and 24. The
  text and the `size` row now say so. No test: a sentence of the page (the heights are held by the tests of the sizes).
  Also tried: the README of the component, which had the same gap.
- **B11** (every width): a disabled text area kept its resize handle. Test: `e2e/input.spec.ts` ("textarea: a disabled one
  has no resize handle", red before the fix).
  Also tried: the read-only one, which keeps it.
- **B12** (outside the examples, every width): in a right-to-left page the count "0 / 20" read "20 / 0". Test:
  `e2e/input.spec.ts` ("right-to-left: the count reads "3 / 20", with the count on the left", red before the fix).
  Also tried: the count of the text area.
- **B13** (every width): in a page drawn on the server a text typed before the scripts had run was lost. It is kept and reaches the binding. Test: `docs/e2e/site.spec.ts`
  ("Input, InputPassword, InputSearch, InputTextArea and InputOTP keep what was typed", red before the fix) and `tests/early.test.ts`.
  Also tried: a text deleted, a parent that refuses the edit, a number, a color, a count with a limit, a field in a Form, and Checkbox, which had the same fault.
- **B14** (every width): Tab in an unfinished `InputOTP` came back to the same cell, so the keyboard could not get out
  of the group. The cells past the first empty one are no Tab stops now. Test: `e2e/input.spec.ts` ("one-time code:
  Tab leaves an unfinished code forwards and backwards", red before the fix) and `tests/InputOTP.test.ts`.
  Also tried: an empty code, a full one, Shift+Tab.
- **B15** (outside the examples, every width): a character that the parent refuses moved the focus on in `InputOTP`,
  so 9 meant for the second cell of 1234 went over the 3. The focus now stays. Test: `tests/InputOTP.test.ts` ("value:
  a pasted text that a function binding refuses leaves the focus in the cell", red before the fix).
  Also tried: a parent that writes capitals or plain digits (the focus goes on).
- **B16** (outside the examples, every width): in Safari the Enter that ends an IME composition called `onpressenter`
  and `onsearch`, and the Backspace that ends one emptied the cell before. Test: `tests/Input.test.ts` ("IME: the
  Enter that ends a composition in Safari (after compositionend, keyCode 229) is not an onpressenter", red before the
  fix), `tests/InputOTP.test.ts`.
  Also tried: the next plain Enter, which works; a real input method is not checked.
- **B17** (outside the examples, every width): the clear button of `InputTextArea` lay on the scrollbar of a long
  text. It now stands beside it. Test: `e2e/input-scrollbar.spec.ts` ("the clear button lies beside the scrollbar, not
  on it", red before the fix).
  Also tried: right-to-left, a scrollbar that comes and goes.
- **B18** (outside the examples, every width): `null` in `searchIcon` and `clearIcon` threw, and `count.max` of `null`
  marked every text as too long. It is as not given now. Test: `tests/InputSearch.test.ts` ("searchIcon, size: null is
  the same as no value", red before the fix), `tests/Input.test.ts`, `tests/InputPassword.test.ts`.
  Also tried: `visible`, `iconRender`, `size` and the keys of `count`.
- **B19** (outside the examples, every width): typing in a long text with `autoSize` scrolled the page or the box
  around the field. Test: `e2e/input.spec.ts` ("typing in a long text does not scroll the page around the field", red
  before the fix).
  Also tried: a box that scrolls and the page; the field still grows and gets lower.
- **B20** (outside the examples, every width): a search field with an addon and a button cut the text of the button
  while the field had room, and had round corners at the joint. Test: `e2e/input.spec.ts` ("a search field between an
  addon and a button gives up its room first and has straight corners", red before the fix).
  Also tried: a compact block with a status, under the pointer and in focus.
- **B21** (outside the examples, every width): `aria-required` of a required `FormItem` was on the group of
  `InputOTP`, where it is not allowed. It is on the cells now. Test: `tests/InputOTP.test.ts` ("a11y: aria-required,
  as a required Form.Item gives it, is on the cells: a group cannot be required", red before the fix).
  Also tried: `RadioGroup`, which has it in the right place.
- **B22** (`InputOTP`, every width): a click on a cell did not keep its character selected: Safari dropped the
  selection on the first click, Chromium on the second. Test: `e2e/input.spec.ts` ("one-time code: every click on a
  cell selects its character, on the first press and on the next ones", red before the fix).
  Also tried: seven clicks in a row, the middle button.
- **B23** (outside the examples, every width): a disabled search field and its button had two lines between them.
  Test: `e2e/input.spec.ts` ("a disabled search field and its button have one line between them", red before the fix).
  Also tried: the size of the field when it is disabled and enabled.
- **B24** (outside the examples, every width): in Safari an empty area with `autoSize` and a long placeholder was 4 px
  too low. The scenarios run in Chromium only and cannot see it. Test: `e2e/input.spec.ts` ("InputTextArea autoSize:
  an empty field is as high as its placeholder, and undo still brings a removed text back", red before the fix).
  Also tried: undo after the measurement.
- **B25** (outside the examples, every width): the clear button was 18 px from the eye, so a press beside the eye
  emptied the password. The centers are 24 px apart now. Test: `e2e/input.spec.ts` ("a press 14 px beside the center
  of the eye does not clear the password", red before the fix).
  Also tried: the magnifier, an own suffix, a text from a snippet.
- **B26** (outside the examples, every width): a text past `count.max` was not marked invalid while no count was
  shown. Test: `tests/Input.test.ts` ("count.max: without a visible count a text past the limit makes the field
  invalid too", red before the fix), `tests/InputTextArea.test.ts`.
  Also tried: the look of the field, which does not change.
- **B27** (outside the examples, every width): a click on the `<label for>` of an `InputOTP` did nothing. It focuses
  the first empty cell now. Test: `tests/InputOTP.test.ts` ("label for: a click puts the focus in the first empty
  cell, or in the last one of a full code", red before the fix).
  Also tried: a text selected in the label, a click the application prevented.
- **B28** (outside the examples, every width): with `variant="underlined"` the addons kept a box and touched the text.
  Test: `e2e/input.spec.ts` ("underlined with addons: one line under the three parts, no background, the room beside
  the text as in the other variants", red before the fix).
  Also tried: the three sizes, a status, a disabled field.
- **B29** (outside the examples, every width): with `autoSize` the own `height`, `flex` and `padding` of the
  application were lost while the height was measured. Test: `e2e/input.spec.ts` ("InputTextArea autoSize: the
  measurement leaves the padding, the flex and the height of the application alone", red before the fix).
  Also tried: several letters in a row.
- **B30** (outside the examples, every width): with `autoSize` another placeholder or a clear button that came later
  did not measure the height again, and a line stayed hidden. Test: `e2e/input.spec.ts` ("InputTextArea autoSize:
  another hint and a clear button that comes later measure the height again", red before the fix).
  Also tried: back to the shorter one.
- **B31** (outside the examples, 1100 and 1440): a character of `InputOTP` could be dragged into another cell with the
  mouse. Test: `e2e/input.spec.ts` ("one-time code: a character dragged to another cell stays where it is", red before
  the fix).
  Also tried: the character is still selected and copied.
- **B32** (outside the examples, every width): when the application emptied a wrong code, the focus stayed in the last
  cell, which cannot be typed into. Test: `tests/InputOTP.test.ts` ("value: a code that the parent empties while a
  cell is in use gives the focus to the first cell, at once or later", red before the fix).
  Also tried: a focus that is elsewhere, which is not taken.
- **B33** (every width, in a page drawn on the server): hydration took the text out of an `InputTextArea` nobody had
  changed and put it back with the caret at the end; a selection was lost, and a letter typed at that moment went to
  the wrong place. Test: `docs/e2e/site.spec.ts` ("InputTextArea: the selection stays in a text nobody changed", red
  before the fix in the three engines) and `tests/early.test.ts`.
  Also tried: the same with `Input`, which keeps it; the scenarios `-7` now read the text of every area.
- **B34** (every width): the API table of `InputOTP` said that a way to translate the names of the cells is planned,
  and the accessibility section says that they stay English. Test: `tests/docs/input-page.test.ts` ("the names of the
  cells of InputOTP: the row says that the locale of ConfigProvider does not change them", red before the fix).
  Also tried: the other texts of the page, read in English.

<!-- three-views stamp: date=2026-12-26 component=01e2f53ca9f2 sections=bf5ad3c2476e basic=07c3aaf6f1ed sizes=97da105c0937 variants=653714f76f77 status=0bb1ee4d8d53 disabled=5321c45d18e7 affixes=1ed866f2d3ef addons=73d31f526d87 clear=0028201bfe41 count=fbc1ed807b1b count-config=7a99829b2e2b controlled=86fb2ec7c966 textarea=f1c9e6db6e4f autosize=6f2e11dcfeee password=cc60244f447b search=2665a2d0819d otp=eb48c38a6c59 otp-options=768ffa0a7f25 semantic=0f86d52a9d6e labels=471e9d160aa7 native=fa273db4be23 #api=bf5ad3c2476e #methods=bf5ad3c2476e #tokens=bf5ad3c2476e -->
