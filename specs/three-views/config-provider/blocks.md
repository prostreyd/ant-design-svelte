# Three views: ConfigProvider

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `locale` | Language | each language, page 2, DatePicker and Popconfirm | ok | ok | ok | ok | ok | ok |
| `direction` | Direction | both directions, type, Select and tooltip | ok | ok | ok | ok | ok | ok |
| `size` | Size | each size, type, Select and DatePicker | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled fields | Help, switch off and on, type, check, Save and Select | B4 | B4 | ok | ok | B4 | B4 |
| `theme` | Theme | each color and radius, dark, checkbox, switches, Search and buttons | B1 | B1 | ok | ok | B1 | B1 |
| `nested` | Nested providers | type in both fields and compare sizes | ok | ok | ok | ok | ok | ok |
| `render-empty` | Empty state | open the Select (cases) | ok | ok | ok | ok | ok | ok |
| `container` | Container of popups | open Select, check both options, scroll with the list open, Hint at the top of the box (cases) | B2 | B2 | B2 | B2 | B2, B3 | B2, B3 |
| `keys` | Settings of each component | Order, Later, Address and divider styles | ok | ok | ok | ok | ok | ok |
| `get-config` | Reading the settings | each size, with the keys (cases) | ok | ok | ok | ok | ok | ok |
| `static` | Dialogs and messages from code | Delete the draft, Отмена and Save | ok | ok | ok | ok | ok | ok |
| `fields` | Fields and lists | type, calendar, Select and scroll to the last tree item | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#keys` | Keys of the components |  | ok | ok | ok | ok | ok | ok |
| `#functions` | Functions |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (320, 390, 1100 and 1440, dark theme of the site): the Theme example set `algorithm: 'default'` while its dark switch
  was off, so the part was light, a white panel on the dark page. The example now leaves `algorithm` unset, and the part
  keeps the palette of the page. Test: `tests/docs/config-provider-page.test.ts` ("05-theme.svelte: with the dark switch
  off the part keeps the palette of the page (B1)").
  Also tried: the Nested providers example (it sets `algorithm: 'dark'` on purpose) and the Static example (no algorithm):
  both follow the page.

- **B2** (320, 390, 768, 1024, 1100 and 1440): the grid stretched Select over nearly the whole scroll box. The list
  opened below its visible area. The fields now stand in a column that does not stretch them.
  Test in `docs/e2e/site.spec.ts` ("container: both options fit inside the scroll box when the Select opens (B2)").
  Also tried: the tooltip in the same box and the Select lists in Direction, Size, Disabled fields and Fields and lists.

- **B3** (1100 and 1440): the scroll box clipped the start of the tooltip above Hint. A panel is
  now kept inside what the box shows (`specs/popup.md`, "Keeping a panel inside what its container shows"), so the
  example has the default placement again.
  Test in `docs/e2e/site.spec.ts` ("container: the whole tooltip is visible inside the scroll box (B3)").
  Also tried: the Select in the same box and the Status tooltip in Direction.

- **Rechecked 2026-12-19** after the limitation of `container` was written into the README and the API table: the
  pictures in the ten views are the same as before but for the new text of the `container` row (`#api`) and the text
  of the sections below it, moved down by it; every scenario ran again. The limitation behind B2 and B3 was
  removed on 2026-12-24.

- **B4** (320, 390, 1100 and 1440, dark theme of the site; found by the owner): in the Disabled fields example the empty
  `Name` field kept the bright placeholder of an enabled field (the dark theme raises it for contrast), so it did not
  look disabled; the light theme with `tokens-accessible.css` had the same. The placeholder of a disabled field is now
  the disabled text color. Test: `e2e/config-provider.spec.ts` ("C8: the placeholder of a disabled Input, TextArea,
  Select and DatePicker is the disabled text color", light and dark, three engines).
  Also tried: InputTextArea, Select, DatePicker and TimePicker (the same fault, fixed with it), InputOTP (its cells are
  Inputs).

- **Rechecked 2026-12-23** after the key `alert` came: the pictures of every block in the ten views were compared, pixel
  for pixel, with those of `origin/main`. The examples are the same (`keys` and `get-config` at 320 and 390 differ in the
  smoothing of an edge); the table of keys has the new row, read at 1440 and 390, and the sections under it moved down.
  Every scenario ran again.

- **Rechecked 2026-12-24** after the popups learned to stay inside a box: the pictures of every example in the ten views
  are the same as before, pixel by pixel but for the smoothing of an edge; in `#api` the row of `container` has a new,
  shorter text, and the sections under it moved up. Every scenario ran again, with a new one for the box (container-7).

- **Rechecked 2026-12-24** after `Button` got `color` and `variant`: the pictures of every block in the ten views were
  compared, pixel for pixel, with those of `origin/main`. The examples are the same but for the red border of the
  `Delete` button in Language (`locale`), as meant, and the smoothing of an edge; in `#keys` the row of `button` has its
  new props, read at 320, 390, 768 and 1440, and the sections under it moved. Every scenario ran again.

<!-- three-views stamp: date=2026-12-24 component=2440009b3e3d sections=61a7db667838 locale=a1e185943e08 direction=63ce4b9b112c size=f3290821aab9 disabled=335c0971fc33 theme=07820e653007 nested=1251b48a7bf9 render-empty=aba02da382f3 container=9382cb741324 keys=b7253873c16a get-config=95ecccc7057b static=f43ff7bb509e fields=3039500d7e20 #api=61a7db667838 #keys=61a7db667838 #functions=61a7db667838 -->
