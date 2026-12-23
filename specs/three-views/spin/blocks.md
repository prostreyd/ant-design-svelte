# Three views: Spin

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `sizes` | Sizes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `embedded` | Embedded mode | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `description` | Description | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `delay` | Delay | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `indicator` | Custom indicator | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `percent` | Progress | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `fullscreen` | Fullscreen | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, most of all 320 and 390 px): a word longer than its place in `description` went past it. It breaks now. Test: `e2e/labels.spec.ts`
  ("spin: a long text stays in its place"); red before the fix. Also tried: a sentence, an empty text, a picture, every value of `percent`.
- **Left as it is** (outside the examples): a long description over content lower than itself lies on what follows the content, and a sentence as `indicator` is not cut.

<!-- three-views stamp: date=2026-12-23 component=06b56d53ca6e sections=6abeebeec72d basic=ba09f6c773cc sizes=48e2cab22f27 embedded=827f7c7c554e description=a1488e60afbb delay=70ad07c39077 indicator=7b908e5d573e percent=f2e83882ea4f fullscreen=295996a308a5 semantic=43a77064389c #api=6abeebeec72d #parts=6abeebeec72d #tokens=6abeebeec72d -->
