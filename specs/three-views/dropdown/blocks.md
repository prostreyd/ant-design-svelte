# Three views: Dropdown

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `items` | Items | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `trigger` | What opens it | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `placement` | Placement | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `arrow` | Arrow | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `context` | Context menu | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `submenu` | Submenus | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `events` | Callbacks | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `selectable` | Selectable | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `control` | Controlled | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `custom` | Custom content | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled and empty | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `panel` | The panel | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `semantic` | Semantic classes and styles | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `split` | Button with a menu | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `markup` | The menu as markup | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `links` | Links | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): `arrow={null}` stopped the page with an error. It is drawn like the default now. Test: `tests/Popup.test.ts`
  ("`null` as the arrow is drawn like the default one"); red before the fix. Also tried: two hundred entries, entries that change while the panel is open, `disabled` switched on while it is open.
- **Left as it is** (outside the examples): what `popupRender` draws is the application's own: a word longer than the screen is not broken.

<!-- three-views stamp: date=2026-12-23 component=fb42ee096a9f sections=6dc8b3e06a01 basic=d05e83f4af9c items=e7b9ab2dd355 trigger=708614d5f51c placement=0d8257c1b389 arrow=32a5e7d86755 context=67f75bd52bfc submenu=24325b27d24c events=ed6d5976fd70 selectable=56e812008e09 control=832ee4d8e732 custom=d554321d1659 disabled=545818af0a37 panel=dd6159243c6f semantic=6c2f3aa7fa67 split=4c6fb7b659ec markup=83a8cf5562a4 links=362b73e08074 #api=6dc8b3e06a01 #tokens=6dc8b3e06a01 -->
