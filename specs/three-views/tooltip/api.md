# Three views: Tooltip, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `title` | api | `basic`, `placement`, `arrow` |  |
| `children` | api | `basic`, `components` |  |
| `open` | api | `control`, `components` |  |
| `onopenchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `placement` | api | `placement`, `arrow`, `control` |  |
| `trigger` | api | `trigger`, `control`, `components` |  |
| `mouseEnterDelay` | api | `delay` |  |
| `mouseLeaveDelay` | api | `delay` |  |
| `arrow` | api | `arrow`, `semantic` |  |
| `autoAdjustOverflow` | api | `behavior` |  |
| `color` | api | `trigger`, `color`, `components` |  |
| `zIndex` | api | `behavior` |  |
| `container` | api | `control`, `behavior`, `semantic` |  |
| `destroyOnHidden` | api | `behavior` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `anchor` | api | `components` |  |
