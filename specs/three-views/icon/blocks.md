# Three views: Icon

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `themes` | Themes | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `spin-rotate` | Spin and rotate | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `two-tone` | Two-tone colors | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `label` | Accessible name | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `clickable` | Icons that are clicked | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `custom` | Custom drawing | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `component` | Custom component | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `iconfont` | iconfont.cn | every control pressed by the mouse, a finger and the keys, twice in a row too | ok | ok | ok | ok | ok | ok |
| `#gallery` | All icons |  | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#functions` | Functions |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

Nothing. Also tried: no drawing, an unknown color, twenty changes of the two-tone color in a row, letters of 40 px, a column of 20 px.

<!-- three-views stamp: date=2026-12-23 component=8f38b41c4f25 sections=d7217de99dd7 basic=64637cc05c0a themes=bd5c813530ea spin-rotate=520d711062c7 two-tone=456e8eedb0c8 label=9b5776bb2fea clickable=df64cf47db3a custom=80224e080152 row:component=e7865dc36367 iconfont=2d7498da3bdd #gallery=d7217de99dd7 #api=d7217de99dd7 #functions=d7217de99dd7 #tokens=d7217de99dd7 -->
