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
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a round button with `loading` and an `icon` showed the spinner and the icon side by side, wider than the
  circle. The icon gives its place to the spinner now. Test: `e2e/labels.spec.ts` ("a round button that loads shows the spinner in place of its icon"); red before the fix.
  Also tried: a delay of 0, -5, 1000000 and not a number, an empty icon, letters of the application around it.
- **Left as it is** (outside the examples): a long sentence written into the `icon` snippet stands beside the text and is not cut (the place is for a drawing), and buttons with long texts in a flex row of the application that does not wrap keep their widths.

<!-- three-views stamp: date=2026-12-23 component=6e574ba74f1e sections=a44633b97a94 types=41f5474a88a5 sizes=d83edcf01592 shape=ec20e0423c0b icons=9a12af8ff732 danger=54cf995a27e2 ghost=78dcfd2255b7 loading=719b4c05ff73 disabled=7de114bc9b18 link=cfa299dbe56d block=ec3ca8752b9b native=c148fa18e568 #api=a44633b97a94 #tokens=a44633b97a94 -->
