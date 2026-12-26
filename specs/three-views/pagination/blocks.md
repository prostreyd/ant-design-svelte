# Three views: Pagination

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `align` | Alignment | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `more` | Many pages | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `changer` | Page size | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `jumper` | Quick jumper | every control pressed by the mouse, a finger and the keys, twice in a row too | B2 | B2 | B2 | B2 | B2 | B2 |
| `size` | Sizes and disabled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | B4 | B4 |
| `responsive` | Responsive and narrow windows | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `simple` | Simple form | every control pressed by the mouse, a finger and the keys, twice in a row too | B2 | B2 | B2 | B2 | B2 | B2 |
| `controlled` | Controlled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `total` | Totals | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `single-page` | One page and tooltips | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `item-render` | Your own controls and links | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `locale` | Texts | every control pressed by the mouse, a finger and the keys, twice in a row too | B3 | B3 | B3 | B3 | B3 | B3 |
| `styling` | Custom styling | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | B3 | B3 | B3 | B3 | B3 | B3 |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a long `showTotal` stayed in one line and made the page wider. It wraps now. Test: `e2e/labels.spec.ts` ("total: a long text
  stays in its place"); red before the fix. Also tried: an empty one, a picture, a million millions of entries.
- **B-room** (outside the examples): the row of pages did not wrap, so numbers of many digits were past a narrow place. It wraps now. Test: `e2e/room.spec.ts`. Left as it is: one long text of the application in `itemRender`, `goButton` or `locale` is wider than a narrow place.
- **B2** (every width): a number typed before the scripts of the page had come was lost. Test: `docs/e2e/site.spec.ts` ("Pagination: a number in the jumper stays, and
  leads to its page when the user has left"); red before the fix. Also tried: the simple form.
- **B3** (every width): the page said that there is no global setting of the language, but the `locale` of a `ConfigProvider` sets it. No test: a sentence of the page (the
  behavior is held by `tests/ConfigProviderLocale.test.ts`). Also tried: the README, which said the same and is corrected.
- **B4** (768 and wider, the dark theme): the disabled field of the quick jumper had the bright border of an enabled one beside the dim size changer, and so had its
  button and the field of the simple form. Test: `e2e/pagination.spec.ts` ("disabled, dark theme: the fields and the button have the border of a disabled field, as the size
  changer"); red before the fix. Also tried: the fields of `Input`, `Select` and the pickers, which were right.

<!-- three-views stamp: date=2026-12-26 component=954ffba4fd72 sections=44c9d74d4471 basic=6681a441692e align=288354b83a19 more=713d441369b6 changer=74c8cac2ef36 jumper=979d153ab367 size=eafba0cebf7f responsive=d9a4486b06fc simple=f37debcf83f0 controlled=d8ee3ff4cbd6 total=c402ddfebd12 single-page=7df72c12769f item-render=19d37be0ff5e locale=6fea3c4feb0e styling=ffcb824c76fc #api=44c9d74d4471 #tokens=44c9d74d4471 -->
