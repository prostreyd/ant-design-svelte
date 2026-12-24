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
| `autosize` | Auto size | text and a word of 120 letters typed into both areas | ok | ok | ok | ok | ok | ok |
| `password` | Password | text typed into every field, a word of 120 letters and Enter; each eye twice | ok | ok | ok | ok | ok | ok |
| `search` | Search | text typed into every field, a word of 120 letters and Enter; the icon while it loads | B6 | B6 | B6 | B6 | B6 | B6 |
| `otp` | One-time code | codes typed, typed over an old one and pasted | B1, B2 | B1, B2 | B1, B2 | B1, B2 | B1, B2 | B1, B2 |
| `otp-options` | One-time code options | codes typed into every group that takes them | B3 | B3 | B3 | B3 | B3 | B3 |
| `semantic` | Semantic parts | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `labels` | Accessible names | text typed into every field, a word of 120 letters and Enter | ok | ok | ok | ok | ok | ok |
| `native` | Forms and native attributes | text typed into every field, a word of 120 letters and Enter; Save, Reset | B6, B7 | B6, B7 | B6, B7 | B6, B7 | B6, B7 | B6, B7 |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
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

<!-- three-views stamp: date=2026-12-24 component=595721e32a64 sections=fc786ecf9668 basic=07c3aaf6f1ed sizes=97da105c0937 variants=653714f76f77 status=0bb1ee4d8d53 disabled=5321c45d18e7 affixes=1ed866f2d3ef addons=dacd6823512c clear=0028201bfe41 count=fbc1ed807b1b count-config=eb5c030629b6 controlled=86fb2ec7c966 textarea=f1c9e6db6e4f autosize=6f2e11dcfeee password=cc60244f447b search=2665a2d0819d otp=eb48c38a6c59 otp-options=768ffa0a7f25 semantic=0f86d52a9d6e labels=471e9d160aa7 native=fa273db4be23 #api=fc786ecf9668 #methods=fc786ecf9668 #tokens=fc786ecf9668 -->
