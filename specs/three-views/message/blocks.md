# Three views: Message

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `types` | Types | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `duration` | Duration | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `update` | Update by key | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `sequence` | Sequence | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `content` | Content | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `icon` | Icon | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `styling` | Classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `pause` | Pause on hover and focus | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `click` | Click and close callbacks | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `closable` | Close button | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `count` | Maximum count | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `top` | Distance from the top | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `stack` | Stack | every control pressed by the mouse, a finger and the keys, twice in a row too | B1 | B1 | B1 | B1 | B1 | B1 |
| `host` | MessageHost | every control pressed by the mouse, a finger and the keys, twice in a row too | B2 | B2 | B2 | B2 | B2 | B2 |
| `container` | Container | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | B2 | B2 | B2 | B2 | B2 | B2 |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **Left as it is** (outside the examples): a sentence as `icon` is not cut: the place is for a drawing. Also tried: every kind of text as the content, sixty notices, the same key opened five times in a row, every setting changed while notices are open.
- **B1** (Safari, every width): the icons of a pile stayed cut after it had opened. Test: `docs/e2e/site.spec.ts` ("Message: they are whole after the pile has opened"); red
  before the fix in WebKit. Also tried: `Notification`, which had the same fault.
- **B2** (every width): the page said that the library has no locale system and that translations go in `labels`; the `locale` of a
  `ConfigProvider` translates the words. It also called the dialog and the notification planned. Corrected in three languages and in the
  README. No test: sentences of the page. Also tried: the other texts of the page and of the README.

<!-- three-views stamp: date=2026-12-26 component=6623a74dd031 sections=d05acceb52cc basic=4bad58bc59f9 types=ceb3ae90b20a duration=64f83f6580cd update=9f6fe2c10503 sequence=69fa424da14c content=b753fa8b30ff icon=6c69e14abba1 styling=3d2391d1c87f pause=de02ee337104 click=c85646992d1b closable=a71b1672d583 count=f201ea3af270 top=7ce1fa26f02b stack=5da3f58a5fb8 host=04dfbe54f512 container=c9ba2cebdc5a #api=d05acceb52cc #tokens=d05acceb52cc -->
