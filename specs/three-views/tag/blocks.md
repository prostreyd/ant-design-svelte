# Three views: Tag

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `colorful` | Colors | every control pressed by the mouse, a finger and the keys, twice in a row too | B2 | B2 | B2 | B2 | B2 | B2 |
| `status` | Status | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `add-remove` | Add and remove | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `checkable` | Checkable | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `group` | Checkable group | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `icon` | Icon | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `long` | Long text | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): with `color="transparent"` the text of a filled or outlined tag could not be seen, with `currentColor` the
  text of a solid one. Both leave the default colors now, as in Badge and Popover. Test: `tests/Tag.test.ts` ("leaves the default colors, as no text could be
  read on it"); red before the fix. Also tried: a word that is no color, an empty text, every preset and status, in the three variants.
- **B2** (`colorful`, every width): the text promises the 13 presets, the example showed 11, without `pink` and `yellow`. Test: `docs/e2e/site.spec.ts` ("the Colors example shows
  the 13 presets it speaks of in every variant"); red before the fix. Also tried: the same example of Badge and Popover, which show all 13.
- **B3** (`add-remove`, every width): with one tag left the line under the field said "1 tags". It says "Tags: 1" now. Test: `docs/e2e/site.spec.ts` ("add and remove example:
  removing a tag by keyboard gives the focus to the next cross, then to the button"), which expected the wrong words before; red before the fix. Also tried: the other
  examples of the site that count: the same fault was in "Control by the parent" of Checkbox and is fixed there.
- **Left as it is** (outside the examples, except the last): white in a light theme and black in a dark one is hard to read in the filled and outlined variants, as the color is
  the color of the text there; a long sentence written into the `icon` or `closeIcon` snippet is not cut, as the place is for a drawing; letters
  of 28 px lose their tails ("p", "g"), as the height of a tag and of its line are tokens (22 and 20 px): larger letters need larger tokens too;
  the text on a see-through `solid` color is chosen as if the color had no transparency, so it can be hard to read on the page behind; in forced colors the
  disabled `solid` tag of `disabled` has the usual text color, not the grey of the other disabled tags (every width).

<!-- three-views stamp: date=2027-01-01 component=761469ee39c5 sections=c47967fd3299 basic=38c195a23fa6 colorful=68a227b145b4 status=e9af409cecf9 add-remove=227399202cc0 checkable=543091b27e01 group=3d336674f6ef icon=15b9d5178d9b disabled=559d19d78020 long=3025c375d0f7 semantic=b0c57c37d237 #api=c47967fd3299 #parts=c47967fd3299 #tokens=c47967fd3299 -->
