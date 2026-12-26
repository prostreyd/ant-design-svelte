# Three views: Radio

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
| `group` | Radio group | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `options` | Options | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `button` | Radio button | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `size` | Size | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `layout` | Layout | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `controlled` | Controlled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Custom semantic parts | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `labels` | Names and labels | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `native` | Forms and native attributes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `keyboard` | Keyboard | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#api-button` | RadioButton API |  | ok | ok | ok | ok | ok | ok |
| `#api-group` | RadioGroup API |  | B4 | B4 | ok | ok | ok | ok |
| `#api-option` | RadioOption: an entry of options |  | ok | ok | ok | ok | ok | ok |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, most of all 320 and 390 px): a word longer than its place, in a choice, a button or an option of a group, went past it and made the page wider. It breaks now.
  Test: `e2e/labels.spec.ts` ("radio: a long text stays in its place", "radio-group: …", "radio-button: …"); red before the fix. Also tried: a sentence, an empty text, Hebrew, an emoji, sixty options.
- **B2** (forced colors, every width): the text of a chosen button lay on a patch of the system's color and could hardly be read. Test: `e2e/labels.spec.ts` ("a chosen radio
  button can be read in forced colors"); red before the fix. Also tried: a disabled one, a chosen and disabled one.
- **B3** (every width): a choice made before the scripts of the page had come was lost. Test: `docs/e2e/site.spec.ts` ("a Radio, alone, in a
  group and as a button, keeps the choice"); red before the fix. Also tried: a group that refuses the choice.
- **B4** (320, 390): the `size` row of `RadioGroup` gave the heights 40, 32 and 24 px, but a screen narrower than 400 px has 36, 28 and 24. No test: a sentence of the page.
  Also tried: the README and the specification, which said the same and are corrected.

<!-- three-views stamp: date=2026-12-26 component=1d42533151bf sections=8aeea759bac5 basic=103bd4395ae0 disabled=be4461640251 group=953114cef329 options=82ff9ba9386b button=75de57286366 size=bb066e01f21d layout=9794c765dbc1 controlled=6454ece5fbca semantic=0f4d76b04924 labels=156608e25068 native=63c55c5fba61 keyboard=4f6a301e6afb #api=8aeea759bac5 #api-button=8aeea759bac5 #api-group=8aeea759bac5 #api-option=8aeea759bac5 #methods=8aeea759bac5 #tokens=8aeea759bac5 -->
