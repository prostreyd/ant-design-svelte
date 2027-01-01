# Three views: Checkbox

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `controlled` | Control by the parent | every control pressed by the mouse, a finger and the keys, twice in a row too | B5 | B5 | B5 | B5 | B5 | B5 |
| `check-all` | Check all | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `group` | Checkbox group | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `layout` | Custom layout | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | B2 | ok | B2 | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `labels` | Accessible name | every control pressed by the mouse, a finger and the keys, twice in a row too | B4 | B4 | B4 | B4 | B4 | B4 |
| `native` | Forms and native attributes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#api-group` | CheckboxGroup API |  | ok | ok | ok | ok | ok | ok |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, most of all 320 and 390 px): a word longer than its place, in a box or an option of a group, went past it and made the page wider. It breaks now.
  Test: `e2e/labels.spec.ts` ("checkbox: a long text stays in its place", "checkbox-group: a long text stays in its place"); red before the fix. Also tried: a sentence, an empty text, Hebrew, an emoji, sixty options.
- **B2** (`layout`, 768 and 1100 px): the columns were narrower than "Wednesday", so its last letters stood in a second line. The columns are wider now. Test:
  `docs/e2e/site.spec.ts` ("the days of the Checkbox layout are not broken at"); red before the fix. Also tried: 320 px, two columns.
- **B3** (every width): in a page drawn on the server a box checked before the scripts had run lost its mark. It is kept and reaches the binding. Test: `docs/e2e/site.spec.ts` ("a Checkbox,
  alone and in a group, keeps the mark, and its box shows it", red before the fix) and `tests/early.test.ts`.
  Also tried: a box nobody touched, a parent that refuses the change, a group, the fields of Input, which had the same fault.
- **B4** (`labels`, every width): the boxes and the names ran on in one line, so the box of "Airplane mode" seemed to belong to "Bluetooth", and at 1440 px "Sound" stood in the line above its
  own box. Every box has a line of its own now, and the one without a visible name says so. Test: `docs/e2e/site.spec.ts` ("every box of the Checkbox names stands in the line of its own name at"); red
  before the fix. Also tried: 320 and 1024 px, `dir="rtl"`, a zoom of 200 %.
- **B5** (`controlled`, every width): after the first refusal the line said "refused 1 times". It says "refused: 1" now. Test: `docs/e2e/site.spec.ts` ("control demo: the parent refuses
  a change until the terms are accepted, and the box goes back"), which expected the wrong words before; red before the fix. Also tried: "Add and remove" of Tag, wrong in the same way and fixed.

<!-- three-views stamp: date=2026-12-31 component=9cc1fb8a2783 sections=570c5e394454 basic=23ee926a4c33 disabled=b18252a1c185 controlled=65778c404539 check-all=ebeeacfcf317 group=6d83bf78b0e8 layout=c76b4346d245 semantic=8af67fdc9765 labels=c32bc95b6754 native=15b1b1e19231 #api=570c5e394454 #api-group=570c5e394454 #methods=570c5e394454 #tokens=570c5e394454 -->
