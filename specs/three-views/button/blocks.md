# Three views: Button

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `types` | Types | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `colors` | Color and variant | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `sizes` | Sizes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `shape` | Shape | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `icons` | Icons | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `danger` | Danger | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `ghost` | Ghost | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `loading` | Loading | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `link` | Link | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `block` | Block | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `native` | Forms and native attributes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `text-color` | Text color of your own | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#methods` | Methods |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a round button with `loading` and an `icon` showed the spinner and the icon side by side, wider than the
  circle. The icon gives its place to the spinner now. Test: `e2e/labels.spec.ts` ("a round button that loads shows the spinner in place of its icon"); red before the fix.
  Also tried: a delay of 0, -5, 1000000 and not a number, an empty icon, letters of the application around it.
- **B2** (outside the examples, every width): a button without an icon moved down by 2 to 5 px, with its neighbors in the line, when it started to load:
  the ring became the part it stands by. Test: `e2e/button.spec.ts` ("a button without an icon grows, but does not move up or down in a line of text").
  Also tried: three sizes, a link, a circle with a letter, buttons with icons of five sizes.
- **B3** (every width, forced colors): the ring of the spinner was closed, so its turning could not be seen, and a disabled link looked like a live one.
  Test: `e2e/button.spec.ts` ("forced colors: the ring of the spinner keeps its open side, a disabled link is told apart from a live one").
  Also tried: every example of the page in forced colors.
- **Seen with `color` and `variant`** (2026-12-24): 96 buttons wrap at every width; a disabled button is gray in every variant; an unknown color or variant is drawn
  as if it were not given. The machine note "moved during the steps" of the long example is the scroll of the page: measured on the page, no button moved.
- **Left as it is** (outside the examples): a long sentence written into the `icon` snippet stands beside the text and is not cut (the place is for a drawing), and buttons with long texts in a flex row of the application that does not wrap keep their widths.

<!-- three-views stamp: date=2026-12-24 component=bc39f1bdc03e sections=4fe94c6dc6dd types=41f5474a88a5 colors=90e3530ec652 sizes=0f2fab78a396 shape=80ead3047dfc icons=5a696c54fe2d danger=7a6f871bea12 ghost=e98f5d9c39b0 loading=c2dcd1aa9f69 disabled=afdbc52fca1e link=f32e3babd859 block=a9a85d46753b native=5297761ae4fb semantic=31ac9bb52d10 text-color=98c7263e3a83 #api=4fe94c6dc6dd #methods=4fe94c6dc6dd #tokens=4fe94c6dc6dd -->
