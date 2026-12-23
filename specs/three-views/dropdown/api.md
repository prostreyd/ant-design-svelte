# Three views: Dropdown, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `menu` | api | `basic`, `items`, `trigger` |  |
| `children` | api | `items`, `submenu`, `semantic` |  |
| `open` | api | `events`, `control` |  |
| `onopenchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `trigger` | api | `items`, `trigger`, `placement` |  |
| `placement` | api | `placement`, `arrow`, `split` |  |
| `arrow` | api | `arrow` |  |
| `disabled` | api | `basic`, `items`, `submenu` |  |
| `autoAdjustOverflow` | api | `placement` |  |
| `mouseEnterDelay` | api | `trigger` |  |
| `mouseLeaveDelay` | api | `trigger` |  |
| `container` | api | `panel` |  |
| `destroyOnHidden` | api | `panel` |  |
| `popupRender` | api | `custom` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `source` | info | not visual | a value given to a call or a snippet |
| `menu` | info | not visual | a value given to a call or a snippet |
