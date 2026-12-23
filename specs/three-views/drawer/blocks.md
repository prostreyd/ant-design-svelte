# Three views: Drawer

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `placement` | Placement | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `size` | Size | every control pressed by the mouse, a finger and the keys, twice in a row too | B5 | B5 | ok | ok | ok | ok |
| `header` | Header | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `footer` | Footer | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `form` | A form in a Drawer | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `mask` | Mask and keys | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `nested` | Nested Drawers | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `container` | Render in place | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `destroy` | Keep or remove the content | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `styling` | Custom semantic styling | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `render` | Custom content render | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `focusable` | Focus | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `select` | A Select inside | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `long` | A long body | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `resizable` | Resizable | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `long-field` | A field below a long list | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a long `extra` lay over the title, and a long word in `footer` went past the panel. Both wrap now. Test: `e2e/labels.spec.ts`
  ("Drawer: a long extra leaves room for the title, a long footer wraps"); red before the fix. Also tried: the title and the body, each with every kind of text.
- **B2** (outside the examples): with `resizable` and a `maxSize` of 0 or less the panel could be moved away to nothing. Such a limit is ignored now. Test:
  `tests/DrawerResize.test.ts` ("a limit that is not a finite number falls back to the default"); red before the fix. Also tried: `minSize` of 0, -5, 1000000 and not a number.
- **B3** (outside the examples): a `container` that is no selector (an empty text, spaces) stopped the page. In production the drawer goes to the body now. Test:
  `tests/Drawer.test.ts` ("a text that is no selector falls back to the body in production and is an error while developing"); red before the fix.
  Also tried: every kind of text as the title, a hundred presses of the arrows on the edge, five openings in a row.
- **B4** (outside the examples): `size={0}` gave a panel of no width, which could be neither read nor closed. A number that is not above 0 means the default now. Test:
  `tests/Drawer.test.ts` ("a number that is not above 0 is a mistake: told while developing, the default size in production"); red before the fix.
  Also tried: -5, 1000000, not a number, a word and an empty text as `size`.
- **B5** (`size`, 320 and 390 px): the panel of `20vw` was 64 px wide on a phone, one letter in a line. The example shows `60vw` now. Test: `docs/e2e/site.spec.ts`
  ("every panel of the size example can be read on a phone"); red before the fix. Also tried: the other four sizes of the example.
- **Left as it is** (outside the examples): a sentence as `closeIcon` is not cut, and `push` with a distance larger than the screen moves the parent out of sight.

<!-- three-views stamp: date=2026-12-23 component=72cd2dd67cbd sections=6abaa5a3efaa basic=2d66237f5a03 placement=62f2de5f6bd3 size=c4f52e476cb4 header=b0efd70ed6cd footer=1d2b4dbd5574 form=13cdc4643819 mask=ef324fbd0632 nested=cf9c269747c4 container=026d170ca5dd destroy=c19d9daa4de9 styling=bd82a545d431 render=a163150ff9a8 focusable=5fa20f2ed96c select=8a88268036ff long=25dd553e8f38 resizable=b7313908b534 long-field=6ca9fbfe2913 #api=6abaa5a3efaa #tokens=6abaa5a3efaa -->
